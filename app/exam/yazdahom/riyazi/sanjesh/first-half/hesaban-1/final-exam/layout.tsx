import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/sanjesh/first-half/hesaban-1/final-exam");
  return <>{children}</>;
}
