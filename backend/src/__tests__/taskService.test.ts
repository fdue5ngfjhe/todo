import { taskService } from '../services/taskService';
import { prisma } from '../db/prisma';

// Mock کردن PrismaClient
jest.mock('../db/prisma', () => ({
  prisma: {
    task: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  },
}));

// نوع‌دهی ساده به mockها (مستقل از نوع‌های تولیدشده‌ی Prisma)
const mockPrisma = prisma as unknown as {
  task: {
    findMany: jest.Mock;
    findUnique: jest.Mock;
    create: jest.Mock;
    update: jest.Mock;
    delete: jest.Mock;
  };
};

describe('Task Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // TC-06: مشاهده لیست وظایف
  test('TC-06: مشاهده لیست وظایف', async () => {
    const mockTasks = [
      {
        id: 1,
        title: 'تسک ۱',
        description: 'توضیح ۱',
        status: 'incomplete',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        title: 'تسک ۲',
        description: 'توضیح ۲',
        status: 'completed',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockPrisma.task.findMany.mockResolvedValue(mockTasks);

    const result = await taskService.getAll();
    expect(result).toHaveLength(2);
    expect(mockPrisma.task.findMany).toHaveBeenCalledTimes(1);
    expect(mockPrisma.task.findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' },
    });
  });

  // TC-09: تغییر وضعیت از incomplete به completed
  test('TC-09: تغییر وضعیت از incomplete به completed', async () => {
    const mockTask = {
      id: 1,
      title: 'تسک',
      description: null,
      status: 'incomplete',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedTask = { ...mockTask, status: 'completed' };

    mockPrisma.task.findUnique.mockResolvedValue(mockTask);
    mockPrisma.task.update.mockResolvedValue(updatedTask);

    const result = await taskService.toggleStatus(1);
    expect(result.status).toBe('completed');
    expect(mockPrisma.task.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { status: 'completed' },
    });
  });

  // TC-10: بازگشت وضعیت از completed به incomplete
  test('TC-10: بازگشت وضعیت از completed به incomplete', async () => {
    const mockTask = {
      id: 1,
      title: 'تسک',
      description: null,
      status: 'completed',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedTask = { ...mockTask, status: 'incomplete' };

    mockPrisma.task.findUnique.mockResolvedValue(mockTask);
    mockPrisma.task.update.mockResolvedValue(updatedTask);

    const result = await taskService.toggleStatus(1);
    expect(result.status).toBe('incomplete');
  });

  // TC-12: تلاش برای حذف وظیفه ناموجود (404)
  test('TC-12: تلاش برای حذف وظیفه ناموجود (404)', async () => {
    mockPrisma.task.findUnique.mockResolvedValue(null);

    await expect(taskService.delete(999)).rejects.toThrow('NOT_FOUND');
  });

  // TC-13: ماندگاری اطلاعات - تسک ساخته‌شده در دیتابیس ذخیره می‌شود
  test('TC-13: ماندگاری اطلاعات - تسک ساخته‌شده در دیتابیس ذخیره می‌شود', async () => {
    const newTask = {
      id: 10,
      title: 'تسک جدید',
      description: 'توضیح',
      status: 'incomplete',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockPrisma.task.create.mockResolvedValue(newTask);

    const result = await taskService.create({ title: 'تسک جدید', description: 'توضیح' });
    expect(result.title).toBe('تسک جدید');
    expect(mockPrisma.task.create).toHaveBeenCalledWith({
      data: { title: 'تسک جدید', description: 'توضیح' },
    });
  });

  // تست update با تسک ناموجود
  test('update با تسک ناموجود باید خطا بدهد', async () => {
    mockPrisma.task.findUnique.mockResolvedValue(null);

    await expect(taskService.update(999, { title: 'عنوان جدید' })).rejects.toThrow('NOT_FOUND');
  });

  // تست toggleStatus با تسک ناموجود
  test('toggleStatus با تسک ناموجود باید خطا بدهد', async () => {
    mockPrisma.task.findUnique.mockResolvedValue(null);

    await expect(taskService.toggleStatus(999)).rejects.toThrow('NOT_FOUND');
  });
});