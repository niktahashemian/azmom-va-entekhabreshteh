'use client';

import { useState, type CSSProperties } from 'react';
import { GraduationCap, Brain, Compass, ChevronLeft, CheckCircle2, Lock, Phone, MessageCircle } from 'lucide-react';

const GRADES = ['پایه دهم', 'پایه یازدهم', 'پایه دوازدهم'];

const FIELDS = [
  { name: 'ریاضی', icon: '🧮', hint: 'مهندسی، علوم پایه، کامپیوتر' },
  { name: 'تجربی', icon: '🧬', hint: 'پزشکی، زیست، داروسازی' },
  { name: 'انسانی', icon: '📚', hint: 'حقوق، روان‌شناسی، مدیریت' },
];

const MBTI_PAY = '/pay?exam=' + encodeURIComponent('service/mbti');
const HOLLAND_PAY = '/pay?exam=' + encodeURIComponent('service/holland');

const css = `
.rz-wrap{min-height:100vh;padding:2.5rem 1rem;direction:rtl;background:radial-gradient(1100px 480px at 50% -10%,#e0e7ff 0%,#f8fafc 65%)}
.rz-box{max-width:840px;margin:0 auto}
.rz-hero{background:linear-gradient(135deg,#4f46e5 0%,#7c3aed 60%,#a855f7 100%);color:#fff;border-radius:24px;padding:2rem 1.5rem;text-align:center;box-shadow:0 18px 40px rgba(79,70,229,.28);margin-bottom:1.5rem}
.rz-hero h1{margin:.6rem 0 .3rem;font-size:1.9rem;font-weight:800}
.rz-hero p{margin:0;opacity:.9}
.rz-hero-icon{width:64px;height:64px;margin:0 auto;border-radius:20px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center}
.rz-steps{display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem;flex-wrap:wrap}
.rz-step{padding:.4rem .95rem;border-radius:999px;font-size:.85rem;background:#e2e8f0;color:#475569;font-weight:600}
.rz-step.on{background:#4f46e5;color:#fff;box-shadow:0 6px 14px rgba(79,70,229,.3)}
.rz-card{background:#fff;border-radius:20px;padding:1.5rem;margin-bottom:1.25rem;box-shadow:0 6px 24px rgba(15,23,42,.06);border:1px solid #eef2f7}
.rz-card h2{margin:0 0 1rem;font-size:1.1rem;color:#1e1b4b}
.rz-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem}
.rz-choice{cursor:pointer;text-align:right;display:flex;align-items:center;gap:1rem;width:100%;background:#fff;border:1.5px solid #e2e8f0;border-radius:18px;padding:1.1rem 1.2rem;transition:all .2s ease;font-family:inherit}
.rz-choice:hover{border-color:#818cf8;transform:translateY(-3px);box-shadow:0 12px 26px rgba(99,102,241,.18)}
.rz-icon{width:52px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:24px;background:#eef2ff;color:#4f46e5;flex-shrink:0}
.rz-choice-title{font-weight:800;color:#1e1b4b;font-size:1.02rem}
.rz-choice-sub{color:#64748b;font-size:.88rem;margin-top:.2rem}
.rz-bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.75rem;margin-bottom:1.25rem}
.rz-pill{display:inline-flex;align-items:center;gap:.4rem;padding:.35rem .85rem;border-radius:999px;background:#eef2ff;color:#3730a3;font-weight:700;font-size:.9rem}
.rz-ghost{background:none;border:none;color:#4f46e5;cursor:pointer;font-size:.9rem;font-weight:700;font-family:inherit}
.rz-test{display:flex;gap:1rem;align-items:flex-start;border-radius:18px;padding:1.2rem;background:linear-gradient(180deg,#faf5ff,#fff);border:1px solid #ede9fe;margin-bottom:1rem}
.rz-test-icon{width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0}
.rz-test-body{flex:1}
.rz-test-title{font-weight:800;color:#1e1b4b;font-size:1.05rem;margin-bottom:.3rem}
.rz-test-text{color:#64748b;font-size:.9rem;line-height:1.8;margin:0 0 .8rem}
.rz-badge{display:inline-flex;align-items:center;gap:.35rem;padding:.25rem .7rem;border-radius:999px;font-size:.8rem;font-weight:700}
.rz-badge.ok{background:#dcfce7;color:#15803d}
.rz-badge.price{background:#fef3c7;color:#92400e}
.rz-btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.4rem;border-radius:14px;color:#fff;font-weight:800;text-decoration:none;transition:transform .15s,box-shadow .15s;font-family:inherit;border:none;cursor:pointer}
.rz-btn:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(0,0,0,.18)}
.rz-contact{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap}
.rz-contact a{text-decoration:none}
@media (max-width:520px){.rz-hero{padding:1.5rem 1rem}.rz-hero h1{font-size:1.5rem}.rz-test{flex-direction:column}}
`;

function Summary({ grade, field, onField, onGrade }: { grade: string; field: string; onField: () => void; onGrade: () => void }) {
  return (
    <div className="rz-bar">
      <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
        <span className="rz-pill">{grade}</span>
        <span className="rz-pill">رشته‌ی {field}</span>
      </div>
      <div style={{ display: 'flex', gap: '.75rem' }}>
        <button className="rz-ghost" onClick={onField}>تغییر رشته</button>
        <button className="rz-ghost" onClick={onGrade}>تغییر پایه</button>
      </div>
    </div>
  );
}

