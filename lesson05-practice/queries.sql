-- C3.1. Считаем авторов (6).
SELECT count(*) FROM authors;

-- C3.2. Считаем книги (15).
SELECT count(*) FROM books;

-- C3.3. Выбираем книги, изданные до 1880 года (7).
SELECT title, year FROM books WHERE year < 1880;

-- C3.4. Считаем книги Достоевского (4).
SELECT count(*) FROM books WHERE author_id = 2;

-- C3.5. Выбираем книги дороже 500, которые есть в наличии (4).
SELECT title, price FROM books WHERE price > 500 AND in_stock = true;

-- C3.6. Выбираем авторов, родившихся после 1850 года (2).
SELECT name, born_year FROM authors WHERE born_year > 1850;

-- C3.7. Выбираем книги за 1865–1875 годы включительно (4).
SELECT title, year FROM books WHERE year >= 1865 AND year <= 1875;

-- C3.8. Считаем книги Чехова (4).
SELECT count(*) FROM books WHERE author_id = 3;

-- C3.9. Выбираем авторов без страны (1).
SELECT name FROM authors WHERE country IS NULL;

-- C3.10. Выводим книги Толстого с русскими названиями столбцов (3).
SELECT title AS "Название", year AS "Год" FROM books WHERE author_id = 1;

-- C4.1. Проверяем, затем повышаем цены Достоевского на 10%.
SELECT title, price FROM books WHERE author_id = 2;
UPDATE books SET price = price * 1.10 WHERE author_id = 2;
SELECT title, price FROM books WHERE title = 'Идиот';

-- C4.2. Проверяем, затем помечаем старые книги как отсутствующие.
SELECT title, year FROM books WHERE year < 1870;
UPDATE books SET in_stock = false WHERE year < 1870;

-- C4.3. Проверяем и удаляем «Палату № 6».
SELECT * FROM books WHERE title = 'Палата № 6';
DELETE FROM books WHERE title = 'Палата № 6';
SELECT count(*) FROM books;

-- C4.4. Добавляем Тургенева, узнаём его id и добавляем книгу.
INSERT INTO authors (name, country, born_year) VALUES ('Иван Тургенев', 'Россия', 1818);
SELECT id FROM authors WHERE name = 'Иван Тургенев';
INSERT INTO books (title, author_id, year, price)
VALUES ('Отцы и дети', (SELECT id FROM authors WHERE name = 'Иван Тургенев'), 1862, 400.00);

-- C4. Контроль: 15 книг, 5 отсутствуют.
SELECT count(*) FROM books;
SELECT count(*) FROM books WHERE in_stock = false;

-- E1. Добавляем необязательное число страниц и задаём его трём книгам.
ALTER TABLE books ADD COLUMN pages INTEGER CHECK (pages > 0);
SELECT title FROM books WHERE title IN ('Война и мир', 'Идиот', 'Отцы и дети');
UPDATE books SET pages = CASE title
    WHEN 'Война и мир' THEN 1225
    WHEN 'Идиот' THEN 640
    WHEN 'Отцы и дети' THEN 240
END WHERE title IN ('Война и мир', 'Идиот', 'Отцы и дети');
SELECT title, pages FROM books WHERE pages IS NOT NULL;
