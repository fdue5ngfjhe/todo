-- بررسی سازگاری داده‌ها؛ قبل و بعد از «prisma migrate deploy» اجرا شود
-- قبل از ارتقا: تعداد و محتوای وظایف را یادداشت کنید
SELECT id, title, description, status FROM tasks ORDER BY id;

-- بعد از ارتقا: همان رکوردها باید با priority = medium دیده شوند
SELECT id, title, description, status, priority FROM tasks ORDER BY id;
