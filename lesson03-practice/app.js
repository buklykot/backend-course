// Подключаем Express, роутеры и промежуточные обработчики.
const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const HttpError = require('./errors/HttpError');
const errorHandler = require('./middleware/errorHandler');
const booksRouter = require('./routes/books');
const authorsRouter = require('./routes/authors');

// Сначала включаем журнал и глобальный разбор JSON.
app.use(logger);
app.use(express.json());

// Сохраняем простые маршруты предыдущего приложения.
app.get('/', (req, res) => res.send('Express работает'));
app.get('/about', (req, res) => res.json({
  name: 'Мария', group: 'УКАЖИТЕ ГРУППУ', course: 'Backend-разработка'
}));
app.get('/api/hello/:name', (req, res) => {
  res.json({ message: 'Привет, ' + req.params.name + '!' });
});
app.get('/api/sum', (req, res, next) => {
  const { a, b } = req.query;
  if (typeof a !== 'string' || typeof b !== 'string' ||
      !a.trim() || !b.trim() || !Number.isFinite(Number(a)) ||
      !Number.isFinite(Number(b))) {
    return next(new HttpError(400, 'Параметры a и b должны быть числами'));
  }
  res.json({ sum: Number(a) + Number(b) });
});

// Подключаем роутеры по общим префиксам.
app.use('/api/books', booksRouter);
app.use('/api/authors', authorsRouter);

// Искусственная ошибка для проверки статуса 500.
app.get('/api/crash', () => { throw new Error('Учебная ошибка'); });

// В самом конце подключаем обработчики 404 и ошибок.
app.use((req, res, next) => next(new HttpError(404, 'Маршрут не найден')));
app.use(errorHandler);

// Запускаем сервер.
app.listen(3000, () => console.log('http://localhost:3000'));
