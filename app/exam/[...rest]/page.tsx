import Link from 'next/link';
import type { Metadata } from 'next';
import '../../assets/css/auth.css';

export const metadata: Metadata = { robots: { index: false } };

// هر مسیری زیر /exam که صفحه‌ی واقعی نداشته باشد (آزمونی که هنوز ساخته نشده) به اینجا می‌رسد.
// مسیرهای ساخته‌شده همیشه بر این صفحه اولویت دارند، پس با ساختن یک آزمون جدید
// خودبه‌خود جایش را می‌گیرد. برای این صفحه پرداختی گرفته نمی‌شود.
export default async function ComingSoonPage({ params }: { params: Promise<{ rest: string[] }> }) {
  const { rest } = await params;
  const parent = rest.length > 1 ? `/exam/${rest.slice(0, -1).join('/')}` : '/';

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">این آزمون به‌زودی اضافه می‌شود</h1>
        <p className="auth-subtitle">
          سوال‌های این آزمون هنوز آماده نشده است. لطفاً بعداً دوباره سر بزنید. برای آزمون‌های آماده‌نشده پرداختی گرفته نمی‌شود.
        </p>
        <Link href={parent} className="auth-btn">← بازگشت</Link>
        <p className="auth-switch" style={{ marginTop: '1.25rem' }}>
          <Link href="/">صفحه‌ی اصلی</Link>
        </p>
      </div>
    </div>
  );
}
