// Принимаем HTTP-запрос, вызываем сервис и отправляем ответ.
const S=require('../services/authorsService');
exports.list=async (req,res)=>{ res.json(await S.getAll()); };
exports.createWithBook=async (req,res)=>{ res.status(201).json(await S.createWithBook(req.validated.body)); };
