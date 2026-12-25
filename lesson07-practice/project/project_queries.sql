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

-- JOIN связывает записи с подборками.
SELECT l.name AS list_name, e.title, e.author, e.status, e.rating
FROM reading_entries e JOIN reading_lists l ON l.id=e.list_id
ORDER BY l.name, e.title;

-- Ожидаемый результат на пустой демонстрационной базе (порядок зависит от локали):
-- Классика | Вишнёвый сад | Антон Чехов | finished | 5
-- Классика | Идиот | Фёдор Достоевский | reading | NULL
-- На будущее | Мастер и Маргарита | Михаил Булгаков | planned | NULL
