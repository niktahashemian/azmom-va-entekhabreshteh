import { NextResponse } from 'next/server';
import { prisma } from '../../lib/db';
import { currentUser } from '../../lib/auth-server';
import { examInfo, isValidExamKey } from '../../lib/exams';
import { isAdminPhone } from '../../lib/admin';
import { isFreeExam } from '../../lib/free';
import { notifyAdmins } from '../../lib/sms';

// ثبت نتیجه‌ی یک آزمون برای کاربری که آزمون را دیده است
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'وارد حساب شوید.' }, { status: 401 });

  const body = (await req.json().catch(() => null)) as { examKey?: unknown; correct?: unknown; total?: unknown } | null;
  const examKey = body?.examKey;
  const correct = Number(body?.correct);
  const total = Number(body?.total);

  if (!isValidExamKey(examKey)) return NextResponse.json({ ok: false, error: 'آزمون معتبر نیست.' }, { status: 400 });
  if (!Number.isInteger(correct) || !Number.isInteger(total) || total <= 0 || correct < 0 || correct > total) {
    return NextResponse.json({ ok: false, error: 'نتیجه معتبر نیست.' }, { status: 400 });
  }

  // فقط کسی که این آزمون را خریده یا مدیر است می‌تواند نتیجه ثبت کند
  if (!isAdminPhone(user.phone) && !isFreeExam(examKey)) {
    const paid = await prisma.purchase.findFirst({ where: { userId: user.id, examKey, status: 'PAID' }, select: { id: true } });
    if (!paid) return NextResponse.json({ ok: false, error: 'این آزمون برای شما فعال نیست.' }, { status: 403 });
  }

  const percent = Math.round((correct / total) * 100);
  await prisma.result.create({
    data: { userId: user.id, examKey, correct, total, percent },
  });

  // مدیر از نتیجه‌ی هر آزمون (غیر از آزمون‌های خود مدیر) پیامک می‌گیرد
  if (!isAdminPhone(user.phone)) {
    const info = examInfo(examKey);
    await notifyAdmins(`نتیجه‌ی آزمون | ${user.name} | ${user.phone} | ${info.book} ${info.title} | ${percent}٪ (${correct} از ${total})`);
  }
  return NextResponse.json({ ok: true, percent });
}
