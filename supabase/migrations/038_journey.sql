-- Reise: Lernpfad im Duolingo-Stil. Je Fach eine Reise aus Lektionen, dazu eine tägliche Lernserie (Streak) mit Serien-Freeze.
-- Vorerst nur für Nico sichtbar (src/journey.js). Lektionen können später beliebig ergänzt werden (INSERT in journey_lessons).
-- tasks: [{ "text": "Frage", "answers": ["A", "B", …], "correct": [0] }]  (mehrere Indizes = Mehrfachauswahl)
CREATE TABLE quiz.journey_lessons (
  id         SERIAL PRIMARY KEY,
  subject_id INTEGER NOT NULL REFERENCES quiz.subjects(id) ON DELETE CASCADE,
  position   INTEGER NOT NULL,
  title      TEXT NOT NULL,
  tasks      JSONB NOT NULL,
  UNIQUE (subject_id, position)
);

-- Fortschritt: beste Sternzahl (1–3) je Lektion
CREATE TABLE quiz.journey_progress (
  user_id      BIGINT NOT NULL REFERENCES quiz.users(id) ON DELETE CASCADE,
  lesson_id    INTEGER NOT NULL REFERENCES quiz.journey_lessons(id) ON DELETE CASCADE,
  stars        SMALLINT NOT NULL CHECK (stars BETWEEN 1 AND 3),
  completions  INTEGER NOT NULL DEFAULT 1,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id)
);

-- Serie: aufeinanderfolgende Lerntage (Berliner Zeit). Ein Freeze rettet genau einen verpassten Tag.
CREATE TABLE quiz.journey_streaks (
  user_id      BIGINT PRIMARY KEY REFERENCES quiz.users(id) ON DELETE CASCADE,
  current_days INTEGER NOT NULL DEFAULT 0,
  best_days    INTEGER NOT NULL DEFAULT 0,
  last_day     DATE,                          -- letzter gezählter Tag (Lerntag oder durch Freeze gedeckter Tag)
  freezes      SMALLINT NOT NULL DEFAULT 1,
  frozen_day   DATE,                          -- zuletzt durch einen Freeze gedeckter Tag (für den Hinweis)
  lost_days    INTEGER NOT NULL DEFAULT 0,    -- Länge der zuletzt abgebrochenen Serie (für den Hinweis), 0 nach der nächsten Lektion
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON quiz.journey_lessons, quiz.journey_progress, quiz.journey_streaks TO quiz_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA quiz TO quiz_app;

-- Erste Reise: Politik. Zum Start eine Lektion je vorhandenem Quiz (höchstens 10 Aufgaben, größere Quiz werden gleichmäßig geteilt).
-- Die endgültigen Fragen und Aufgaben kommen später und ersetzen diese Platzhalter-Lektionen.
INSERT INTO quiz.journey_lessons (subject_id, position, title, tasks)
SELECT s.id,
       row_number() OVER (ORDER BY g.quiz_order, g.part)::int,
       g.title || CASE WHEN g.parts > 1 THEN ' – Teil ' || (g.part + 1) ELSE '' END,
       g.tasks
FROM quiz.subjects s
JOIN LATERAL (
  SELECT t.quiz_order, t.part, t.parts, t.title,
         jsonb_agg(jsonb_build_object('text', t.text, 'answers', t.answers, 'correct', t.correct) ORDER BY t.position) AS tasks
  FROM (
    SELECT q.id AS quiz_id, q.created_at AS quiz_order, q.title, qq.position, qq.text, qq.answers,
           to_jsonb(ARRAY(
             SELECT i FROM generate_series(0, jsonb_array_length(qq.answers) - 1) i
             WHERE ((CASE WHEN qq.multi THEN COALESCE(qq.correct_mask, 0) ELSE (1 << qq.correct) END) >> i) & 1 = 1
           )) AS correct,
           CEIL(COUNT(*) OVER (PARTITION BY q.id) / 10.0)::int AS parts,
           ((ROW_NUMBER() OVER (PARTITION BY q.id ORDER BY qq.position) - 1) * CEIL(COUNT(*) OVER (PARTITION BY q.id) / 10.0)::int / COUNT(*) OVER (PARTITION BY q.id))::int AS part
    FROM quiz.quizzes q JOIN quiz.questions qq ON qq.quiz_id = q.id
    WHERE q.subject_id = s.id AND q.kind = 'quiz'
  ) t
  GROUP BY t.quiz_id, t.quiz_order, t.part, t.parts, t.title
) g ON TRUE
WHERE s.name = 'Politik';
