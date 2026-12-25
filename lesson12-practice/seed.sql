-- Заполняем чистую учебную базу; любую существующую запись не перезаписываем.
INSERT INTO authors(name,country,born_year) VALUES
 ('Лев Толстой','Россия',1828), ('Фёдор Достоевский','Россия',1821),
 ('Антон Чехов','Россия',1860), ('Александр Пушкин','Россия',1799),
 ('Михаил Булгаков','Россия',1891), ('Неизвестный автор',NULL,NULL),
 ('Иван Тургенев','Россия',1818) ON CONFLICT(name) DO NOTHING;
INSERT INTO books(title,author_id,year,price)
SELECT v.title,a.id,v.year,v.price FROM (VALUES
 ('Война и мир','Лев Толстой',1869,650.00),('Анна Каренина','Лев Толстой',1877,520.00),
 ('Воскресение','Лев Толстой',1899,380.00),('Преступление и наказание','Фёдор Достоевский',1866,495.00),
 ('Идиот','Фёдор Достоевский',1869,528.00),('Братья Карамазовы','Фёдор Достоевский',1880,660.00),
 ('Бесы','Фёдор Достоевский',1872,517.00),('Вишнёвый сад','Антон Чехов',1904,250.00),
 ('Три сестры','Антон Чехов',1901,240.00),('Дама с собачкой','Антон Чехов',1899,200.00),
 ('Евгений Онегин','Александр Пушкин',1833,350.00),('Капитанская дочка','Александр Пушкин',1836,300.00),
 ('Мастер и Маргарита','Михаил Булгаков',1967,550.00),('Белая гвардия','Михаил Булгаков',1925,420.00),
 ('Отцы и дети','Иван Тургенев',1862,400.00)
) v(title,name,year,price) JOIN authors a ON a.name=v.name
WHERE NOT EXISTS (SELECT 1 FROM books b WHERE b.title=v.title AND b.author_id=a.id);
INSERT INTO students(name,email,group_name) VALUES ('Тестовый студент','student@example.test','БПИ-24-РП-2')
ON CONFLICT(email) DO NOTHING;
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
