// Описываем поля книги и проверку параметров запроса.
const { z } = require('zod');
const intId = z.number({ invalid_type_error: 'ID должен быть числом' }).int().positive().max(2147483647);
const base = z.object({
  title: z.string().trim().min(1).max(200),
  author_id: intId,
  year: z.number().int().min(1000).max(2100).nullable().optional(),
  price: z.number().finite().min(0).max(999999.99),
  in_stock: z.boolean().optional()
}).strict();
// Принимаем camelCase authorId либо author_id; ответ использует имена столбцов.
const normalize = data => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  if (!Object.hasOwn(data, 'authorId')) return data;
  const { authorId, ...rest } = data;
  if (Object.hasOwn(rest, 'author_id') && rest.author_id !== authorId) return data;
  return { ...rest, author_id: authorId };
};
const bookSchema = z.preprocess(normalize, base);
const patchSchema = z.preprocess(normalize, base.partial().refine(d => Object.keys(d).length > 0, 'Укажите хотя бы одно поле'));
const idParam = z.string().regex(/^[1-9][0-9]*$/).transform(Number).pipe(intId);
const listSchema = z.object({authorId: idParam.optional(),
  sort: z.enum(['id','title','price','year']).default('id')});
const searchSchema = z.object({title: z.string().trim().min(1).max(200)});
module.exports = { bookSchema, patchSchema, listSchema, searchSchema, idParam };
