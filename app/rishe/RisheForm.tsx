'use client';

import { useState, type FormEvent } from 'react';

export default function RisheForm({ grade, field }: { grade: string; field: string }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    setLoading(true);
    try {
      const res = await fetch('/api/rishe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? 'ارسال انجام نشد.');
        setLoading(false);
        return;
      }
      window.location.reload();
    } catch {
      setError('ارتباط با سرور برقرار نشد.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate style={{ textAlign: 'right' }}>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <input type="hidden" name="grade" value={grade} />
      <input type="hidden" name="field" value={field} />
      <div className="auth-field"><label htmlFor="average">معدل (اختیاری)</label><input id="average" name="average" className="auth-input" /></div>
      <div className="auth-field"><label htmlFor="interests">علاقه‌ها و مهارت‌ها</label><textarea id="interests" name="interests" className="auth-input" rows={3} /></div>
      <div className="auth-field"><label htmlFor="preferences">ترجیحات (شهر، هزینه، دانشگاه و...)</label><textarea id="preferences" name="preferences" className="auth-input" rows={3} /></div>
      <div className="auth-field"><label htmlFor="notes">توضیحات دیگر</label><textarea id="notes" name="notes" className="auth-input" rows={2} /></div>
      <button type="submit" className="auth-btn" disabled={loading}>{loading ? 'در حال ارسال…' : 'ارسال درخواست انتخاب رشته'}</button>
    </form>
  );
}
