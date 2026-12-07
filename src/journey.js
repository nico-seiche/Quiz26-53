const express = require('express');
const db = require('./db');
const { requireAuth } = require('./auth');

// Reise: Lernpfad im Duolingo-Stil (Lektionen je Fach) mit täglicher Lernserie und Serien-Freeze.
// Vorerst nur für Nico sichtbar.
const router = express.Router();
router.use(requireAuth);
router.use((req, res, next) => {
  if (String(req.user.username).toLowerCase() !== 'nico') return res.status(404).json({ error: 'Nicht gefunden' });
  next();
});
const isId = (v) => /^\d{1,9}$/.test(String(v));

// ---------- Serie ----------
// Ein Tag zählt, wenn mindestens eine Lektion abgeschlossen wurde (Berliner Zeit). Wer einen Tag auslässt, verliert die Serie –
// außer ein Freeze deckt genau diesen einen Tag. Alle 7 Serientage gibt es einen neuen Freeze (höchstens 2).
const FREEZE_MAX = 2;
const FREEZE_EVERY = 7;
const dayOf = (d = new Date()) => d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });   // YYYY-MM-DD
const toMs = (day) => Date.parse(`${day}T00:00:00Z`);
const addDays = (day, n) => new Date(toMs(day) + n * 86400000).toISOString().slice(0, 10);
const diffDays = (a, b) => Math.round((toMs(a) - toMs(b)) / 86400000);

// state: { current, best, lastDay, freezes, frozenDay, lostDays } → Stand zum Tag `today`, ohne heute etwas gelernt zu haben
function settle(state, today) {
  const s = { ...state };
  if (!s.lastDay || s.current === 0) return s;
  const missed = diffDays(today, s.lastDay) - 1;           // ausgelassene Tage seit dem letzten gezählten Tag
  if (missed <= 0) return s;
  if (missed === 1 && s.freezes > 0) {                     // Freeze deckt den gestrigen Tag
    s.freezes -= 1;
    s.frozenDay = addDays(today, -1);
    s.lastDay = addDays(today, -1);
    return s;
  }
  s.lostDays = s.current;                                  // Serie bricht ab
  s.current = 0;
  return s;
}

// Lektion abgeschlossen: heute zählen (nur einmal pro Tag)
function countToday(state, today) {
  const s = settle(state, today);
  if (s.lastDay === today) return { state: s, earnedFreeze: false };
  s.current += 1;
  s.best = Math.max(s.best, s.current);
  s.lastDay = today;
  s.lostDays = 0;
  let earnedFreeze = false;
  if (s.current % FREEZE_EVERY === 0 && s.freezes < FREEZE_MAX) { s.freezes += 1; earnedFreeze = true; }
  return { state: s, earnedFreeze };
}

function view(s, today) {
  const doneToday = s.lastDay === today;
  return {
    current: s.current, best: s.best, freezes: s.freezes, freezeMax: FREEZE_MAX,
    doneToday, atRisk: s.current > 0 && !doneToday,
    frozenYesterday: !doneToday && s.frozenDay === addDays(today, -1),
    lostDays: s.current === 0 ? s.lostDays : 0,
    nextFreezeIn: FREEZE_EVERY - (s.current % FREEZE_EVERY),   // Serientage bis zum nächsten Freeze
  };
}

const fromRow = (r) => (r
  ? { current: r.current_days, best: r.best_days, lastDay: r.last_day, freezes: r.freezes, frozenDay: r.frozen_day, lostDays: r.lost_days }
  : { current: 0, best: 0, lastDay: null, freezes: 1, frozenDay: null, lostDays: 0 });

async function loadStreak(userId, today) {
  const row = await db.one(`SELECT current_days, best_days, to_char(last_day, 'YYYY-MM-DD') AS last_day, freezes,
    to_char(frozen_day, 'YYYY-MM-DD') AS frozen_day, lost_days FROM quiz.journey_streaks WHERE user_id = $1`, [userId]);
  const before = fromRow(row);
  const after = settle(before, today);
  if (row && JSON.stringify(before) !== JSON.stringify(after)) await saveStreak(userId, after);
  return after;
}
const saveStreak = (userId, s) => db.query(`
  INSERT INTO quiz.journey_streaks (user_id, current_days, best_days, last_day, freezes, frozen_day, lost_days, updated_at)
  VALUES ($1, $2, $3, $4, $5, $6, $7, now())
  ON CONFLICT (user_id) DO UPDATE SET current_days = EXCLUDED.current_days, best_days = EXCLUDED.best_days, last_day = EXCLUDED.last_day,
    freezes = EXCLUDED.freezes, frozen_day = EXCLUDED.frozen_day, lost_days = EXCLUDED.lost_days, updated_at = now()`,
[userId, s.current, s.best, s.lastDay, s.freezes, s.frozenDay, s.lostDays]);

