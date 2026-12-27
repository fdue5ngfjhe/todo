import request from 'supertest';
import { app } from '../src/app';
import { prisma } from '../src/db/prisma';

const createdIds: number[] = [];

afterAll(async () => {
  // فقط رکوردهایی که همین آزمون ساخته حذف می‌شوند
  await prisma.task.deleteMany({ where: { id: { in: createdIds } } });
  await prisma.$disconnect();
});

describe('Task Priority - آزمون یکپارچگی', () => {
  test('TC-P01: ثبت وظیفه بدون تعیین اولویت، Medium در دیتابیس ذخیره می‌شود', async () => {
    const res = await request(app).post('/api/tasks').send({ title: 'وظیفه آزمون اولویت' });
    expect(res.status).toBe(201);
    createdIds.push(res.body.id);

    const row = await prisma.task.findUnique({ where: { id: res.body.id } });
    expect(row?.priority).toBe('medium');
  });

  test('TC-P02: تغییر اولویت از Medium به High ذخیره و در فهرست وظایف برگردانده می‌شود', async () => {
    const created = await request(app).post('/api/tasks').send({ title: 'وظیفه برای ویرایش' });
    expect(created.status).toBe(201);
    createdIds.push(created.body.id);
    expect(created.body.priority).toBe('medium');

    const updated = await request(app).put(`/api/tasks/${created.body.id}`).send({ priority: 'high' });
    expect(updated.status).toBe(200);

    const row = await prisma.task.findUnique({ where: { id: created.body.id } });
    expect(row?.priority).toBe('high');

    const list = await request(app).get('/api/tasks');
    const item = list.body.find((t: { id: number }) => t.id === created.body.id);
    expect(item?.priority).toBe('high');
  });
});
