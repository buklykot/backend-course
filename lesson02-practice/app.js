// Подключаем Express и разбор JSON.
const express = require('express');
const app = express();
app.use(express.json());

// Создаём массив книг и независимый счётчик номеров.
const books = [
  { id: 1, title: 'Война и мир', author: 'Толстой', year: 1869 },
  { id: 2, title: 'Анна Каренина', author: 'Толстой', year: 1877 },
  { id: 3, title: 'Идиот', author: 'Достоевский', year: 1869 },
  { id: 4, title: 'Вишнёвый сад', author: 'Чехов', year: 1904 }
];
let nextId = 5;

// Реализуем первые маршруты.
app.get('/', (req, res) => res.send('Express работает'));
app.get('/about', (req, res) => res.json({
  name: 'Мария', group: 'УКАЖИТЕ ГРУППУ', course: 'Backend-разработка'
}));
app.get('/api/hello/:name', (req, res) => {
  res.json({ message: 'Привет, ' + req.params.name + '!' });
});
app.get('/api/sum', (req, res) => {
  const { a, b } = req.query;
  if (typeof a !== 'string' || typeof b !== 'string' ||
      !a.trim() || !b.trim() || !Number.isFinite(Number(a)) ||
      !Number.isFinite(Number(b))) {
    return res.status(400).json({ error: 'Параметры a и b должны быть числами' });
  }
  res.json({ sum: Number(a) + Number(b) });
});

// Проверяем все данные книги; при ошибке возвращаем её описание.
function bookError(data) {
  const { title, author, year } = data || {};
  if (typeof title !== 'string' || !title.trim()) return 'Поле title обязательно';
  if (typeof author !== 'string' || !author.trim()) return 'Поле author обязательно';
  if (typeof year !== 'number' || !Number.isFinite(year) ||
      year > new Date().getFullYear()) return 'Поле year должно быть числом не больше текущего года';
  return null;
}
function fields(data) {
  return { title: data.title.trim(), author: data.author.trim(), year: data.year };
}

// Получаем список, фильтруем по автору и сортируем копию массива (E2).
app.get('/api/books', (req, res) => {
  let result = [...books];
  if (req.query.author) result = result.filter(b => b.author === req.query.author);
  if (req.query.sort === 'year') result.sort((a, b) => a.year - b.year);
  if (req.query.sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  res.json(result);
});

// Объявляем статистику раньше параметрического маршрута.
app.get('/api/books/stats', (req, res) => {
  const years = books.map(b => b.year);
  res.json({
    count: books.length,
    oldestYear: years.length ? Math.min(...years) : null,
    newestYear: years.length ? Math.max(...years) : null
  });
});

// Получаем книгу по id.
app.get('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Книга не найдена' });
  res.json(book);
});

// Создаём книгу только после проверки полей.
app.post('/api/books', (req, res) => {
  const error = bookError(req.body);
  if (error) return res.status(400).json({ error });
  const book = { id: nextId++, ...fields(req.body) };
  books.push(book);
  res.status(201).json(book);
});

// Полностью заменяем поля существующей книги.
app.put('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Книга не найдена' });
  const error = bookError(req.body);
  if (error) return res.status(400).json({ error });
  Object.assign(book, fields(req.body));
  res.json(book);
});

// Обновляем только переданные поля, сохраняя остальные (E1).
app.patch('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Книга не найдена' });
  const combined = { ...book };
  for (const key of ['title', 'author', 'year']) {
    if (Object.hasOwn(req.body || {}, key)) combined[key] = req.body[key];
  }
  const error = bookError(combined);
  if (error) return res.status(400).json({ error });
  Object.assign(book, fields(combined));
  res.json(book);
});

// Удаляем книгу, возвращая пустой ответ.
app.delete('/api/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ error: 'Книга не найдена' });
  books.splice(index, 1);
  res.status(204).end();
});

// Обрабатываем неизвестные адреса и ошибки разбора JSON.
app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// Запускаем приложение.
app.listen(3000, () => console.log('http://localhost:3000'));
