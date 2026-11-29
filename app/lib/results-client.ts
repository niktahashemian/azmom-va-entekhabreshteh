'use client';

// بعد از محاسبه‌ی درصد آزمون، نتیجه را برای حساب کاربر ثبت می‌کند.
// کلید آزمون از آدرس صفحه گرفته می‌شود (مثلاً /exam/yazdahom/.../lesson1).
export function reportResult(correct: number, total: number) {
  if (typeof window === 'undefined' || !total) return;
  const m = window.location.pathname.match(/^\/exam\/(.+?)\/*$/);
  if (!m) return;
  fetch('/api/results', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ examKey: m[1], correct, total }),
    keepalive: true,
  }).catch(() => {});
}
