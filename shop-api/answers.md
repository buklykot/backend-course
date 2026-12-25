# Практическое занятие 4 — проектирование API

## B1. Адреса в REST-стиле

| Исходный адрес | Метод и новый адрес |
|---|---|
| GET /getAllProducts | GET /api/products |
| POST /product/add | POST /api/products |
| GET /products/delete?id=7 | DELETE /api/products/7 |
| POST /updateProduct/7 (только цена) | PATCH /api/products/7 |
| GET /Categories/3/getProducts | GET /api/categories/3/products |
| GET /categories/3/products/7/reviews/12/author | GET /api/reviews/12/author |

Последний адрес слишком глубоко вложен: для получения автора отзыва с уникальным id не нужно повторять идентификаторы категории и товара. Если известен id автора, можно запросить GET /api/students/:id или соответствующий ресурс пользователей; здесь предложен адрес автора именно отзыва.

## B2. API платформы онлайн-курсов

| Метод | Адрес | Действие | Успех |
|---|---|---|---|
| GET | /api/courses?page=1&limit=10&category=web&sort=price&order=asc | Список с параметрами | 200 |
| GET | /api/courses/1 | Один курс | 200 |
| POST | /api/courses | Создать курс | 201 |
| PATCH | /api/courses/1 | Частично изменить курс | 200 |
| DELETE | /api/courses/1 | Удалить курс | 204 |
| GET | /api/courses/1/lessons | Уроки курса | 200 |
| POST | /api/courses/1/lessons | Добавить урок | 201 |
| GET | /api/students | Список студентов | 200 |
| GET | /api/students/5 | Один студент | 200 |
| POST | /api/courses/1/enrollments | Записать студента (тело {"studentId":5}) | 201 |
| GET | /api/courses/1/enrollments | Список записей на курс | 200 |

Создание курса, POST /api/courses:

```json
{"name":"Основы Node.js","category":"web","price":120}
```

Пример ошибки 400 при пустом названии и отрицательной цене:

```json
{"error":"Ошибка валидации","details":[
  {"field":"name","message":"Название обязательно"},
  {"field":"price","message":"Цена должна быть больше 0"}
]}
```
