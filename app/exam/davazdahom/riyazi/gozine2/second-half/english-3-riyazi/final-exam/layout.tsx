import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/gozine2/second-half/english-3-riyazi/final-exam");
  return <>{children}</>;
}
