// Создаём отдельный роутер и хранилище книг.
const router = require('express').Router();
const HttpError = require('../errors/HttpError');
const checkApiKey = require('../middleware/checkApiKey');
const requireJson = require('../middleware/requireJson');
const books = [
  { id: 1, title: 'Война и мир', author: 'Толстой', year: 1869 },
  { id: 2, title: 'Анна Каренина', author: 'Толстой', year: 1877 },
  { id: 3, title: 'Идиот', author: 'Достоевский', year: 1869 },
  { id: 4, title: 'Вишнёвый сад', author: 'Чехов', year: 1904 }
];
let nextId = 5;

// Ищем книгу один раз и сохраняем её в req.book.
function findBook(req, res, next) {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return next(new HttpError(404, 'Книга не найдена'));
  req.book = book;
  next();
}

// Проверяем поля и передаём ошибки через next.
function validateBook(req, res, next) {
  const { title, author, year } = req.body || {};
  if (typeof title !== 'string' || !title.trim()) {
    return next(new HttpError(400, 'Поле title обязательно'));
  }
  if (typeof author !== 'string' || !author.trim()) {
    return next(new HttpError(400, 'Поле author обязательно'));
  }
  if (typeof year !== 'number' || !Number.isFinite(year) ||
      year > new Date().getFullYear()) {
    return next(new HttpError(400, 'Поле year должно быть числом не больше текущего года'));
  }
  req.validBook = { title: title.trim(), author: author.trim(), year };
  next();
}

// Сохраняем фильтрацию и сортировку из предыдущего занятия.
router.get('/', (req, res) => {
  let result = [...books];
  if (req.query.author) result = result.filter(b => b.author === req.query.author);
  if (req.query.sort === 'year') result.sort((a, b) => a.year - b.year);
  if (req.query.sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  res.json(result);
});
router.get('/stats', (req, res) => {
  const years = books.map(b => b.year);
  res.json({
    count: books.length,
    oldestYear: years.length ? Math.min(...years) : null,
    newestYear: years.length ? Math.max(...years) : null
  });
});

// Подключаем проверки к каждому маршруту в нужном порядке.
router.get('/:id', findBook, (req, res) => res.json(req.book));
router.post('/', checkApiKey, requireJson, validateBook, (req, res) => {
  const book = { id: nextId++, ...req.validBook };
  books.push(book);
  res.status(201).json(book);
});
router.put('/:id', checkApiKey, findBook, requireJson, validateBook, (req, res) => {
  Object.assign(req.book, req.validBook);
  res.json(req.book);
});

// Сохраняем PATCH из предыдущего занятия и также защищаем его.
router.patch('/:id', checkApiKey, findBook, requireJson, (req, res, next) => {
  const data = { ...req.book };
  for (const key of ['title', 'author', 'year']) {
    if (Object.hasOwn(req.body || {}, key)) data[key] = req.body[key];
  }
  req.body = data;
  next();
}, validateBook, (req, res) => {
  Object.assign(req.book, req.validBook);
  res.json(req.book);
});
router.delete('/:id', checkApiKey, findBook, (req, res) => {
  books.splice(books.indexOf(req.book), 1);
  res.status(204).end();
});

// Экспортируем роутер.
module.exports = router;
