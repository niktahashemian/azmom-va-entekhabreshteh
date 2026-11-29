import { prisma } from '../../../../lib/db';
import { currentUser } from '../../../../lib/auth-server';
import { isAdminPhone } from '../../../../lib/admin';

// نمایش رسید برای مدیر
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user || !isAdminPhone(user.phone)) return new Response('دسترسی ندارید', { status: 403 });
  const { id } = await params;
  const row = await prisma.purchase.findUnique({ where: { id }, select: { receipt: true, receiptMime: true } });
  if (!row?.receipt) return new Response('رسید پیدا نشد', { status: 404 });
  return new Response(new Uint8Array(row.receipt), {
    headers: { 'Content-Type': row.receiptMime ?? 'application/octet-stream', 'Cache-Control': 'private, no-store' },
  });
}
