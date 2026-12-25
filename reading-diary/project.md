# Читательский дневник

**Описание.** REST API для любителей чтения: пользователь создаёт подборки, записывает прочитанные и запланированные книги, отмечает статус, ставит оценку и хранит заметки. Данные хранятся в PostgreSQL и доступны после перезапуска сервера.

**Роли.** user работает только со своими подборками и записями. admin может видеть и модерировать все подборки и записи, просматривать пользователей; регистрация через API всегда создаёт user.

| Сущность | Поля |
|---|---|
| users | id INTEGER PK, email VARCHAR(254) UNIQUE, password_hash TEXT, role VARCHAR(20), created_at TIMESTAMPTZ |
| reading_lists | id INTEGER PK, user_id INTEGER FK, name VARCHAR(100), created_at TIMESTAMPTZ; UNIQUE(user_id,name) |
| reading_entries | id INTEGER PK, list_id INTEGER FK, title VARCHAR(200), author VARCHAR(100), status VARCHAR(20), rating INTEGER NULL, notes TEXT, created_at TIMESTAMPTZ; UNIQUE(list_id,title,author) |

**Связи.** users 1:N reading_lists; reading_lists 1:N reading_entries. FK используют RESTRICT: нельзя случайно удалить родителя с дочерними записями.

**Действия.** Регистрация и вход; создание и переименование подборки; добавление книги; чтение списка/одной записи; изменение статуса, оценки, заметок; удаление записи; фильтрация по статусу и подборке; поиск по названию/автору; пагинация; просмотр списка пользователей администратором.

## REST API

| Метод | URL | Действие |
|---|---|---|
| POST | /api/auth/register | регистрация |
| POST | /api/auth/login | выдача JWT |
| GET | /api/auth/me | профиль |
| GET | /api/lists?page=1&limit=10 | подборки |
| POST | /api/lists | создать подборку |
| GET | /api/lists/:id | одна подборка |
| PATCH | /api/lists/:id | переименовать |
| DELETE | /api/lists/:id | удалить пустую |
| GET | /api/entries?status=finished&page=1&limit=10 | фильтр и пагинация |
| GET | /api/entries/:id | одна запись |
| POST | /api/entries | создать запись |
| PATCH | /api/entries/:id | изменить запись |
| DELETE | /api/entries/:id | удалить запись |
| GET | /api/admin/users | список пользователей (admin) |
| GET | /health | готовность HTTP-сервера |

Стек: Node.js, Express, PostgreSQL, pg, Zod, bcrypt, jsonwebtoken, dotenv, Helmet, CORS, express-rate-limit, Postman/Newman.
