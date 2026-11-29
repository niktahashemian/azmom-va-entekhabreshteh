import 'server-only';
import { prisma } from './db';
import { getSessionUserId } from './session';

export const GRADES = ['dahom', 'yazdahom', 'davazdahom'];
export const FIELDS = ['riyazi', 'tajrobi', 'ensani'];

export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .trim();
}
export const normalizePhone = (s: string) => normalizeDigits(String(s ?? '')).replace(/[\s-]/g, '');
export const isValidPhone = (p: string) => /^09\d{9}$/.test(p);

export function publicUser(u: { id: string; name: string; phone: string; grade: string; field: string; createdAt: Date }) {
  return { id: u.id, name: u.name, phone: u.phone, grade: u.grade, field: u.field, createdAt: u.createdAt.getTime() };
}

export async function currentUser() {
  const id = await getSessionUserId();
  if (!id) return null;
  return prisma.user.findUnique({ where: { id } });
}
