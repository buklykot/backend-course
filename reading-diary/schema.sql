-- Создаём таблицу пользователей; обычная регистрация всегда получает роль user.
CREATE TABLE users (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
-- Каждая подборка принадлежит зарегистрированному пользователю.
CREATE TABLE reading_lists (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  name VARCHAR(100) NOT NULL CHECK (length(trim(name)) > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, name)
);
CREATE INDEX idx_reading_lists_user ON reading_lists(user_id);
-- Запись принадлежит подборке; владелец определяется через FK.
CREATE TABLE reading_entries (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  list_id INTEGER NOT NULL REFERENCES reading_lists(id) ON DELETE RESTRICT,
  title VARCHAR(200) NOT NULL CHECK (length(trim(title)) > 0),
  author VARCHAR(100) NOT NULL CHECK (length(trim(author)) > 0),
  status VARCHAR(20) NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','reading','finished')),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (list_id, title, author)
);
CREATE INDEX idx_entries_list_status ON reading_entries(list_id,status);