// ---------- Reise ----------
// Eine Lektion ist freigeschaltet, wenn die davor (im selben Fach) abgeschlossen ist
async function lessonsOf(userId) {
  return db.query(`
    SELECT l.id, l.subject_id, l.position, l.title, jsonb_array_length(l.tasks)::int AS tasks, p.stars
    FROM quiz.journey_lessons l
    LEFT JOIN quiz.journey_progress p ON p.lesson_id = l.id AND p.user_id = $1
    ORDER BY l.subject_id, l.position`, [userId]);
}

router.get('/', async (req, res) => {
  const today = dayOf();
  const streak = await loadStreak(req.user.id, today);
  const lessons = await lessonsOf(req.user.id);
  const subjects = await db.query('SELECT id, name, icon FROM quiz.subjects ORDER BY position, id');
  const out = [];
  for (const s of subjects) {
    const mine = lessons.filter((l) => l.subject_id === s.id);
    if (!mine.length) continue;
    let prevDone = true;
    out.push({
      id: s.id, name: s.name, icon: s.icon,
      lessons: mine.map((l) => {
        const unlocked = prevDone;
        prevDone = Boolean(l.stars);
        return { id: l.id, position: l.position, title: l.title, tasks: l.tasks, stars: l.stars || 0, unlocked };
      }),
    });
  }
  res.json({ streak: view(streak, today), subjects: out });
});

async function lessonFor(userId, id) {
  const l = await db.one('SELECT id, subject_id, position, title, tasks FROM quiz.journey_lessons WHERE id = $1', [id]);
  if (!l) return null;
  const prev = await db.one('SELECT id FROM quiz.journey_lessons WHERE subject_id = $1 AND position < $2 ORDER BY position DESC LIMIT 1', [l.subject_id, l.position]);
  if (prev) {
    const done = await db.one('SELECT 1 AS x FROM quiz.journey_progress WHERE user_id = $1 AND lesson_id = $2', [userId, prev.id]);
    if (!done) return { locked: true };
  }
  return l;
}

router.get('/lessons/:id', async (req, res) => {
  if (!isId(req.params.id)) return res.status(404).json({ error: 'Lektion nicht gefunden' });
  const l = await lessonFor(req.user.id, req.params.id);
  if (!l) return res.status(404).json({ error: 'Lektion nicht gefunden' });
  if (l.locked) return res.status(403).json({ error: 'Diese Lektion ist noch gesperrt' });
  res.json({ id: l.id, title: l.title, tasks: l.tasks });
});

// Sterne nach Fehlern: keine = 3, bis zu zwei = 2, sonst 1
const starsFor = (mistakes) => (mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1);

router.post('/lessons/:id/complete', async (req, res) => {
  if (!isId(req.params.id)) return res.status(404).json({ error: 'Lektion nicht gefunden' });
  const l = await lessonFor(req.user.id, req.params.id);
  if (!l) return res.status(404).json({ error: 'Lektion nicht gefunden' });
  if (l.locked) return res.status(403).json({ error: 'Diese Lektion ist noch gesperrt' });
  const mistakes = Math.max(0, Math.min(99, Math.floor(Number(req.body && req.body.mistakes)) || 0));
  const stars = starsFor(mistakes);
  await db.query(`
    INSERT INTO quiz.journey_progress (user_id, lesson_id, stars) VALUES ($1, $2, $3)
    ON CONFLICT (user_id, lesson_id) DO UPDATE SET stars = GREATEST(quiz.journey_progress.stars, EXCLUDED.stars),
      completions = quiz.journey_progress.completions + 1, completed_at = now()`, [req.user.id, l.id, stars]);
  const today = dayOf();
  const before = await loadStreak(req.user.id, today);
  const { state, earnedFreeze } = countToday(before, today);
  await saveStreak(req.user.id, state);
  res.json({ stars, earnedFreeze, newDay: before.lastDay !== today, streak: view(state, today) });
});

module.exports = { router, settle, countToday, view, dayOf, addDays, starsFor };
