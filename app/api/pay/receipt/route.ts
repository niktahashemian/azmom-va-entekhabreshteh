import { NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { prisma } from '../../../lib/db';
import { currentUser } from '../../../lib/auth-server';
import { EXAM_PRICE_RIAL, examInfo, isValidExamKey } from '../../../lib/exams';
import { notifyAdmins } from '../../../lib/sms';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

// کاربر رسید واریز را برای یک آزمون می‌فرستد
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'ابتدا وارد حساب شوید.' }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const examKey = form?.get('examKey');
  const file = form?.get('receipt');

  if (!isValidExamKey(examKey)) return NextResponse.json({ ok: false, error: 'آزمون معتبر نیست.' }, { status: 400 });
  if (!(file instanceof File)) return NextResponse.json({ ok: false, error: 'فایل رسید انتخاب نشده است.' }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ ok: false, error: 'فقط عکس (JPG، PNG، WEBP) یا PDF قابل قبول است.' }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ ok: false, error: 'حجم فایل نباید بیشتر از ۵ مگابایت باشد.' }, { status: 400 });

  const paid = await prisma.purchase.findFirst({ where: { userId: user.id, examKey, status: 'PAID' }, select: { id: true } });
  if (paid) return NextResponse.json({ ok: true });

  const bytes = Buffer.from(await file.arrayBuffer());
  const existing = await prisma.purchase.findFirst({
    where: { userId: user.id, examKey, status: { in: ['PENDING', 'REJECTED', 'RECEIPT'] } },
    orderBy: { createdAt: 'desc' },
    select: { id: true },
  });

  if (existing) {
    await prisma.purchase.update({
      where: { id: existing.id },
      data: { status: 'PAID', paidAt: new Date(), receipt: bytes, receiptMime: file.type, receiptAt: new Date() },
    });
  } else {
    await prisma.purchase.create({
      data: {
        userId: user.id,
        examKey,
        amount: EXAM_PRICE_RIAL,
        authority: randomUUID(),
        status: 'PAID',
        paidAt: new Date(),
        receipt: bytes,
        receiptMime: file.type,
        receiptAt: new Date(),
      },
    });
  }

  const info = examInfo(examKey);
  const site = process.env.SITE_URL ?? '';
  await notifyAdmins(`رسید جدید: ${info.book} ${info.title} | ${user.name} | ${user.phone} | دسترسی خودکار داده شد | بررسی: ${site}/admin`);

  return NextResponse.json({ ok: true });
}
