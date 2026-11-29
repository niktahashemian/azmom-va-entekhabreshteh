import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';
import { destroySession } from '../../../lib/session';
import { FIELDS, GRADES, currentUser, publicUser } from '../../../lib/auth-server';

export async function PATCH(req: Request) {
  const u = await currentUser();
  if (!u) return NextResponse.json({ ok: false, error: 'ابتدا وارد شوید.' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const data: { name?: string; grade?: string; field?: string } = {};
  if (b.name !== undefined) {
    const name = String(b.name).trim();
    if (name.length < 2) return NextResponse.json({ ok: false, error: 'نام و نام خانوادگی را وارد کنید.' }, { status: 400 });
    data.name = name;
  }
  if (b.grade !== undefined) { if (!GRADES.includes(b.grade)) return NextResponse.json({ ok: false, error: 'پایه معتبر نیست.' }, { status: 400 }); data.grade = b.grade; }
  if (b.field !== undefined) { if (!FIELDS.includes(b.field)) return NextResponse.json({ ok: false, error: 'رشته معتبر نیست.' }, { status: 400 }); data.field = b.field; }
  const updated = await prisma.user.update({ where: { id: u.id }, data });
  return NextResponse.json({ ok: true, user: publicUser(updated) });
}

export async function DELETE() {
  const u = await currentUser();
  if (!u) return NextResponse.json({ ok: false, error: 'ابتدا وارد شوید.' }, { status: 401 });
  await prisma.user.delete({ where: { id: u.id } });
  await destroySession();
  return NextResponse.json({ ok: true });
}
