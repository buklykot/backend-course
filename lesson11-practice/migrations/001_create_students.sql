-- Создаём таблицу студентов (дополнительная сущность для следующего занятия).
CREATE TABLE IF NOT EXISTS students (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    group_name VARCHAR(40) NOT NULL
);
