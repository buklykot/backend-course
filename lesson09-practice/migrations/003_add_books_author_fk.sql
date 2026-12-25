-- Добавляем связь и индексы отдельной миграцией.
ALTER TABLE books ADD CONSTRAINT fk_books_author FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE RESTRICT;
CREATE INDEX idx_books_author_id ON books(author_id);
CREATE INDEX idx_books_year ON books(year);
