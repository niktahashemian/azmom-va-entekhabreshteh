import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { currentUser } from '../../../../../lib/auth-server';
import { isAdminPhone } from '../../../../../lib/admin';

// تأیید رسید توسط مدیر: آزمون برای کاربر باز می‌شود
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user || !isAdminPhone(user.phone)) return NextResponse.json({ ok: false, error: 'دسترسی ندارید.' }, { status: 403 });
  const { id } = await params;
  await prisma.purchase.updateMany({
    where: { id, status: 'RECEIPT' },
    data: { status: 'PAID', paidAt: new Date() },
  });
  return NextResponse.redirect(new URL('/admin', req.url), 303);
}
