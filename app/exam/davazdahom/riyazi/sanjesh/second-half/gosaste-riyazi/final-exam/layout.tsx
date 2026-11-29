import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/sanjesh/second-half/gosaste-riyazi/final-exam");
  return <>{children}</>;
}
