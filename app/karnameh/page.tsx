import { redirect } from 'next/navigation';
import { prisma } from '../lib/db';
import { currentUser } from '../lib/auth-server';
import { isAdminPhone } from '../lib/admin';
import { examInfo } from '../lib/exams';
import { type HLetter } from '../lib/holland';
import { HOLLAND_INTERPRETATIONS } from '../lib/holland-interpretations';
import { scoreMajors, FIELD_LABELS, type MajorResult } from '../lib/majors';
import { MBTI_INTERPRETATIONS, MBTI_LETTER_MEANINGS } from '../lib/mbti-interpretations';
import '../assets/css/auth.css';

export const dynamic = 'force-dynamic';

interface HollandData {
  code: string;
  fields: Record<string, number>;
  suggestedJobs: string[];
  mix?: Record<HLetter, number>;
}

function parseHolland(json: string): HollandData | null {
  try {
    const d = JSON.parse(json) as Partial<HollandData>;
    if (!d || typeof d.code !== 'string' || !d.fields) return null;
    return {
      code: d.code,
      fields: d.fields,
      suggestedJobs: Array.isArray(d.suggestedJobs) ? d.suggestedJobs : [],
      mix: d.mix,
    };
  } catch {
    return null;
  }
}

const fmt = (d: Date) => new Intl.DateTimeFormat('fa-IR', { dateStyle: 'short', timeStyle: 'short' }).format(d);

const th: React.CSSProperties = { padding: '.5rem', borderBottom: '2px solid #e2e8f0', textAlign: 'right', background: '#f8fafc' };
const td: React.CSSProperties = { padding: '.5rem', borderBottom: '1px solid #f1f5f9', textAlign: 'right' };

