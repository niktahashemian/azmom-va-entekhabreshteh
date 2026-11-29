import { NextResponse } from 'next/server';
import { prisma } from '../../lib/db';
import { currentUser } from '../../lib/auth-server';
import { isAdminPhone } from '../../lib/admin';
import { HOLLAND_LETTERS, ACTIVITIES, EXPERIENCES, JOBS, scoreHollandFull, type HLetter } from '../../lib/holland';

const KEY = 'service/holland';

function isBoolArray(v: unknown, len: number): v is boolean[] {
  return Array.isArray(v) && v.length === len && v.every((x) => typeof x === 'boolean');
}

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'وارد حساب شوید.' }, { status: 401 });

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const sizeAct = HOLLAND_LETTERS.length * 11;
  const sizeJob = HOLLAND_LETTERS.length * 14;

  const activities = body?.activities;
  const experiences = body?.experiences;
  const jobs = body?.jobs;
  if (!isBoolArray(activities, sizeAct) || !isBoolArray(experiences, sizeAct) || !isBoolArray(jobs, sizeJob)) {
    return NextResponse.json({ ok: false, error: 'پاسخ‌ها کامل نیستند.' }, { status: 400 });
  }

  const abilities = body?.abilities as Record<string, unknown> | undefined;
  const skills = body?.skills as Record<string, unknown> | undefined;
  const numOk = (o: Record<string, unknown> | undefined) =>
    HOLLAND_LETTERS.every((L) => Number.isInteger(o?.[L]) && (o?.[L] as number) >= 1 && (o?.[L] as number) <= 7);
  if (!numOk(abilities) || !numOk(skills)) {
    return NextResponse.json({ ok: false, error: 'نمره‌ی توانایی‌ها و مهارت‌ها باید بین ۱ تا ۷ باشد.' }, { status: 400 });
  }

  if (!isAdminPhone(user.phone)) {
    const paid = await prisma.purchase.findFirst({ where: { userId: user.id, examKey: KEY, status: 'PAID' }, select: { id: true } });
    if (!paid) return NextResponse.json({ ok: false, error: 'ابتدا آزمون را واریز کنید.' }, { status: 403 });
  }

  const result = scoreHollandFull({
    activities: activities as boolean[],
    experiences: experiences as boolean[],
    jobs: jobs as boolean[],
    abilities: abilities as Record<HLetter, number>,
    skills: skills as Record<HLetter, number>,
  });

  await prisma.hollandResult.create({
    data: { userId: user.id, code: result.code, scores: JSON.stringify(result) },
  });
  return NextResponse.json({ ok: true, code: result.code, fields: result.fields });
}