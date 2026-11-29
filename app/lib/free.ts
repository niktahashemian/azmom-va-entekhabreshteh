// درس اول هر درس ماز رایگان است (بدون پرداخت، با ورود به حساب).
// فقط برای پوشه‌های ماز: lesson1 یا lesson-1-1 (زیست‌شناسی ۲ نیم‌سال اول)
export function isFreeExam(examKey: string): boolean {
  return /\/maz\/.+\/lesson(-?1(-1)?)$/.test(examKey);
}
