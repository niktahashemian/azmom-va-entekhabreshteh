import { redirect } from 'next/navigation';
import { prisma } from '../lib/db';
import { currentUser } from '../lib/auth-server';
import { isAdminPhone } from '../lib/admin';
import { examInfo } from '../lib/exams';
import '../assets/css/auth.css';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/admin');
  if (!isAdminPhone(user.phone)) {
    return (
      <div className="auth-page">
        <div className="auth-card"><p className="auth-error">شما دسترسی مدیر ندارید.</p></div>
      </div>
    );
  }

  const pending = await prisma.purchase.findMany({
    where: { status: { in: ['RECEIPT', 'PAID'] } },
    orderBy: { receiptAt: 'desc' },
    select: {
      id: true,
      examKey: true,
      amount: true,
      receiptAt: true,
      user: { select: { name: true, phone: true } },
    },
  });

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <h1 className="auth-title">رسیدها</h1>
        <p className="auth-subtitle">بعد از بررسی حساب بانکی، تأیید یا رد کنید.</p>
        <p className="auth-subtitle"><a href="/admin/links">مشاهده‌ی لینک هر درس و آزمون ←</a></p>
        <p className="auth-subtitle"><a href="/admin/results">مشاهده‌ی نتایج آزمون‌ها ←</a></p>

        {pending.length === 0 && <p className="auth-subtitle">رسید جدیدی وجود ندارد.</p>}

        {pending.map((p) => {
          const info = examInfo(p.examKey);
          return (
            <section key={p.id} className="acc-section">
              <h2>{p.user.name} — {p.user.phone}</h2>
              <p className="auth-subtitle">{info.book}{info.book ? ' — ' : ''}{info.title}</p>
              <p className="auth-subtitle">مبلغ: {Math.round(p.amount / 10).toLocaleString('fa-IR')} تومان</p>
              <div className="acc-actions" style={{ flexWrap: 'wrap' }}>
                <a className="auth-btn secondary" href={`/api/admin/receipt/${p.id}`} target="_blank" rel="noreferrer" style={{ width: 'auto' }}>
                  مشاهده‌ی رسید
                </a>
                {p.status === 'RECEIPT' && (
                  <form method="post" action={`/api/admin/purchases/${p.id}/approve`}>
                    <button type="submit" className="auth-btn" style={{ width: 'auto' }}>تأیید و باز کردن آزمون</button>
                  </form>
                )}
                <form method="post" action={`/api/admin/purchases/${p.id}/reject`}>
                  <button type="submit" className="auth-btn danger" style={{ width: 'auto' }}>
                    {p.status === 'PAID' ? 'لغو دسترسی (رسید جعلی)' : 'رد رسید'}
                  </button>
                </form>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
