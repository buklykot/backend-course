// Описываем данные студента.
const { z } = require('zod');
const studentSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(150).transform(s => s.toLowerCase()),
  group_name: z.string().trim().min(1).max(40)
}).strict();
const studentPatchSchema = studentSchema.partial().refine(d => Object.keys(d).length > 0, 'Укажите хотя бы одно поле');
module.exports = { studentSchema, studentPatchSchema };
