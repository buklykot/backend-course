# Серверная разработка — практические работы и итоговый проект

## Практические работы

| Работа | Тема | Исходный код |
|---:|---|---|
| 1 | Основы HTTP, Node.js и Postman | [lesson01-practice](lesson01-practice/) |
| 2 | Express.js: первое API | [lesson02-practice](lesson02-practice/) |
| 3 | Middleware, Router и обработка ошибок | [lesson03-practice](lesson03-practice/) |
| 4 | REST API, Zod, пагинация и окружения | [shop-api](shop-api/) |
| 5 | PostgreSQL: таблицы и запросы | [lesson05-practice](lesson05-practice/) |
| 6 | Связи таблиц и JOIN | [lesson07-practice](lesson07-practice/) |
| 7 | Подключение PostgreSQL к Express | [lesson08-practice](lesson08-practice/) |
| 8 | Миграции и архитектура | [lesson09-practice](lesson09-practice/) |
| 9 | JWT и роли | [lesson10-practice](lesson10-practice/) |
| 10 | Тестирование API и Newman | [lesson11-practice](lesson11-practice/) |
| 11 | Безопасность API | [lesson12-practice](lesson12-practice/) |

Нумерация папок соответствует исходным названиям занятий. SQL-задания выполняются в PostgreSQL, а коллекции Postman находятся в папках соответствующих занятий.

## Итоговый проект «Читательский дневник»

- [Исходный код REST API](reading-diary/)
- [Описание и список маршрутов](reading-diary/project.md)
- [SQL-схема](reading-diary/schema.sql)
- [SQL-запросы](reading-diary/project_queries.sql)
- [Миграции](reading-diary/migrations/)
- [Коллекции Postman](reading-diary/postman/)

Стек: Node.js, Express, PostgreSQL, JWT, Zod. Поддерживаются личные подборки, записи о книгах, статусы и оценки, поиск, фильтрация, пагинация и разграничение доступа.

Для запуска нужны Node.js и PostgreSQL. В каждом Node.js-проекте зависимости устанавливаются с помощью `npm install`. Конфигурация базы и локальные секреты задаются в `.env` по шаблону `.env.example`. Для итогового проекта создайте пустую БД `reading_diary`, затем выполните в папке `reading-diary`:

```bash
npm install
npm run migrate
npm run seed
npm run admin
npm start
```

Перед миграциями заполните переменные подключения, случайный JWT_SECRET и отдельные пароли администратора и демонстрационного читателя. Сервер: `http://127.0.0.1:3000`. Проверка: `GET /health`. Коллекции Postman импортируются с незаполненными секретами; для итогового проекта дополнительно доступны команды `npm test`, `npm run test:html`, `npm run test:security`.

Результаты контрольных тестов в текстовом виде находятся в папках соответствующих практик и в [reading-diary/tests](reading-diary/tests/). Для проверки на своей машине требуется повторный запуск с локальным PostgreSQL.
