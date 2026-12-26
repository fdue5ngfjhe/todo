import { z } from "zod";

const priorityEnum = z.enum(["low", "medium", "high"]);

export const createTaskSchema = z.object({
    title: z
        .string({ required_error: "عنوان الزامی است" })
        .trim()
        .min(3, "عنوان باید حداقل ۳ کاراکتر باشد")
        .max(100, "عنوان نباید بیشتر از ۱۰۰ کاراکتر باشد"),
    description: z
        .string()
        .trim()
        .max(500, "توضیحات نباید بیشتر از 500 کاراکتر باشد")
        .optional()
        .or(z.literal("")),
    priority: priorityEnum.optional(),
});

export const updateTaskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "عنوان باید حداقل ۳ کاراکتر باشد")
        .max(100, "عنوان نباید بیشتر از ۱۰۰ کاراکتر باشد")
        .optional(),
    description: z
        .string()
        .trim()
        .max(500, "توضیحات نباید بیشتر از 500 کاراکتر باشد")
        .optional()
        .nullable(),
    status: z
        .enum(["incomplete", "in_progress", "completed"])
        .optional(),
    priority: priorityEnum.optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;