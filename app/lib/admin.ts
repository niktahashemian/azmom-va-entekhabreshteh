import 'server-only';

function normalizePhone(s: string): string {
  return s
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[\s-]/g, '')
    .trim();
}

export function adminPhones(): string[] {
  return (process.env.ADMIN_PHONES ?? '').split(',').map(normalizePhone).filter(Boolean);
}

export function isAdminPhone(phone: string): boolean {
  return adminPhones().includes(normalizePhone(phone));
}
