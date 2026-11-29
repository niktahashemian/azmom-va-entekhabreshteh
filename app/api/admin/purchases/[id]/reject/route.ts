import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { currentUser } from '../../../../../lib/auth-server';
import { isAdminPhone } from '../../../../../lib/admin';

// رد رسید توسط مدیر: کاربر می‌تواند دوباره رسید بفرستد
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user || !isAdminPhone(user.phone)) return NextResponse.json({ ok: false, error: 'دسترسی ندارید.' }, { status: 403 });
  const { id } = await params;
  await prisma.purchase.updateMany({
    where: { id, status: { in: ['RECEIPT', 'PAID'] } },
    data: { status: 'REJECTED' },
  });
  return NextResponse.redirect(new URL('/admin', req.url), 303);
}
