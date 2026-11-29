import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';
import { hashPassword, verifyPassword } from '../../../lib/password';
import { currentUser } from '../../../lib/auth-server';

export async function POST(req: Request) {
  const u = await currentUser();
  if (!u) return NextResponse.json({ ok: false, error: 'ابتدا وارد شوید.' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  if (!(await verifyPassword(String(b.oldPassword ?? ''), u.passHash))) {
    return NextResponse.json({ ok: false, error: 'رمز عبور فعلی اشتباه است.' }, { status: 400 });
  }
  const next = String(b.newPassword ?? '');
  if (next.length < 6) return NextResponse.json({ ok: false, error: 'رمز جدید باید حداقل ۶ کاراکتر باشد.' }, { status: 400 });
  await prisma.user.update({ where: { id: u.id }, data: { passHash: await hashPassword(next) } });
  return NextResponse.json({ ok: true });
}
