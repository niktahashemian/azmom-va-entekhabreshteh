import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/ghalamchi/second-half/hesaban-1/final-exam");
  return <>{children}</>;
}
