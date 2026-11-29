import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/sanjesh/first-half/hesaban-2-riyazi/fanal-exam");
  return <>{children}</>;
}
