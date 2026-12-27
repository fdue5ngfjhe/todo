// آزمون‌های یکپارچگی روی پایگاه داده واقعی اجرا می‌شوند؛ فقط از دیتابیس آزمایشی استفاده کنید
if (!process.env.TEST_DATABASE_URL) {
  throw new Error('TEST_DATABASE_URL تنظیم نشده است (راهنما: docs/phase-03/test-report.md)');
}
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
