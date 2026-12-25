// Создаём класс ошибки HTTP со статусом и сообщением.
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
module.exports = HttpError;
