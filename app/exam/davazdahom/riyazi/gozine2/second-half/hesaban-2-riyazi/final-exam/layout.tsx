import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/gozine2/second-half/hesaban-2-riyazi/final-exam");
  return <>{children}</>;
}
