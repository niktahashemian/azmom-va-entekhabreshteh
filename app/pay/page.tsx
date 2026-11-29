import { redirect } from 'next/navigation';
import '../assets/css/auth.css';
import { prisma } from '../lib/db';
import { currentUser } from '../lib/auth-server';
import { isAdminPhone } from '../lib/admin';
import { isFreeExam } from '../lib/free';
import { EXAM_PRICE_TOMAN, examInfo, examPath, isValidExamKey } from '../lib/exams';
import ReceiptForm from './ReceiptForm';

export default async function PayPage({ searchParams }: { searchParams: Promise<{ exam?: string }> }) {
  const { exam } = await searchParams;
  if (!isValidExamKey(exam)) redirect('/');

  const user = await currentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/pay?exam=${exam}`)}`);

  if (isAdminPhone(user.phone)) redirect(examPath(exam));
  if (isFreeExam(exam)) redirect(examPath(exam));

  const paid = await prisma.purchase.findFirst({ where: { userId: user.id, examKey: exam, status: 'PAID' }, select: { id: true } });
  if (paid) redirect(examPath(exam));

  const last = await prisma.purchase.findFirst({
    where: { userId: user.id, examKey: exam, status: { in: ['PENDING', 'RECEIPT', 'REJECTED'] } },
    orderBy: { createdAt: 'desc' },
    select: { status: true },
  });

  const info = examInfo(exam);
  const price = new Intl.NumberFormat('fa-IR').format(EXAM_PRICE_TOMAN);
  const cardNumber = process.env.CARD_NUMBER ?? '';
  const cardOwner = process.env.CARD_OWNER ?? '';

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <h1 className="auth-title">خرید آزمون</h1>
        <p className="auth-subtitle">{info.book}{info.book ? ' — ' : ''}{info.title}</p>
        <p className="auth-subtitle">مبلغ: <b>{price} تومان</b></p>

        <div className="acc-section">
          <h2>مرحله‌ی ۱: واریز مبلغ</h2>
          {cardNumber ? (
            <p className="auth-subtitle">
              مبلغ را به شماره کارت زیر واریز کنید و رسید آن را در مرحله‌ی ۲ بارگذاری کنید:
              <br />
              <b className="ltr" style={{ fontSize: '1.2rem', letterSpacing: '0.05em' }}>{cardNumber}</b>
              {cardOwner && <><br />به نام: {cardOwner}</>}
            </p>
          ) : (
            <p className="auth-error">شماره کارت هنوز تنظیم نشده است (CARD_NUMBER در فایل .env).</p>
          )}
        </div>

        <div className="acc-section">
          <h2>مرحله‌ی ۲: ارسال رسید</h2>
          {last?.status === 'RECEIPT' && (
            <div className="auth-success" role="status">رسید شما دریافت شد. بعد از تأیید، آزمون برایتان باز می‌شود.</div>
          )}
          {last?.status === 'REJECTED' && (
            <div className="auth-error" role="alert">رسید قبلی تأیید نشد. لطفاً رسید درست را دوباره بفرستید.</div>
          )}
          <ReceiptForm examKey={exam} />
        </div>
      </div>
    </div>
  );
}
