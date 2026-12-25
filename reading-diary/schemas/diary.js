// Проверяем поля, параметры маршрута и параметры списка.
const {z} = require('zod');
const intId = z.number().int().positive().max(2147483647);
const qInt = z.string().regex(/^[1-9][0-9]*$/).transform(Number).pipe(intId);
const idSchema = z.object({id:qInt});
const status = z.enum(['planned','reading','finished']);
const listSchema = z.object({name:z.string().trim().min(1).max(100)}).strict();
const entrySchema = z.object({
  list_id:intId, title:z.string().trim().min(1).max(200),
  author:z.string().trim().min(1).max(100),
  status:status.optional(), rating:z.number().int().min(1).max(5).nullable().optional(),
  notes:z.string().max(5000).optional()
}).strict();
const patchEntrySchema = entrySchema.partial().refine(v=>Object.keys(v).length>0,'Передайте хотя бы одно поле');
const querySchema = z.object({
  page:qInt.optional().default('1'), limit:qInt.refine(v=>v<=100,'Максимум 100').optional().default('10'),
  status:status.optional(), listId:qInt.optional(), search:z.string().trim().max(200).optional()
}).strict();
const listsQuery = z.object({page:qInt.optional().default('1'),limit:qInt.refine(v=>v<=100).optional().default('10')}).strict();
module.exports={idSchema,listSchema,entrySchema,patchEntrySchema,querySchema,listsQuery};
