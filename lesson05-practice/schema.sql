-- C1. Удаляем старые таблицы в учебной базе library.
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS authors;

-- Создаём таблицу авторов с автоматическим идентификатором.
CREATE TABLE authors (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    country VARCHAR(50),
    born_year INTEGER CHECK (born_year BETWEEN 1000 AND 2100)
);

-- Создаём таблицу книг. Внешний ключ добавим на следующем занятии.
CREATE TABLE books (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    author_id INTEGER NOT NULL,
    year INTEGER CHECK (year BETWEEN 1000 AND 2100),
    price NUMERIC(8,2) NOT NULL DEFAULT 0 CHECK (price >= 0),
    in_stock BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
