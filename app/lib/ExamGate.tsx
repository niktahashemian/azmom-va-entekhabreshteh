import 'server-only';
import { redirect } from 'next/navigation';
import { getSessionUserId } from './session';
import { prisma } from './db';
import { examPath } from './exams';
import { isAdminPhone } from './admin';
import { isFreeExam } from './free';

/**
 * قفل سمت سرور برای هر آزمون. در layout همان آزمون صدا زده می‌شود:
 * بدون ورود به حساب → /login ، بدون پرداخت همین آزمون → /pay
 */
export async function requireExamAccess(examKey: string) {
  const loginUrl = `/login?next=${encodeURIComponent(examPath(examKey))}`;
  const userId = await getSessionUserId();
  if (!userId) redirect(loginUrl);

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { phone: true } });
  if (!user) redirect(loginUrl);

  // مدیران بدون پرداخت به همه‌ی آزمون‌ها دسترسی دارند
  if (isAdminPhone(user.phone)) return;
  if (isFreeExam(examKey)) return;

  const paid = await prisma.purchase.findFirst({
    where: { userId, examKey, status: 'PAID' },
    select: { id: true },
  });
  if (!paid) redirect(`/pay?exam=${encodeURIComponent(examKey)}`);
}
