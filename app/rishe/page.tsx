import { prisma } from '../lib/db';
import { currentUser } from '../lib/auth-server';
import { isAdminPhone } from '../lib/admin';
import RisheClient from './RisheClient';
import '../assets/css/auth.css';

export const dynamic = 'force-dynamic';

export default async function RishePage() {
  const user = await currentUser();
  const admin = user ? isAdminPhone(user.phone) : false;

  const paid = !!user && (admin || !!(await prisma.purchase.findFirst({ where: { userId: user.id, examKey: 'service/rishe', status: 'PAID' }, select: { id: true } })));
  const mbtiPaid = !!user && (admin || !!(await prisma.purchase.findFirst({ where: { userId: user.id, examKey: 'service/mbti', status: 'PAID' }, select: { id: true } })));
  const hollandPaid = !!user && (admin || !!(await prisma.purchase.findFirst({ where: { userId: user.id, examKey: 'service/holland', status: 'PAID' }, select: { id: true } })));
  const latest = user ? await prisma.risheRequest.findFirst({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } }) : null;

  return (
    <RisheClient
      paid={paid}
      mbtiPaid={mbtiPaid}
      hollandPaid={hollandPaid}
      latest={latest ? { status: latest.status, response: latest.response ?? '' } : null}
      contact={process.env.CONTACT_PHONE ?? ''}
    />
  );
}
