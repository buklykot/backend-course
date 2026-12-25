// Принимаем HTTP-запрос, вызываем сервис и отправляем ответ.
const S=require('../services/booksService');
exports.list=async (req,res)=>{ res.json(await S.getAll(req.validated.query)); };
exports.search=async (req,res)=>{ res.json(await S.search(req.validated.query.title)); };
exports.one=async (req,res)=>{ res.json(await S.getById(req.params.id)); };
exports.create=async (req,res)=>{ res.status(201).json(await S.create(req.validated.body)); };
exports.update=async (req,res)=>{ res.json(await S.update(req.params.id,req.validated.body)); };
exports.remove=async (req,res)=>{ await S.remove(req.params.id); res.status(204).end(); };
