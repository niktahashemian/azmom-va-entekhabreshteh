import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/gozine2/first-half/zist-shenasi-2-tajrobi/final-exam");
  return <>{children}</>;
}
