import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';
import { verifyPassword } from '../../../lib/password';
import { createSession } from '../../../lib/session';
import { isValidPhone, normalizePhone, publicUser } from '../../../lib/auth-server';

async function handle(req: Request) {
  const b = await req.json().catch(() => ({}));
  const phone = normalizePhone(b.phone);
  if (!isValidPhone(phone)) return NextResponse.json({ ok: false, error: 'شماره موبایل معتبر نیست.' }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user) return NextResponse.json({ ok: false, error: 'حسابی با این شماره پیدا نشد. ابتدا ثبت‌نام کنید.' }, { status: 404 });
  if (!(await verifyPassword(String(b.password ?? ''), user.passHash))) {
    return NextResponse.json({ ok: false, error: 'رمز عبور اشتباه است.' }, { status: 401 });
  }
  await createSession(user.id);
  return NextResponse.json({ ok: true, user: publicUser(user) });
}

export async function POST(req: Request) {
  try {
    return await handle(req);
  } catch (err) {
    console.error('خطا در این مسیر:', err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: `خطای سرور: ${message}` }, { status: 500 });
  }
}
