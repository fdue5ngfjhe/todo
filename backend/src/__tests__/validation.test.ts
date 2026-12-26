import { createTaskSchema, updateTaskSchema } from '../validators/taskSchema';

describe('Task Validation (Zod Schema)', () => {
  // TC-01: ثبت وظیفه با داده‌های معتبر
  test('TC-01: ثبت وظیفه با داده‌های معتبر', () => {
    const validData = { title: 'خرید کتاب', description: 'از فروشگاه', priority: 'high' };
    const result = createTaskSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.title).toBe('خرید کتاب');
      expect(result.data.description).toBe('از فروشگاه');
      expect(result.data.priority).toBe('high');
    }
  });

  // TC-02: ثبت وظیفه با عنوان خالی (Negative)
  test('TC-02: ثبت وظیفه با عنوان خالی (Negative)', () => {
    const invalidData = { title: '', description: 'تست' };
    const result = createTaskSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // TC-03: عنوان ۲ کاراکتری - مرز پایین نامعتبر (BVA)
  test('TC-03: عنوان ۲ کاراکتری - مرز پایین نامعتبر (BVA)', () => {
    const invalidData = { title: 'اب' };
    const result = createTaskSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].message).toContain('۳');
    }
  });

  // TC-04: عنوان ۳ کاراکتری - مرز پایین معتبر (BVA)
  test('TC-04: عنوان ۳ کاراکتری - مرز پایین معتبر (BVA)', () => {
    const validData = { title: 'کتاب' };
    const result = createTaskSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // TC-05: عنوان ۱۰۱ کاراکتری - مرز بالا نامعتبر (BVA)
  test('TC-05: عنوان ۱۰۱ کاراکتری - مرز بالا نامعتبر (BVA)', () => {
    const longTitle = 'ا'.repeat(101);
    const invalidData = { title: longTitle };
    const result = createTaskSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].message).toContain('۱۰۰');
    }
  });

  // TC-08: ویرایش با عنوان خالی (Negative)
  test('TC-08: ویرایش با عنوان خالی (Negative)', () => {
    const invalidData = { title: '   ' };
    const result = updateTaskSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // عنوان ۱۰۰ کاراکتری - مرز بالا معتبر (BVA)
  test('عنوان ۱۰۰ کاراکتری - مرز بالا معتبر (BVA)', () => {
    const validTitle = 'ا'.repeat(100);
    const result = createTaskSchema.safeParse({ title: validTitle });
    expect(result.success).toBe(true);
  });

  // تست updateTaskSchema با داده معتبر
  test('updateTaskSchema با داده معتبر', () => {
    const validData = { title: 'عنوان جدید', description: 'توضیح جدید', priority: 'low' };
    const result = updateTaskSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // تست updateTaskSchema با status معتبر
  test('updateTaskSchema با status معتبر', () => {
    const validData = { status: 'completed' };
    const result = updateTaskSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  // تست updateTaskSchema با status نامعتبر
  test('updateTaskSchema با status نامعتبر', () => {
    const invalidData = { status: 'done' };
    const result = updateTaskSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  // تست priority معتبر در createTaskSchema
  test('createTaskSchema با priority معتبر (medium)', () => {
    const validData = { title: 'تست اولویت', priority: 'medium' };
    const result = createTaskSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.priority).toBe('medium');
    }
  });

  // تست priority نامعتبر در createTaskSchema
  test('createTaskSchema با priority نامعتبر', () => {
    const invalidData = { title: 'تست اولویت', priority: 'urgent' };
    const result = createTaskSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});