-- One row per thing a learner did. No names, emails, IP addresses or browser IDs:
-- sid is a random number made fresh on each page load and never stored by the site.
CREATE TABLE events (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, -- when it arrived, UTC, ISO 8601
  day TEXT NOT NULL, -- the UTC date of ts, for daily charts
  name TEXT NOT NULL, -- what happened, e.g. task_check
  sid TEXT, -- the page-load session it came from
  country TEXT, -- two-letter code from Cloudflare, XX if unknown
  lang TEXT, -- en or uk
  device TEXT, -- mobile or desktop
  level INTEGER,
  task TEXT,
  lesson TEXT,
  kind TEXT, -- write, fix, predict or challenge
  detail TEXT, -- e.g. pass or the reason a check failed
  n INTEGER -- e.g. which hint was opened
);

CREATE INDEX events_name_day ON events (name, day);
CREATE INDEX events_task ON events (task, name);
