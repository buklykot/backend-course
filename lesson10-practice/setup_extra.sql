-- Создаём таблицу студентов (дополнительная сущность для следующего занятия).
CREATE TABLE IF NOT EXISTS students (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    group_name VARCHAR(40) NOT NULL
);
-- «Читательский дневник»: одна подборка содержит много записей.
CREATE TABLE IF NOT EXISTS reading_lists (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS reading_entries (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    list_id INTEGER NOT NULL REFERENCES reading_lists(id) ON DELETE RESTRICT,
    title VARCHAR(200) NOT NULL CHECK (length(trim(title)) > 0),
    author VARCHAR(100) NOT NULL CHECK (length(trim(author)) > 0),
    status VARCHAR(20) NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','reading','finished')),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    notes TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_entries_list_id ON reading_entries(list_id);
-- E3. Создаём демонстрационные подборки и записи, если их ещё нет.
INSERT INTO reading_lists (name) VALUES ('Классика'), ('На будущее') ON CONFLICT (name) DO NOTHING;
INSERT INTO reading_entries (list_id, title, author, status, rating, notes)
SELECT l.id, v.title, v.author, v.status, v.rating, v.notes
FROM (VALUES
 ('Классика','Вишнёвый сад','Антон Чехов','finished',5,'Пьеса о переменах'),
 ('Классика','Идиот','Фёдор Достоевский','reading',NULL,'Читаю постепенно'),
 ('На будущее','Мастер и Маргарита','Михаил Булгаков','planned',NULL,'')
) AS v(list_name,title,author,status,rating,notes)
JOIN reading_lists l ON l.name = v.list_name
WHERE NOT EXISTS (SELECT 1 FROM reading_entries e WHERE e.list_id=l.id AND e.title=v.title);
