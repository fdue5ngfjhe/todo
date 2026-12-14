-- AlterTable: ستون updated_at در schema.prisma تعریف شده بود ولی در migration اولیه نبود
ALTER TABLE "tasks" ADD COLUMN "updated_at" TIMESTAMP(3);
