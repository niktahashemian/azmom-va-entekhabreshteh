import { NextResponse } from 'next/server';
import { prisma } from '../../lib/db';
import { currentUser } from '../../lib/auth-server';
import { isAdminPhone } from '../../lib/admin';
import { MBTI_QUESTIONS, scoreMbti } from '../../lib/mbti';

const KEY = 'service/mbti';

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'وارد حساب شوید.' }, { status: 401 });

  const body = (await req.json().catch(() => null)) as { answers?: unknown } | null;
  const raw = body?.answers;
  const answers = Array.isArray(raw) ? raw : [];
  if (answers.length !== MBTI_QUESTIONS.length || !answers.every((a) => a === 'A' || a === 'B')) {
    return NextResponse.json({ ok: false, error: 'پاسخ‌ها کامل یا معتبر نیستند.' }, { status: 400 });
  }

  let paidId: string | null = null;
  if (!isAdminPhone(user.phone)) {
    const paid = await prisma.purchase.findFirst({ where: { userId: user.id, examKey: KEY, status: 'PAID' }, orderBy: { paidAt: 'desc' }, select: { id: true } });
    if (!paid) return NextResponse.json({ ok: false, error: 'ابتدا آزمون را واریز کنید.' }, { status: 403 });
    paidId = paid.id;
  }

  const { type, counts } = scoreMbti(answers as Array<'A' | 'B'>);
  await prisma.mbtiResult.create({ data: { userId: user.id, type, scores: JSON.stringify(counts) } });
  if (paidId) await prisma.purchase.update({ where: { id: paidId }, data: { status: 'USED' } });
  return NextResponse.json({ ok: true, type });
}
