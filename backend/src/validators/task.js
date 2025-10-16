import { z } from "zod";
export const TaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  assignee: z.string().optional(),
  status: z.enum(["BELUM_DIMULAI", "SEDANG_DIKERJAKAN", "SELESAI"]),
  date_created: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  date_start: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .nullable(),
  date_due: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .nullable(),
});
