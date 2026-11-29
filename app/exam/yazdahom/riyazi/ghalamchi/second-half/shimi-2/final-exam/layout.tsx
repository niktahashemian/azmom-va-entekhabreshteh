import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/ghalamchi/second-half/shimi-2/final-exam");
  return <>{children}</>;
}
