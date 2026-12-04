const express = require('express');
const db = require('./db');
const { requireAuth } = require('./auth');
const { MIN_PLAYERS_FOR_SCORING, SINCE_RESET, NOT_HIDDEN } = require('./config');

const router = express.Router();
const LIMIT = 200;
const BERLIN_YEAR = (col) => `EXTRACT(YEAR FROM ${col} AT TIME ZONE 'Europe/Berlin')::int`;

// Bestenliste aller registrierten Nutzer: gesamt (subject=all), für ein Fach (subject=<id>) oder für mehrere Fächer zusammen
// (subject=<id>,<id>,… – die Punkte der gewählten Fächer werden addiert).
// Es zählen nur Spiele mit genug Teilnehmern, genau wie in der persönlichen Statistik.
router.get('/', requireAuth, async (req, res) => {
  const subjects = await db.query('SELECT id, name FROM quiz.subjects ORDER BY position, id');
  const wanted = req.query.subject === undefined ? 'all' : String(req.query.subject);
  let subjectIds = null;       // null = alle Fächer
  if (wanted !== 'all') {
    subjectIds = [...new Set(wanted.split(',').map((x) => Number(x)))];
    if (!subjectIds.length || subjectIds.length > 20 || subjectIds.some((id) => !subjects.some((s) => s.id === id))) return res.status(400).json({ error: 'Unbekanntes Fach' });
  }
  // Zeitraum: 'all' = kompletter Zeitraum, sonst ein oder mehrere Kalenderjahre (deutsche Zeit); ohne Angabe das laufende Jahr,
  // damit die Wertung zum 1. Januar bei 0 beginnt. Frühere Jahre bleiben über die Auswahl erreichbar.
  const [{ thisYear, firstYear }] = await db.query(`SELECT ${BERLIN_YEAR('now()')} AS "thisYear", (SELECT MIN(${BERLIN_YEAR('played_at')}) FROM quiz.game_results) AS "firstYear"`);
  const years = [];
  for (let y = firstYear || thisYear; y <= Math.max(thisYear, 2027); y += 1) years.push(y);
  const wantedYear = req.query.year === undefined ? String(thisYear) : String(req.query.year);
  let yearIds = null;          // null = kompletter Zeitraum
  if (wantedYear !== 'all') {
    yearIds = [...new Set(wantedYear.split(',').map((x) => Number(x)))].sort();
    if (!yearIds.length || yearIds.some((y) => !years.includes(y))) return res.status(400).json({ error: 'Unbekanntes Jahr' });
  }
  // Fächer, die zu den Rechtsfächern der Learnworld gehören (für die Schnellauswahl)
  const lawIds = (await db.query('SELECT DISTINCT subject_id FROM quiz.lw_courses WHERE subject_id IS NOT NULL')).map((r) => r.subject_id);

  // Gleiche Punkte = gleicher Platz; wer noch nichts gespielt hat, steht mit 0 Punkten am Ende
  const ranked = `
    WITH ranked AS (
      SELECT u.id, u.username,
             COALESCE(SUM(r.score), 0)::int AS points,
             COUNT(r.id)::int AS games,
             RANK() OVER (ORDER BY COALESCE(SUM(r.score), 0) DESC)::int AS rank
      FROM quiz.users u
      LEFT JOIN quiz.game_results r
        ON r.user_id = u.id AND r.player_count >= $1 AND ($2::int[] IS NULL OR r.subject_id = ANY($2))
        AND ($3::int[] IS NULL OR ${BERLIN_YEAR('r.played_at')} = ANY($3)) AND ${SINCE_RESET}
      WHERE ${NOT_HIDDEN}
      GROUP BY u.id
    )`;
  const params = [MIN_PLAYERS_FOR_SCORING, subjectIds, yearIds];
  const entries = await db.query(
    `${ranked} SELECT id, username, points, games, rank FROM ranked ORDER BY points DESC, lower(username) LIMIT ${LIMIT}`,
    params,
  );
  const [{ count }] = await db.query(`SELECT COUNT(*)::int AS count FROM quiz.users u WHERE ${NOT_HIDDEN}`);
  const me = (await db.one(`${ranked} SELECT points, games, rank FROM ranked WHERE id = $4`, [...params, req.user.id])) || { points: 0, games: 0, rank: null };   // ausgeblendete Testkonten stehen nicht in der Liste

  // Platz vor meinem letzten gewerteten Spiel: so erkennt man Aufsteiger
  const last = await db.one(`
    SELECT MAX(r.played_at) AS at FROM quiz.game_results r
    WHERE r.user_id = $1 AND r.player_count >= $2 AND ($3::int[] IS NULL OR r.subject_id = ANY($3))
      AND ($4::int[] IS NULL OR ${BERLIN_YEAR('r.played_at')} = ANY($4)) AND ${SINCE_RESET}
  `, [req.user.id, MIN_PLAYERS_FOR_SCORING, subjectIds, yearIds]);
  me.prevRank = null;
  if (last.at) {
    const before = await db.one(`
      WITH ranked AS (
        SELECT u.id, RANK() OVER (ORDER BY COALESCE(SUM(r.score), 0) DESC)::int AS rank
        FROM quiz.users u
        LEFT JOIN quiz.game_results r
          ON r.user_id = u.id AND r.player_count >= $1 AND ($2::int[] IS NULL OR r.subject_id = ANY($2)) AND r.played_at < $4
            AND ($5::int[] IS NULL OR ${BERLIN_YEAR('r.played_at')} = ANY($5)) AND ${SINCE_RESET}
        WHERE ${NOT_HIDDEN}
        GROUP BY u.id
      ) SELECT rank FROM ranked WHERE id = $3
    `, [MIN_PLAYERS_FOR_SCORING, subjectIds, req.user.id, last.at, yearIds]);
    me.prevRank = before ? before.rank : null;
  }

  res.json({
    minPlayers: MIN_PLAYERS_FOR_SCORING,
    subjects,
    selected: subjectIds === null ? 'all' : subjectIds,
    years,
    selectedYears: yearIds === null ? 'all' : yearIds,
    groups: lawIds.length > 1 ? [{ name: 'Rechtsfächer', ids: lawIds }] : [],
    userCount: count,
    me,
    entries: entries.map((e) => ({
      rank: e.rank, username: e.username, points: e.points, games: e.games, isMe: String(e.id) === String(req.user.id),
    })),
  });
});

module.exports = { router };
