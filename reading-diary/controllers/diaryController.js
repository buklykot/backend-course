// Контроллеры переводят результат сервиса в HTTP-ответ.
const s=require('../services/diaryService');
exports.lists=async(req,res)=>res.json(await s.getLists(req.user,req.validated.query));
exports.list=async(req,res)=>res.json(await s.getList(req.user,req.validated.params.id));
exports.newList=async(req,res)=>res.status(201).json(await s.createList(req.user,req.validated.body));
exports.editList=async(req,res)=>res.json(await s.updateList(req.user,req.validated.params.id,req.validated.body));
exports.deleteList=async(req,res)=>{await s.removeList(req.user,req.validated.params.id);res.status(204).end();};
exports.entries=async(req,res)=>res.json(await s.getEntries(req.user,req.validated.query));
exports.entry=async(req,res)=>res.json(await s.getEntry(req.user,req.validated.params.id));
exports.newEntry=async(req,res)=>res.status(201).json(await s.createEntry(req.user,req.validated.body));
exports.editEntry=async(req,res)=>res.json(await s.updateEntry(req.user,req.validated.params.id,req.validated.body));
exports.deleteEntry=async(req,res)=>{await s.removeEntry(req.user,req.validated.params.id);res.status(204).end();};
exports.users=async(req,res)=>res.json(await s.getUsers());
