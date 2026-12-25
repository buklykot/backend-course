// Описываем главную сущность «Читательского дневника».
const { z } = require('zod');
const entrySchema = z.object({
  list_id: z.number().int().positive().max(2147483647),
  title: z.string().trim().min(1).max(200),
  author: z.string().trim().min(1).max(100),
  status: z.enum(['planned','reading','finished']).optional(),
  rating: z.number().int().min(1).max(5).nullable().optional(),
  notes: z.string().max(5000).optional()
}).strict();
const entryPatchSchema = entrySchema.partial().refine(d => Object.keys(d).length > 0, 'Укажите хотя бы одно поле');
module.exports = { entrySchema, entryPatchSchema };
