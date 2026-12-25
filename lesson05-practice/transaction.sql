-- E2. Временно обнуляем цены и проверяем количество строк.
BEGIN;
UPDATE books SET price = 0;
SELECT count(*) FROM books WHERE price = 0;

-- Отменяем обновление и проверяем исходные цены.
ROLLBACK;
SELECT count(*) FROM books WHERE price = 0;
