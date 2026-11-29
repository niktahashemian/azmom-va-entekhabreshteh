import 'dotenv/config';
import path from 'node:path';
import { defineConfig } from 'prisma/config';

// فایل دیتابیس در ریشه‌ی پروژه ساخته می‌شود: tahsili.db
// همان مسیر در app/lib/db.ts استفاده می‌شود تا CLI و سایت یک فایل را ببینند.
const dbFile = path.join(process.cwd(), 'tahsili.db');

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    url: `file:${dbFile}`,
  },
});
