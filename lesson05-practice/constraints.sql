-- D1–D5: выполняйте ПО ОДНОЙ команде; первые пять намеренно ошибочны.
-- D1. Нет обязательного названия.
INSERT INTO books (author_id) VALUES (1);
-- D2. Год вне диапазона.
INSERT INTO books (title, author_id, year) VALUES ('Ошибка года', 1, 3000);
-- D3. Повтор имени автора.
INSERT INTO authors (name) VALUES ('Лев Толстой');
-- D4. Несовместимый тип.
INSERT INTO books (title, author_id, year) VALUES ('Ошибка типа', 1, 'abc');
-- D5. Слишком длинная страна.
INSERT INTO authors (name, country) VALUES ('Тестовый автор', repeat('Р', 60));
-- D6. Внешнего ключа ещё нет, поэтому запись добавится.
INSERT INTO books (title, author_id) VALUES ('Сирота', 999);
SELECT * FROM books WHERE author_id = 999;
DELETE FROM books WHERE author_id = 999;
