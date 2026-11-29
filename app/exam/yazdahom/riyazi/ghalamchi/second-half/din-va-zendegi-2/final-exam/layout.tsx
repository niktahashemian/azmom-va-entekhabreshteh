import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/ghalamchi/second-half/din-va-zendegi-2/final-exam");
  return <>{children}</>;
}
