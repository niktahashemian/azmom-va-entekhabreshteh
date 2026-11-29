import { redirect } from 'next/navigation';
import { currentUser } from '../../lib/auth-server';
import { isAdminPhone } from '../../lib/admin';
import { EXAMS } from '../../lib/exam-keys';
import { examInfo, examPath } from '../../lib/exams';
import '../../assets/css/auth.css';

export const dynamic = 'force-dynamic';

// گروه‌بندی بر اساس: پایه / رشته / مسیر / نیم‌سال
function groupName(key: string): string {
  const [grade, field, track, half] = key.split('/');
  const gradeFa = grade === 'davazdahom' ? 'دوازدهم' : grade === 'yazdahom' ? 'یازدهم' : grade;
  const fieldFa = field === 'tajrobi' ? 'تجربی' : field === 'riyazi' ? 'ریاضی' : field;
  const halfFa = half === 'first-half' ? 'نیم‌سال اول' : half === 'second-half' ? 'نیم‌سال دوم' : half;
  return `${gradeFa} ${fieldFa} — ${decodeURIComponent(track)} — ${halfFa}`;
}

export default async function LinksPage() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/admin/links');
  if (!isAdminPhone(user.phone)) {
    return (
      <div className="auth-page">
        <div className="auth-card"><p className="auth-error">شما دسترسی مدیر ندارید.</p></div>
      </div>
    );
  }

  const site = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
  const groups = new Map<string, string[]>();
  for (const key of Object.keys(EXAMS)) {
    const g = groupName(key);
    groups.set(g, [...(groups.get(g) ?? []), key]);
  }

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <h1 className="auth-title">لینک هر درس و آزمون</h1>
        <p className="auth-subtitle">هر لینک را کپی کنید و برای دانش‌آموز بفرستید. با باز کردن لینک، اگر پرداخت نکرده باشد به صفحه‌ی خرید می‌رود.</p>

        {[...groups.entries()].map(([group, keys]) => (
          <details key={group} className="acc-section">
            <summary><b>{group}</b> ({keys.length})</summary>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0' }}>
              {keys.map((key) => {
                const info = examInfo(key);
                const url = `${site}${examPath(key)}`;
                return (
                  <li key={key} style={{ marginBottom: '0.75rem' }}>
                    <div>{info.book ? `${info.book} — ` : ''}{info.title}</div>
                    <input className="auth-input ltr" readOnly value={url} onFocus={(e) => e.currentTarget.select()} style={{ fontSize: '0.8rem' }} />
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
