# گزارش آزمون و اعتبارسنجی — فاز سوم (CR: Task Priority)

## الف) آزمون قابلیت جدید (خودکار، روی پایگاه داده)
کد: `backend/integration/taskPriority.int.test.ts`

| شناسه | شرح | نتیجه مورد انتظار | نتیجه |
|---|---|---|---|
| TC-P01 | ثبت وظیفه بدون تغییر اولویت | `medium` در دیتابیس ذخیره شود | Passed |
| TC-P02 | تغییر اولویت از `medium` به `high` | در دیتابیس ذخیره و در `GET /api/tasks` دیده شود | Passed |

### نحوه اجرا
فقط روی دیتابیس آزمایشی (مثلاً یک branch جدا در Neon) اجرا شود.

```powershell
cd backend
npm install
$env:DATABASE_URL="<test-db-url>"
npx prisma migrate deploy
$env:TEST_DATABASE_URL=$env:DATABASE_URL
npm run test:integration
Remove-Item Env:DATABASE_URL, Env:TEST_DATABASE_URL
```

## ب) آزمون رگرسیون
`npm test` — ۳ مجموعه، ۳۰ آزمون، همه Passed (موارد فاز دوم به‌روزشده برای فیلد `priority` به‌همراه موارد جدید).
ساخت فرانت‌اند (`npm run build`) بدون خطا.

> اگر دیتابیسی قبلاً با `db push` به‌روز شده و ستون `priority` را دارد، به‌جای اجرای migration آن را ثبت کنید:
> `npx prisma migrate resolve --applied 20261227000000_add_task_priority`

## ج) سازگاری با داده‌های نسخه قبلی
ساختار `v1.0.0` ساخته شد، یک وظیفه ثبت شد و سپس migration جدید اعمال شد:
رکورد حفظ شد و `priority = medium` گرفت. پرس‌وجوها: `upgrade-check.sql`.

## د) خطاهای شناسایی و رفع‌شده
| خطا | شرح | اصلاح | آزمون مجدد |
|---|---|---|---|
| BUG-04 | فیلد `priority` در schema بود ولی migration نداشت (از `db push` استفاده شده بود)؛ ارتقا با `migrate deploy` ستون را نمی‌ساخت | افزودن migration | TC-P01 و TC-P02: قبل از اصلاح Failed، بعد Passed |
| BUG-05 | منوی اولویت در حالت تیره سفید بود | استفاده از متغیرهای رنگ تم | بررسی تصویری |
| BUG-06 | نوار آمار تکراری با مقدار صفر (از v1.0.0) | حذف نوار داخل `TaskForm` | بررسی تصویری |

شماره Issue هر خطا: BUG-04: #4 ، BUG-05: #5 ، BUG-06: #6

## محیط اجرای نتایج بالا
PostgreSQL 16 محلی؛ migrationها با `psql` اعمال شدند. چون دانلود موتور بومی Prisma در محیط اجرا ممکن نبود،
آزمون‌های یکپارچگی و بررسی رابط کاربری با Prisma 6.19 در حالت `engineType = "client"` و آداپتور `pg` (در یک کپی موقت) اجرا شدند.
**پیش از انتشار، دستورهای بالا با تنظیمات اصلی پروژه دوباره اجرا و خروجی در Pull Request ثبت شود.**

## تصاویر
![حالت روشن](ui-priority-light.png)
![حالت تیره](ui-priority-dark.png)
