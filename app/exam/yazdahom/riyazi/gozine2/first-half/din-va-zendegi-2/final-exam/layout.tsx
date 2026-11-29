import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/gozine2/first-half/din-va-zendegi-2/final-exam");
  return <>{children}</>;
}
