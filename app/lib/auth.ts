'use client';

import { useEffect, useSyncExternalStore } from 'react';

// ======================================================================
// لایه‌ی احراز هویت سمت کلاینت. همه‌ی کارها با API سرور (/api/auth/*) انجام می‌شود
// و نشست در کوکی httpOnly نگه‌داری می‌شود. امضای توابع مثل قبل است.
// ======================================================================

export type Grade = 'dahom' | 'yazdahom' | 'davazdahom';
export type Field = 'riyazi' | 'tajrobi' | 'ensani';

export interface User {
  id: string;
  name: string;
  phone: string;
  grade: Grade;
  field: Field;
  createdAt: number;
}

export const GRADE_NAMES: Record<Grade, string> = {
  dahom: 'دهم',
  yazdahom: 'یازدهم',
  davazdahom: 'دوازدهم',
};

export const FIELD_NAMES: Record<Field, string> = {
  riyazi: 'ریاضی',
  tajrobi: 'تجربی',
  ensani: 'انسانی',
};

// ---------------------------- ابزارهای کمکی ----------------------------

export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .trim();
}

export function normalizePhone(input: string): string {
  return normalizeDigits(input).replace(/[\s-]/g, '');
}

export function isValidPhone(phone: string): boolean {
  return /^09\d{9}$/.test(phone);
}

/** مسیر بازگشت بعد از ورود (?next=...). فقط مسیرهای داخلی سایت پذیرفته می‌شود. */
export function getNextPath(fallback = '/account'): string {
  try {
    const next = new URLSearchParams(window.location.search).get('next');
    if (next && next.startsWith('/') && !next.startsWith('//')) return next;
  } catch {
    /* ignore */
  }
  return fallback;
}

// ------------------------------ حافظه‌ی کلاینت ------------------------------

let cache: User | null = null;
let loaded = false;
let version = 0;
let inflight: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit() {
  version++;
  listeners.forEach((l) => l());
}

function setUser(u: User | null) {
  cache = u;
  loaded = true;
  emit();
}

export function refreshUser(): Promise<void> {
  if (!inflight) {
    inflight = fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setUser((d.user as User) ?? null))
      .catch(() => setUser(null))
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

async function api(url: string, method: string, body?: unknown): Promise<{ ok: boolean; error?: string; user?: User }> {
  try {
    const res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      return { ok: false, error: `خطای سرور (کد ${res.status}). متن خطا در ترمینال نوشته شده است.` };
    }
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `ارتباط با سرور برقرار نشد (${url}): ${detail}` };
  }
}

// ------------------------------ عملیات اصلی ------------------------------

export interface Result {
  ok: boolean;
  error?: string;
}

export async function registerUser(data: {
  name: string;
  phone: string;
  password: string;
  grade: Grade;
  field: Field;
}): Promise<Result> {
  const r = await api('/api/auth/register', 'POST', { ...data, phone: normalizePhone(data.phone) });
  if (r.ok && r.user) setUser(r.user);
  return { ok: r.ok, error: r.error };
}

export async function loginUser(phoneInput: string, password: string): Promise<Result> {
  const r = await api('/api/auth/login', 'POST', { phone: normalizePhone(phoneInput), password });
  if (r.ok && r.user) setUser(r.user);
  return { ok: r.ok, error: r.error };
}

export async function logoutUser(): Promise<void> {
  await api('/api/auth/logout', 'POST');
  setUser(null);
}

export function getCurrentUser(): User | null {
  return cache;
}

export async function updateProfile(patch: { name?: string; grade?: Grade; field?: Field }): Promise<Result> {
  const r = await api('/api/auth/profile', 'PATCH', patch);
  if (r.ok && r.user) setUser(r.user);
  return { ok: r.ok, error: r.error };
}

export async function changePassword(oldPassword: string, newPassword: string): Promise<Result> {
  const r = await api('/api/auth/password', 'POST', { oldPassword, newPassword });
  return { ok: r.ok, error: r.error };
}

export async function deleteAccount(): Promise<void> {
  await api('/api/auth/profile', 'DELETE');
  setUser(null);
}

// ------------------------------ هوک واکنشی ------------------------------

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/** کاربر فعلی را برمی‌گرداند. تا زمانی که پاسخ سرور نرسیده ready=false است. */
export function useAuth(): { user: User | null; ready: boolean } {
  useSyncExternalStore(subscribe, () => version, () => -1);
  useEffect(() => {
    if (!loaded) void refreshUser();
  }, []);
  return { user: cache, ready: loaded };
}
