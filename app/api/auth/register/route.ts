import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';
import { hashPassword } from '../../../lib/password';
import { createSession } from '../../../lib/session';
import { FIELDS, GRADES, isValidPhone, normalizePhone, publicUser } from '../../../lib/auth-server';

async function handle(req: Request) {
  const b = await req.json().catch(() => ({}));
  const phone = normalizePhone(b.phone);
  const name = String(b.name ?? '').trim();
  const password = String(b.password ?? '');
  if (name.length < 2) return NextResponse.json({ ok: false, error: 'نام و نام خانوادگی را وارد کنید.' }, { status: 400 });
  if (!isValidPhone(phone)) return NextResponse.json({ ok: false, error: 'شماره موبایل معتبر نیست (مثال: 09123456789).' }, { status: 400 });
  if (password.length < 6) return NextResponse.json({ ok: false, error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' }, { status: 400 });
  if (!GRADES.includes(b.grade) || !FIELDS.includes(b.field)) return NextResponse.json({ ok: false, error: 'پایه یا رشته معتبر نیست.' }, { status: 400 });

  if (await prisma.user.findUnique({ where: { phone } })) {
    return NextResponse.json({ ok: false, error: 'با این شماره قبلاً ثبت‌نام شده است. وارد شوید.' }, { status: 409 });
  }
  const user = await prisma.user.create({
    data: { name, phone, grade: b.grade, field: b.field, passHash: await hashPassword(password) },
  });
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
