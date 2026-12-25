-- E2. Демонстрируем CASCADE на временных данных, не затрагивая реальные книги.
-- В конце ROLLBACK восстановит исходную схему RESTRICT и удалит тестовые записи.
BEGIN;
ALTER TABLE books DROP CONSTRAINT books_author_id_fkey;
ALTER TABLE books ADD CONSTRAINT books_author_id_fkey
  FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE;
INSERT INTO authors (name) VALUES ('Временный автор E2');
INSERT INTO books (title, author_id, price)
VALUES ('Временная книга E2', (SELECT id FROM authors WHERE name = 'Временный автор E2'), 100);
DELETE FROM authors WHERE name = 'Временный автор E2';
SELECT COUNT(*) AS test_books_left FROM books WHERE title = 'Временная книга E2';
ROLLBACK;
-- Ожидается 0; после ROLLBACK внешний ключ снова RESTRICT.
