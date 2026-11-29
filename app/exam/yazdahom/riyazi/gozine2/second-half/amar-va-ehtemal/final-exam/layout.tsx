import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/gozine2/second-half/amar-va-ehtemal/final-exam");
  return <>{children}</>;
}
