-- Instituto Nova Tech — migración inicial (0001).
-- Equivalente SQL de db/schema.ts. Aplicar con: npm run db:migrate
-- (o npm run db:migrate:dataapi en la VM, donde el puerto 5432 está bloqueado).

CREATE TABLE IF NOT EXISTS profiles (
  email TEXT PRIMARY KEY,
  name TEXT,
  goal TEXT,
  daily_minutes INTEGER NOT NULL DEFAULT 30,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS progress (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  lesson_id TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  quiz_score INTEGER,
  quiz_total INTEGER,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (email, lesson_id)
);

CREATE TABLE IF NOT EXISTS study_log (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  day DATE NOT NULL,
  minutes INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (email, day)
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  project_id TEXT NOT NULL,
  draft TEXT,
  review_score INTEGER,
  review_verdict TEXT,
  review_strengths TEXT,
  review_improvements TEXT,
  review_next_step TEXT,
  reviewed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (email, project_id)
);

CREATE TABLE IF NOT EXISTS mentor_messages (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS qa_bookings (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  slot TEXT NOT NULL,
  topic TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS community_posts (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS job_checks (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  item_id TEXT NOT NULL,
  checked BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (email, item_id)
);

CREATE TABLE IF NOT EXISTS refund_claims (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS certificates (
  email TEXT PRIMARY KEY,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS conclusions (
  email TEXT PRIMARY KEY,
  text TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  folio TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  student_name TEXT,
  kind TEXT NOT NULL,
  amount INTEGER NOT NULL,
  method TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  access_code TEXT,
  english_extra BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS access_codes (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  kind TEXT NOT NULL,
  english_extra BOOLEAN NOT NULL DEFAULT false,
  expires_at TIMESTAMPTZ,
  first_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sale_settings (
  id SERIAL PRIMARY KEY,
  clabe TEXT,
  bank TEXT,
  holder TEXT,
  stripe_link_monthly TEXT,
  stripe_link_lifetime TEXT,
  stripe_link_english TEXT,
  whatsapp TEXT,
  sale_mode BOOLEAN NOT NULL DEFAULT false,
  creator_pin_hash TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bank_notifications (
  id SERIAL PRIMARY KEY,
  message_id TEXT NOT NULL UNIQUE,
  amount_mxn INTEGER NOT NULL,
  concept TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  bank_reference TEXT NOT NULL DEFAULT '',
  tracking_key TEXT NOT NULL DEFAULT '',
  movement_id TEXT NOT NULL DEFAULT '',
  processed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