function TestCard({ title, text, done, examHref, payHref, icon, gradient }: { title: string; text: string; done: boolean; examHref: string; payHref: string; icon: React.ReactNode; gradient: string }) {
  return (
    <div className="rz-test">
      <div className="rz-test-icon" style={{ background: gradient }}>{icon}</div>
      <div className="rz-test-body">
        <div className="rz-test-title">{title}</div>
        <p className="rz-test-text">{text}</p>
        {done ? (
          <>
            <span className="rz-badge ok"><CheckCircle2 size={14} /> پرداخت شده</span>
            <div style={{ marginTop: '.8rem' }}>
              <a href={examHref} className="rz-btn" style={{ background: gradient }}>شروع آزمون <ChevronLeft size={16} /></a>
            </div>
          </>
        ) : (
          <>
            <span className="rz-badge price"><Lock size={14} /> ۲۰۰ هزار تومان</span>
            <div style={{ marginTop: '.8rem' }}>
              <a href={payHref} className="rz-btn" style={{ background: gradient }}>پرداخت و شروع <ChevronLeft size={16} /></a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function RisheClient({
  mbtiPaid, hollandPaid, latest, contact,
}: {
  paid?: boolean;
  mbtiPaid: boolean;
  hollandPaid: boolean;
  latest: { status: string; response: string } | null;
  contact: string;
}) {
  const [grade, setGrade] = useState<string | null>(null);
  const [field, setField] = useState<string | null>(null);
  const step = !grade ? 0 : !field ? 1 : 2;
  const steps = ['۱. پایه', '۲. رشته', '۳. آزمون‌ها'];

  return (
    <div className="rz-wrap">
      <style>{css}</style>
      <div className="rz-box">
        <div className="rz-hero">
          <div className="rz-hero-icon"><GraduationCap size={32} color="#fff" /></div>
          <h1>انتخاب رشته</h1>
          <p>مسیر درست تحصیلی‌ات را با مشاوره‌ی تخصصی پیدا کن</p>
        </div>

        <div className="rz-steps">
          {steps.map((s, i) => (
            <span key={s} className={'rz-step' + (i <= step ? ' on' : '')}>{s}</span>
          ))}
        </div>

        {latest && (
          <div className="rz-card" style={{ borderRight: '5px solid ' + (latest.status === 'DONE' ? '#16a34a' : '#f59e0b') }}>
            <h2>{latest.status === 'DONE' ? 'نتیجه‌ی درخواست' : 'وضعیت درخواست'}</h2>
            {latest.status === 'DONE' ? (
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: 2, margin: 0, color: '#334155' }}>{latest.response}</p>
            ) : (
              <p style={{ margin: 0, color: '#b45309' }}>درخواست شما ثبت شده و در انتظار پاسخ مشاور است.</p>
            )}
          </div>
        )}

        {!grade && (
          <div className="rz-card">
            <h2>پایه‌ی تحصیلی خود را انتخاب کنید</h2>
            <div className="rz-grid">
              {GRADES.map((g) => (
                <button key={g} className="rz-choice" onClick={() => setGrade(g)}>
                  <span className="rz-icon"><GraduationCap size={24} /></span>
                  <span style={{ flex: 1 }}>
                    <div className="rz-choice-title">{g}</div>
                    <div className="rz-choice-sub">آزمون‌های شخصیت و علاقه</div>
                  </span>
                  <ChevronLeft size={18} color="#94a3b8" />
                </button>
              ))}
            </div>
          </div>
        )}

        {grade && !field && (
          <div className="rz-card">
            <div className="rz-bar">
              <span className="rz-pill">{grade}</span>
              <button className="rz-ghost" onClick={() => setGrade(null)}>تغییر پایه</button>
            </div>
            <h2>رشته‌ی تحصیلی را انتخاب کنید</h2>
            <div className="rz-grid">
              {FIELDS.map((f) => (
                <button key={f.name} className="rz-choice" onClick={() => setField(f.name)}>
                  <span className="rz-icon" style={{ fontSize: 26 }}>{f.icon}</span>
                  <span style={{ flex: 1 }}>
                    <div className="rz-choice-title">{f.name}</div>
                    <div className="rz-choice-sub">{f.hint}</div>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {grade && field && (
          <div className="rz-card">
            <Summary grade={grade} field={field} onField={() => setField(null)} onGrade={() => { setGrade(null); setField(null); }} />
            <h2>آزمون‌های این مرحله</h2>
            <TestCard
              title="آزمون شخصیت‌شناسی MBTI"
              text="تیپ شخصیتی شما را مشخص می‌کند. نتیجه فقط در کارنامه ثبت می‌شود."
              done={mbtiPaid}
              examHref="/exam/service/mbti"
              payHref={MBTI_PAY}
              icon={<Brain size={26} />}
              gradient="linear-gradient(135deg,#7c3aed,#4c1d95)"
            />
            <TestCard
              title="آزمون رغبت‌سنج هالند"
              text="علاقه‌ها و گرایش‌های شغلی شما را در شش گروه می‌سنجد. نتیجه در کارنامه ثبت می‌شود."
              done={hollandPaid}
              examHref="/exam/service/holland"
              payHref={HOLLAND_PAY}
              icon={<Compass size={26} />}
              gradient="linear-gradient(135deg,#0d9488,#0f766e)"
            />
          </div>
        )}

        {contact && (
          <div className="rz-card" style={{ textAlign: 'center' }}>
            <h2 style={{ marginBottom: '.75rem' }}>سوال دارید؟ با مشاور در ارتباط باشید</h2>
            <div className="rz-contact">
              <a href={'tel:' + contact} className="rz-btn" style={{ background: '#4f46e5' }}><Phone size={16} /> تماس</a>
              <a href={'https://wa.me/98' + contact.replace(/^0/, '')} className="rz-btn" style={{ background: '#16a34a' }}><MessageCircle size={16} /> واتساپ</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
