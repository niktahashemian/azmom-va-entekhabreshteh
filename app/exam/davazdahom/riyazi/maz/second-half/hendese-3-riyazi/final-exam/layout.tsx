import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/maz/second-half/hendese-3-riyazi/final-exam");
  return <>{children}</>;
}
