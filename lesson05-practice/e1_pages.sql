-- E1. Добавляем необязательное число страниц и задаём его трём книгам.
ALTER TABLE books ADD COLUMN pages INTEGER CHECK (pages > 0);
SELECT title FROM books WHERE title IN ('Война и мир', 'Идиот', 'Отцы и дети');
UPDATE books SET pages = CASE title
    WHEN 'Война и мир' THEN 1225
    WHEN 'Идиот' THEN 640
    WHEN 'Отцы и дети' THEN 240
END WHERE title IN ('Война и мир', 'Идиот', 'Отцы и дети');
SELECT title, pages FROM books WHERE pages IS NOT NULL;
