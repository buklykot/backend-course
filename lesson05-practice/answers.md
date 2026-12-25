# Практическое занятие 5 — ответы

## Часть A
В предоставленной методичке текст заданий части A отсутствует; приведены задания B–E.

## C3.6
При born_year < 1850 будут выбраны Толстой, Достоевский и Пушкин (3 строки); неизвестный автор не попадёт ни в один результат, так как сравнение с NULL возвращает UNKNOWN, а WHERE выбирает только TRUE.

## D. Ограничения

Выполняйте команды из constraints.sql по одной. Ниже сообщения, полученные при тестировании SQL в PostgreSQL-движке PGlite (англоязычная локализация; текст DETAIL может отличаться). После запуска сверьте с выводом своей консоли.

D1. `INSERT INTO books (author_id) VALUES (1);`
Сообщение: null value in column "title" of relation "books" violates not-null constraint.
Нарушено NOT NULL.

D2. `INSERT INTO books (title, author_id, year) VALUES ('Ошибка года', 1, 3000);`
Сообщение: new row for relation "books" violates check constraint "books_year_check".
Нарушено CHECK (год от 1000 до 2100).

D3. `INSERT INTO authors (name) VALUES ('Лев Толстой');`
Сообщение: duplicate key value violates unique constraint "authors_name_key".
Нарушено UNIQUE.

D4. `INSERT INTO books (title, author_id, year) VALUES ('Ошибка типа', 1, 'abc');`
Сообщение: invalid input syntax for type integer: "abc".
Нарушено требование к типу INTEGER.

D5. `INSERT INTO authors (name, country) VALUES ('Тестовый автор', repeat('Р', 60));`
Сообщение: value too long for type character varying(50).
Превышена длина VARCHAR(50).

D6. `INSERT INTO books (title, author_id) VALUES ('Сирота', 999);`
Запись добавляется, хотя автора с id 999 нет, потому что внешний ключ ещё не задан. Это нарушает ссылочную целостность; нужно FOREIGN KEY (author_id) REFERENCES authors(id). После проверки выполняем DELETE FROM books WHERE author_id = 999;.

## E2
До ROLLBACK в транзакции 15 книг имеют нулевую цену. После отката количество равно 0, поскольку UPDATE отменён, а исходные товары имеют положительную цену.

## E3
В качестве примера основной сущности выбраны товары магазина: SKU и название храним в VARCHAR, цену в NUMERIC с двумя знаками после запятой, наличие в BOOLEAN, время — в TIMESTAMPTZ. NOT NULL задаёт обязательность, UNIQUE не позволяет повторять SKU, DEFAULT задаёт наличие и время, CHECK запрещает неположительную цену. Если тема проекта другая, замените пример согласно project.md.
