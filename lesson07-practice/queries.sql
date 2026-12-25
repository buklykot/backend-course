-- B2. Проверяем данные после занятия 5.
SELECT * FROM books;
SELECT * FROM authors;

-- B3. Ищем книги, у которых нет соответствующего автора.
SELECT b.* FROM books b LEFT JOIN authors a ON b.author_id = a.id
WHERE a.id IS NULL;

-- B3. После проверки удаляем только строки с отсутствующим автором.
DELETE FROM books b WHERE NOT EXISTS (SELECT 1 FROM authors a WHERE a.id = b.author_id);

-- C1. Сортируем по цене и названию.
SELECT * FROM books ORDER BY price DESC, title ASC;

-- C2. Выбираем книги нужных лет, содержащие букву «о».
SELECT title FROM books WHERE year BETWEEN 1850 AND 1900 AND title ILIKE '%о%';

-- C3. Вычисляем пять агрегатов одним запросом.
SELECT COUNT(*) AS book_count, SUM(price) AS total_price,
       ROUND(AVG(price), 2) AS avg_price, MIN(year) AS earliest_year,
       MAX(year) AS latest_year FROM books;

-- C4. Считаем книги и среднюю цену каждого автора, включая авторов без книг.
SELECT a.id, a.name, COUNT(b.id) AS book_count, ROUND(AVG(b.price), 2) AS avg_price
FROM authors a LEFT JOIN books b ON a.id = b.author_id
GROUP BY a.id, a.name ORDER BY book_count DESC, a.name;

-- C5. Отбираем группы, в которых три книги или больше.
SELECT a.id, a.name, COUNT(b.id) AS book_count, ROUND(AVG(b.price), 2) AS avg_price
FROM authors a LEFT JOIN books b ON a.id = b.author_id
GROUP BY a.id, a.name HAVING COUNT(b.id) >= 3
ORDER BY book_count DESC, a.name;

-- C6. Теперь запустите schema.sql (отдельно). Он добавляет RESTRICT и индексы.
-- C7. Намеренная ошибка FK; выполняйте отдельно. Снимок C5.png.
INSERT INTO books (title, author_id, price) VALUES ('Тест FK', 999, 100);

-- C8. Намеренная ошибка FK; выполняйте отдельно. Снимок C6.png.
DELETE FROM authors WHERE id = 1;

-- C9. Выводим только книги с авторами.
SELECT b.title, a.name AS author_name, a.country
FROM books b INNER JOIN authors a ON b.author_id = a.id
ORDER BY a.name, b.title;

-- C10. Выводим и авторов без книг: COUNT(b.id) для них равен 0.
SELECT a.name, COUNT(b.id) AS book_count
FROM authors a LEFT JOIN books b ON a.id = b.author_id
GROUP BY a.id, a.name ORDER BY a.name;

-- C11. Индексы создаются в schema.sql; повторение безопасно.
CREATE INDEX IF NOT EXISTS idx_books_author_id ON books(author_id);
CREATE INDEX IF NOT EXISTS idx_books_year ON books(year);
EXPLAIN SELECT * FROM books WHERE author_id = 2;

-- E1. Минимальная и максимальная цена книги автора.
SELECT a.name, MIN(b.price) AS min_price, MAX(b.price) AS max_price
FROM authors a LEFT JOIN books b ON a.id = b.author_id
GROUP BY a.id, a.name ORDER BY a.name;
