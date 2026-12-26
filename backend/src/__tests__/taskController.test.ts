import request from 'supertest';
import { app } from '../app';
import { taskService } from '../services/taskService';

// Mock کردن taskService
jest.mock('../services/taskService', () => ({
  taskService: {
    getAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    toggleStatus: jest.fn(),
  },
}));

const mockTaskService = taskService as unknown as Record<
  'getAll' | 'create' | 'update' | 'delete' | 'toggleStatus',
  jest.Mock
>;

describe('Task API Endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // TC-01: POST /api/tasks - ثبت وظیفه معتبر
  test('TC-01: POST /api/tasks - ثبت وظیفه معتبر', async () => {
    const mockTask = {
      id: 1,
      title: 'خرید کتاب',
      description: 'از فروشگاه',
      status: 'incomplete',
      priority: 'medium',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockTaskService.create.mockResolvedValue(mockTask);

    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'خرید کتاب', description: 'از فروشگاه' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('خرید کتاب');
  });

  // TC-07: PUT /api/tasks/:id - ویرایش وظیفه
  test('TC-07: PUT /api/tasks/:id - ویرایش وظیفه', async () => {
    const mockTask = {
      id: 1,
      title: 'خرید کتاب درسی',
      description: 'از فروشگاه',
      status: 'incomplete',
      priority: 'high',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockTaskService.update.mockResolvedValue(mockTask);

    const res = await request(app)
      .put('/api/tasks/1')
      .send({ title: 'خرید کتاب درسی', priority: 'high' });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('خرید کتاب درسی');
    expect(res.body.priority).toBe('high');
  });

  // TC-11: DELETE /api/tasks/:id - حذف وظیفه
  test('TC-11: DELETE /api/tasks/:id - حذف وظیفه', async () => {
    mockTaskService.delete.mockResolvedValue({ success: true });

    const res = await request(app).delete('/api/tasks/1');

    expect(res.status).toBe(204);
  });

  // TC-12: DELETE /api/tasks/999 - حذف تسک ناموجود (404)
  test('TC-12: DELETE /api/tasks/999 - حذف تسک ناموجود (404)', async () => {
    mockTaskService.delete.mockRejectedValue(new Error('NOT_FOUND'));

    const res = await request(app).delete('/api/tasks/999');

    expect(res.status).toBe(404);
    expect(res.body.message).toContain('یافت نشد');
  });

  // TC-14: GET /api/tasks - دریافت لیست وظایف
  test('TC-14: GET /api/tasks - دریافت لیست وظایف', async () => {
    const mockTasks = [
      {
        id: 1,
        title: 'تسک ۱',
        description: null,
        status: 'incomplete',
        priority: 'medium',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
    mockTaskService.getAll.mockResolvedValue(mockTasks);

    const res = await request(app).get('/api/tasks');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].priority).toBe('medium');
  });

  // POST /api/tasks با عنوان خالی - اعتبارسنجی سرور
  test('POST /api/tasks با عنوان خالی - اعتبارسنجی سرور', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: '', description: 'تست' });

    expect(res.status).toBe(400);
  });

  // PATCH /api/tasks/:id/toggle - تغییر وضعیت
  test('PATCH /api/tasks/:id/toggle - تغییر وضعیت', async () => {
    const mockTask = {
      id: 1,
      title: 'تسک',
      description: null,
      status: 'completed',
      priority: 'medium',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockTaskService.toggleStatus.mockResolvedValue(mockTask);

    const res = await request(app).patch('/api/tasks/1/toggle');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('completed');
  });

  // GET /health - سلامت سرور
  test('GET /health - سلامت سرور', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('ok', true);
  });

  // POST /api/tasks با اولویت نامعتبر
  test('POST /api/tasks با اولویت نامعتبر - 400', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'تسک تست', priority: 'urgent' });

    expect(res.status).toBe(400);
  });
});