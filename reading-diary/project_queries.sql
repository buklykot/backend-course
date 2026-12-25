-- JOIN: записи, подборки и владельцы (без хэшей паролей).
SELECT e.title, e.author, e.status, l.name AS list_name, u.email AS owner
FROM reading_entries e
JOIN reading_lists l ON e.list_id=l.id
JOIN users u ON l.user_id=u.id
ORDER BY e.id;

-- По одной строке на подборку, в том числе пустую.
SELECT l.name, count(e.id) AS entry_count
FROM reading_lists l LEFT JOIN reading_entries e ON e.list_id=l.id
GROUP BY l.id,l.name ORDER BY l.id;

-- Контрольный JOIN после выполнения npm run seed (PGlite, pg):
-- Идиот               | Классика   | reader@example.test
-- Вишнёвый сад         | Классика   | reader@example.test
-- Мастер и Маргарита   | На будущее | reader@example.test
