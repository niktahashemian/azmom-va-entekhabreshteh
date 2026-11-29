import { redirect } from 'next/navigation';
import { prisma } from '../../lib/db';
import { currentUser } from '../../lib/auth-server';
import { isAdminPhone } from '../../lib/admin';
import { examInfo } from '../../lib/exams';
import '../../assets/css/auth.css';

export const dynamic = 'force-dynamic';

export default async function AdminResultsPage() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/admin/results');
  if (!isAdminPhone(user.phone)) {
    return (
      <div className="auth-page">
        <div className="auth-card"><p className="auth-error">شما دسترسی مدیر ندارید.</p></div>
      </div>
    );
  }

  const rows = await prisma.result.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
    include: { user: { select: { name: true, phone: true } } },
  });

  const fmt = (d: Date) => new Intl.DateTimeFormat('fa-IR', { dateStyle: 'short', timeStyle: 'short' }).format(d);

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <h1 className="auth-title">نتایج آزمون‌ها</h1>
        <p className="auth-subtitle">آخرین ۵۰۰ نتیجه، جدیدترین اول.</p>
        {rows.length === 0 && <p className="auth-subtitle">هنوز نتیجه‌ای ثبت نشده است.</p>}
        {rows.map((r) => {
          const info = examInfo(r.examKey);
          return (
            <section key={r.id} className="acc-section">
              <h2>{r.user.name} — {r.user.phone}</h2>
              <p className="auth-subtitle">{info.book ? `${info.book} — ` : ''}{info.title}</p>
              <p className="auth-subtitle">نتیجه: <b>{r.percent}٪</b> ({r.correct} از {r.total}) — {fmt(r.createdAt)}</p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