function MajorTable({ items }: { items: MajorResult[] }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1rem', fontSize: '.95rem' }}>
      <thead>
        <tr>
          <th style={th}>رشته‌ی دانشگاهی</th>
          <th style={th}>کد تیپ</th>
          <th style={th}>نمره‌ی تطابق</th>
          <th style={th}>درصد</th>
        </tr>
      </thead>
      <tbody>
        {items.map((m) => (
          <tr key={m.name}>
            <td style={td}>{m.name}</td>
            <td style={td}>{m.code}</td>
            <td style={td}>{m.score}</td>
            <td style={td}>{m.percent}٪</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function KarnamehPage() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/karnameh');

  const admin = isAdminPhone(user.phone);
  const where = admin ? {} : { userId: user.id };

  const results = await prisma.result.findMany({
    where, orderBy: { createdAt: 'desc' }, take: 500,
    include: { user: { select: { name: true, phone: true } } },
  });
  const mbti = await prisma.mbtiResult.findMany({
    where, orderBy: { createdAt: 'desc' }, take: 300,
    include: { user: { select: { name: true, phone: true } } },
  });
  const holland = await prisma.hollandResult.findMany({
    where, orderBy: { createdAt: 'desc' }, take: 300,
    include: { user: { select: { name: true, phone: true } } },
  });

  const withDiff = results.map((r) => {
    const previous = results.find((x) => x.examKey === r.examKey && x.createdAt < r.createdAt);
    const diff = previous ? r.percent - previous.percent : null;
    return { r, diff };
  });

  return (
    <div className="auth-page">
      <div className="auth-card wide">
        <h1 className="auth-title">کارنامه{admin ? ' دانش‌آموزان' : ''}</h1>

        <h2 className="auth-subtitle" style={{ fontWeight: 'bold' }}>آزمون‌های درسی</h2>
        {results.length === 0 && <p className="auth-subtitle">هنوز آزمونی ثبت نشده است.</p>}
        {withDiff.map(({ r, diff }) => {
          const info = examInfo(r.examKey);
          return (
            <section key={r.id} className="acc-section">
              {admin && <h2>{r.user.name} — {r.user.phone}</h2>}
              <h2>{info.book ? `${info.book} — ` : ''}{info.title}</h2>
              <p className="auth-subtitle">
                نتیجه: <b>{r.percent}٪</b> ({r.correct} از {r.total}) — {fmt(r.createdAt)}
              </p>
              {diff !== null && (
                <p className="auth-subtitle" style={{ color: diff >= 0 ? '#15803d' : '#b91c1c' }}>
                  نسبت به تلاش قبلی: {diff > 0 ? '+' : ''}{diff}٪
                </p>
              )}
            </section>
          );
        })}

        <h2 className="auth-subtitle" style={{ fontWeight: 'bold', marginTop: '2rem' }}>آزمون شخصیت‌شناسی MBTI</h2>
        {mbti.length === 0 && <p className="auth-subtitle">هنوز آزمون MBTI ثبت نشده است.</p>}
        {mbti.map((m) => {
          const it = MBTI_INTERPRETATIONS[m.type];
          return (
            <section key={m.id} className="acc-section">
              {admin && <h2>{m.user.name} — {m.user.phone}</h2>}
              <p className="auth-subtitle">
                تیپ شخصیتی: <b>{m.type}</b>{it ? ` — ${it.title}` : ''}
              </p>
              <p className="auth-subtitle" style={{ fontSize: '.9rem', color: '#64748b' }}>
                {m.type.split('').map((l) => MBTI_LETTER_MEANINGS[l]).filter(Boolean).join(' | ')}
              </p>
              {it && (
                <>
                  <p className="auth-subtitle">{it.summary}</p>
                  <p className="auth-subtitle"><b>نقاط قوت:</b> {it.strengths.join('، ')}</p>
                  <p className="auth-subtitle"><b>چالش‌ها:</b> {it.challenges.join('، ')}</p>
                  <p className="auth-subtitle"><b>سبک ارتباطی:</b> {it.communication}</p>
                  <p className="auth-subtitle"><b>محیط کار مناسب:</b> {it.work}</p>
                  <p className="auth-subtitle"><b>مشاغل مناسب:</b> {it.jobs.join('، ')}</p>
                  <p className="auth-subtitle"><b>توصیه‌ی رشد:</b> {it.growth}</p>
                </>
              )}
              <p className="auth-subtitle">{fmt(m.createdAt)}</p>
            </section>
          );
        })}

        <h2 className="auth-subtitle" style={{ fontWeight: 'bold', marginTop: '2rem' }}>آزمون رغبت‌سنج هالند</h2>
        {holland.length === 0 && <p className="auth-subtitle">هنوز آزمون هالند ثبت نشده است.</p>}
        {holland.map((h) => {
          const data = parseHolland(h.scores);
          if (!data) {
            return (
              <section key={h.id} className="acc-section">
                {admin && <h2>{h.user.name} — {h.user.phone}</h2>}
                <p className="auth-subtitle">نتیجه‌ی این آزمون قابل نمایش نیست.</p>
              </section>
            );
          }
          const letters = data.code.split('') as HLetter[];
          const fieldOrder = Object.entries(data.fields).sort((a, b) => b[1] - a[1]);
          const majorResults = data.mix ? scoreMajors(data.mix) : [];
          const jobs = data.suggestedJobs.length > 0
            ? data.suggestedJobs
            : letters.slice(0, 2).flatMap((L) => HOLLAND_INTERPRETATIONS[L]?.jobs ?? []);

          return (
            <section key={h.id} className="acc-section">
              {admin && <h2>{h.user.name} — {h.user.phone}</h2>}

              <h3 className="auth-subtitle" style={{ fontWeight: 'bold' }}>تفسیر تیپ‌های شما</h3>
              {letters.map((L) => {
                const it = HOLLAND_INTERPRETATIONS[L];
                if (!it) return null;
                return (
                  <div key={L} style={{ marginBottom: '1.25rem' }}>
                    <p className="auth-subtitle"><b>{it.title}</b></p>
                    <p className="auth-subtitle">{it.summary}</p>
                    <p className="auth-subtitle"><b>ویژگی‌های شخصیتی:</b> {it.traits.join('، ')}</p>
                    <p className="auth-subtitle"><b>صلاحیت‌های بالقوه:</b> {it.potential.join('، ')}</p>
                    <p className="auth-subtitle"><b>محیط‌های مناسب:</b> {it.environments.join('، ')}</p>
                  </div>
                );
              })}

              <h3 className="auth-subtitle" style={{ fontWeight: 'bold' }}>نتیجه‌ی هر رشته‌ی دانشگاهی</h3>
              {majorResults.length === 0 && (
                <p className="auth-subtitle">برای این آزمون، نتیجه‌ی رشته‌ها قابل محاسبه نیست.</p>
              )}
              {fieldOrder.map(([fieldKey, fieldScore]) => {
                const items = majorResults
                  .filter((m) => m.field === fieldKey)
                  .sort((a, b) => b.score - a.score);
                if (items.length === 0) return null;
                return (
                  <div key={fieldKey} style={{ marginBottom: '1.5rem' }}>
                    <p className="auth-subtitle" style={{ fontWeight: 'bold' }}>
                      {FIELD_LABELS[fieldKey] ?? fieldKey} — نمره‌ی کلی: {fieldScore}
                    </p>
                    <MajorTable items={items} />
                  </div>
                );
              })}

              <h3 className="auth-subtitle" style={{ fontWeight: 'bold' }}>شغل‌های مناسب</h3>
              <p className="auth-subtitle">{jobs.length > 0 ? jobs.join('، ') : 'نامشخص'}</p>

              <p className="auth-subtitle">{fmt(h.createdAt)}</p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
