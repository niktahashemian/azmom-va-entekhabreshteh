import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/gozine2/first-half/zamin-shenasi-tajrobi/final-exam");
  return <>{children}</>;
}
