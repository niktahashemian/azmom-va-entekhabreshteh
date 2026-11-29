'use client';

import { useState, type FormEvent } from 'react';

export default function ReceiptForm({ examKey }: { examKey: string }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const file = (e.currentTarget.elements.namedItem('receipt') as HTMLInputElement).files?.[0];
    if (!file) return setError('ابتدا فایل رسید را انتخاب کنید.');

    setLoading(true);
    const body = new FormData();
    body.append('examKey', examKey);
    body.append('receipt', file);
    try {
      const res = await fetch('/api/pay/receipt', { method: 'POST', body });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? 'ارسال رسید انجام نشد.');
        setLoading(false);
        return;
      }
      window.location.reload();
    } catch {
      setError('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <div className="auth-field">
        <label htmlFor="receipt">فایل رسید (عکس یا PDF، حداکثر ۵ مگابایت)</label>
        <input id="receipt" name="receipt" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="auth-input" />
      </div>
      <button type="submit" className="auth-btn" disabled={loading}>
        {loading ? 'در حال ارسال…' : 'ارسال رسید'}
      </button>
    </form>
  );
}
