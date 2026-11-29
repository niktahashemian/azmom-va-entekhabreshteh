import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/gozine2/first-half/gosaste-riyazi/final-exam");
  return <>{children}</>;
}
