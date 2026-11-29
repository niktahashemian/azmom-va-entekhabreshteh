import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/maz/second-half/din-va-zendegi-2/final-exam");
  return <>{children}</>;
}
