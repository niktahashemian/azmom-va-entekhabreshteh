import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/riyazi/gozine2/first-half/din-va-zendegi-3-riyazi/final-exam");
  return <>{children}</>;
}
