'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { HOLLAND_LETTERS, HOLLAND_TYPES, ACTIVITIES, EXPERIENCES, JOBS, ABILITIES, SKILLS, type HLetter } from '../../../lib/holland';

type Section = 'activities' | 'experiences' | 'jobs';

const DATA: Record<Section, Record<HLetter, string[]>> = { activities: ACTIVITIES, experiences: EXPERIENCES, jobs: JOBS };
const TITLES: Record<Section, string> = {
  activities: 'بخش ۱: فعالیت‌ها',
  experiences: 'بخش ۲: تجربه‌ها',
  jobs: 'بخش ۳: مشاغل',
};
const HINTS: Record<Section, string> = {
  activities: 'فعالیت‌هایی را که دوست دارید انجام دهید علامت بزنید.',
  experiences: 'کارهایی را که می‌توانید انجام دهید یا تجربه کرده‌اید علامت بزنید.',
  jobs: 'شغل‌هایی را که به آن‌ها علاقه دارید علامت بزنید.',
};

export default function HollandFullExamPage() {
  const router = useRouter();
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [abilities, setAbilities] = useState<Partial<Record<HLetter, number>>>({});
  const [skills, setSkills] = useState<Partial<Record<HLetter, number>>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const flatten = (section: Section): boolean[] => {
    const out: boolean[] = [];
    for (const L of HOLLAND_LETTERS) {
      DATA[section][L].forEach((_, i) => out.push(!!checks[`${section}-${L}-${i}`]));
    }
    return out;
  };

  const submit = async () => {
    setError('');
    const missing = HOLLAND_LETTERS.some((L) => !abilities[L] || !skills[L]);
    if (missing) {
      setError('لطفاً نمره‌ی همه‌ی توانایی‌ها و مهارت‌ها (۱ تا ۷) را انتخاب کنید.');
      return;
    }
    setLoading(true);
    const payload = {
      activities: flatten('activities'),
      experiences: flatten('experiences'),
      jobs: flatten('jobs'),
      abilities,
      skills,
    };
    const res = await fetch('/api/holland', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setError(data.error ?? 'ثبت نشد.');
      setLoading(false);
      return;
    }
    router.push('/karnameh');
  };

  const selectStyle = { padding: '.4rem .6rem', borderRadius: 10, border: '1px solid #dee2e6', fontFamily: 'inherit' };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem 1rem', background: '#f8fafc', direction: 'rtl' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem' }}>
          <a href="/rishe" style={{ color: '#4f46e5', textDecoration: 'none', fontWeight: 700 }}>→ بازگشت به انتخاب رشته</a>
        </div>
        <h1 style={{ textAlign: 'center', color: '#1e1b4b' }}>آزمون رغبت‌سنج هالند</h1>
        {error && <div role="alert" style={{ background: '#fef2f2', color: '#b91c1c', padding: '.8rem', borderRadius: 10, margin: '1rem 0' }}>{error}</div>}

        {(['activities', 'experiences', 'jobs'] as Section[]).map((section) => (
          <div key={section} style={{ background: '#fff', borderRadius: 16, padding: '1.25rem', marginBottom: '1.25rem', boxShadow: '0 2px 10px rgba(15,23,42,0.06)' }}>
            <h2 style={{ margin: '0 0 .3rem', fontSize: '1.2rem', color: '#1e1b4b' }}>{TITLES[section]}</h2>
            <p style={{ margin: '0 0 1rem', color: '#64748b' }}>{HINTS[section]}</p>
            {HOLLAND_LETTERS.map((L) => (
              <div key={L} style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 800, color: '#4c1d95', marginBottom: '.4rem' }}>{HOLLAND_TYPES[L].name}</div>
                {DATA[section][L].map((text, i) => {
                  const key = `${section}-${L}-${i}`;
                  return (
                    <label key={key} style={{ display: 'flex', gap: '.6rem', alignItems: 'center', padding: '.45rem .5rem', borderRadius: 10, cursor: 'pointer', background: checks[key] ? '#eef2ff' : 'transparent' }}>
                      <input type="checkbox" checked={!!checks[key]} onChange={(e) => setChecks({ ...checks, [key]: e.target.checked })} />
                      <span>{text}</span>
                    </label>
                  );
                })}
              </div>
            ))}
          </div>
        ))}

        <div style={{ background: '#fff', borderRadius: 16, padding: '1.25rem', marginBottom: '1.25rem', boxShadow: '0 2px 10px rgba(15,23,42,0.06)' }}>
          <h2 style={{ margin: '0 0 .3rem', fontSize: '1.2rem', color: '#1e1b4b' }}>بخش ۴: خودسنجی</h2>
          <p style={{ margin: '0 0 1rem', color: '#64748b' }}>برای هر توانایی و مهارت، نمره‌ای بین ۱ (کمترین) تا ۷ (بیشترین) انتخاب کنید.</p>
          {HOLLAND_LETTERS.map((L) => (
            <div key={L} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', padding: '.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span>{ABILITIES[L]}</span>
              <select value={abilities[L] ?? ''} onChange={(e) => setAbilities({ ...abilities, [L]: Number(e.target.value) })} style={selectStyle}>
                <option value="">انتخاب</option>
                {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          ))}
          {HOLLAND_LETTERS.map((L) => (
            <div key={'s' + L} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', padding: '.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <span>{SKILLS[L]}</span>
              <select value={skills[L] ?? ''} onChange={(e) => setSkills({ ...skills, [L]: Number(e.target.value) })} style={selectStyle}>
                <option value="">انتخاب</option>
                {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
          <button onClick={submit} disabled={loading} style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '.85rem 2.5rem', borderRadius: 999, fontSize: '1rem', cursor: 'pointer' }}>
            {loading ? 'در حال محاسبه…' : 'ثبت و مشاهده‌ی کارنامه'}
          </button>
        </div>
      </div>
    </div>
  );
}