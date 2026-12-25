-- E3. Пример основной сущности интернет-магазина.
-- Если тема вашего итогового проекта другая, адаптируйте этот пример.
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku VARCHAR(40) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(8,2) NOT NULL CHECK (price > 0),
    in_stock BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
