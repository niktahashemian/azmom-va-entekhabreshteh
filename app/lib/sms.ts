import 'server-only';
import { adminPhones } from './admin';

// ارسال پیامک به مدیر با کاوه‌نگار. اگر تنظیم نشده باشد، فقط در ترمینال خطا می‌دهد و سایت کار می‌کند.
export async function notifyAdmins(message: string): Promise<void> {
  const apiKey = process.env.KAVENEGAR_API_KEY;
  const receptor = adminPhones()[0];
  if (!apiKey || !receptor) {
    console.error('پیامک تنظیم نشده است: KAVENEGAR_API_KEY یا ADMIN_PHONES خالی است.');
    return;
  }
  try {
    const body = new URLSearchParams({ receptor, message });
    if (process.env.KAVENEGAR_SENDER) body.set('sender', process.env.KAVENEGAR_SENDER);
    await fetch(`https://api.kavenegar.com/v1/${encodeURIComponent(apiKey)}/sms/send.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      cache: 'no-store',
    });
  } catch (err) {
    console.error('خطا در ارسال پیامک:', err);
  }
}

