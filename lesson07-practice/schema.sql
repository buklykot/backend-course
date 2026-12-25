-- C6. Добавляем внешний ключ только после проверки B3.
-- При повторном запуске не создаём второе ограничение.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'books'::regclass AND contype = 'f'
      AND conname IN ('books_author_id_fkey', 'fk_books_author')
  ) THEN
    ALTER TABLE books ADD CONSTRAINT books_author_id_fkey
      FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE RESTRICT;
  END IF;
END $$;

-- C11. Создаём индексы для поиска по внешнему ключу и году издания.
CREATE INDEX IF NOT EXISTS idx_books_author_id ON books(author_id);
CREATE INDEX IF NOT EXISTS idx_books_year ON books(year);
