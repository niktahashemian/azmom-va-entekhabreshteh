'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MBTI_QUESTIONS } from '../../../lib/mbti';

export default function MbtiExamPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B'>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const total = MBTI_QUESTIONS.length;
  const answered = Object.keys(answers).length;

  const submit = async () => {
    setError('');
    if (answered < total) {
      setError('لطفاً به همه‌ی سؤال‌ها پاسخ دهید.');
      return;
    }
    setLoading(true);
    const list = MBTI_QUESTIONS.map((_, i) => answers[i]);
    const res = await fetch('/api/mbti', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: list }) });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      setError(data.error ?? 'ثبت نشد.');
      setLoading(false);
      return;
    }
    router.push('/karnameh');
  };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem 1rem', background: '#f8fafc', direction: 'rtl' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div style={{ marginBottom: "1rem" }}><a href="/rishe" style={{ color: "#4f46e5", textDecoration: "none", fontWeight: 700 }}>→ بازگشت به انتخاب رشته</a></div>
        <h1 style={{ textAlign: 'center', color: '#1e1b4b' }}>آزمون MBTI</h1>
        <p style={{ textAlign: 'center', color: '#64748b' }}>
          در هر سؤال یکی از گزینه‌ها را انتخاب کنید. پاسخ‌ها: {answered} از {total}
        </p>
        {error && <div role="alert" style={{ background: '#fef2f2', color: '#b91c1c', padding: '0.8rem', borderRadius: 10, marginBottom: '1rem' }}>{error}</div>}

        {MBTI_QUESTIONS.map((item, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 14, padding: '1.25rem', marginBottom: '0.9rem', boxShadow: '0 2px 10px rgba(15,23,42,0.06)' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '0.7rem', color: '#1e1b4b' }}>{i + 1}. {item.q}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              {(['A', 'B'] as const).map((opt) => {
                const text = opt === 'A' ? item.a : item.b;
                const selected = answers[i] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers({ ...answers, [i]: opt })}
                    style={{
                      padding: '0.7rem', borderRadius: 10, cursor: 'pointer', textAlign: 'right',
                      border: selected ? '2px solid #4f46e5' : '1px solid #dee2e6',
                      background: selected ? '#eef2ff' : '#fff',
                    }}
                  >
                    <b>{opt === 'A' ? 'الف' : 'ب'})</b> {text}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
          <button onClick={submit} disabled={loading} style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '0.8rem 2.5rem', borderRadius: 999, fontSize: '1rem', cursor: 'pointer' }}>
            {loading ? 'در حال ثبت…' : 'ثبت و مشاهده‌ی کارنامه'}
          </button>
        </div>
      </div>
    </div>
  );
}
