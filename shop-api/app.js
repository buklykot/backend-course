// Подключаем приложение и общие обработчики.
const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const HttpError = require('./errors/HttpError');
const errorHandler = require('./middleware/errorHandler');
const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');

// Настраиваем журнал, разбор JSON и ресурсы.
app.use(logger);
app.use(express.json());
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);

// Обрабатываем неизвестный адрес и централизуем ошибки.
app.use((req, res, next) => next(new HttpError(404, 'Маршрут не найден')));
app.use(errorHandler);

// Позволяем выбрать порт через переменную окружения.
const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log('http://localhost:' + PORT));
