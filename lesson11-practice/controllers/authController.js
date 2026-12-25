// Передаём проверенные данные сервису и отправляем результат.
const service=require('../services/authService');
exports.register=async(req,res)=>res.status(201).json(await service.register(req.validated.body));
exports.login=async(req,res)=>res.json(await service.login(req.validated.body));
exports.me=async(req,res)=>res.json(await service.me(req.user.id));
