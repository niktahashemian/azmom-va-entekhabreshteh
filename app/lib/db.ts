import 'server-only';
import path from 'node:path';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

// دیتابیس یک فایل محلی در ریشه‌ی پروژه است: tahsili.db
// همان مسیر در prisma.config.ts استفاده می‌شود.
const dbFile = path.join(process.cwd(), 'tahsili.db');

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function create() {
  const adapter = new PrismaBetterSqlite3({ url: `file:${dbFile}` });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? create();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
