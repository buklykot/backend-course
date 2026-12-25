// Подключаем встроенный модуль HTTP и создаём исходные данные.
const http = require('http');
const books = [
  { id: 1, title: 'Война и мир', author: 'Толстой', year: 1869 },
  { id: 2, title: 'Анна Каренина', author: 'Толстой', year: 1877 },
  { id: 3, title: 'Идиот', author: 'Достоевский', year: 1869 },
  { id: 4, title: 'Вишнёвый сад', author: 'Чехов', year: 1904 }
];

// Выносим формирование JSON-ответов в отдельную функцию.
function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// Создаём сервер и обрабатываем маршруты.
const server = http.createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  console.log(req.method, path);

  if (req.method === 'GET' && path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Сервер работает');
  }
  if (req.method === 'GET' && path === '/about') {
    return sendJson(res, 200, {
      name: 'Мария', group: 'УКАЖИТЕ ГРУППУ', course: 'Backend-разработка'
    });
  }
  if (req.method === 'GET' && path === '/api/time') {
    return sendJson(res, 200, { time: new Date().toISOString() });
  }
  if (req.method === 'GET' && path === '/api/books') {
    return sendJson(res, 200, books);
  }

  // Принимаем тело POST по частям и разбираем JSON после окончания.
  if (req.method === 'POST' && path === '/api/echo') {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        sendJson(res, 200, { received: JSON.parse(body) });
      } catch {
        sendJson(res, 400, { error: 'Некорректный JSON' });
      }
    });
    return;
  }

  // Возвращаем JSON с ошибкой для неизвестного маршрута.
  sendJson(res, 404, { error: 'Маршрут не найден' });
});

// Запускаем сервер на порту 3000.
server.listen(3000, () => console.log('http://localhost:3000'));
