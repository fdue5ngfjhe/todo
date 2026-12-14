# برای شروع کار
cd backend
cp .env.example .env      # DATABASE_URL را داخل .env بنویسید
npm install               # خودکار prisma generate هم اجرا می‌شود
npx prisma migrate dev    # اعمال migrationها روی دیتابیس
npm run dev               # سرور روی http://127.0.0.1:3001


- **برای اجرای تست:**
برای اجرای تست 
cd backend
npm install
npm test
