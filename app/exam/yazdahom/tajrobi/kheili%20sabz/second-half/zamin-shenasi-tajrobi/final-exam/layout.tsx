import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/kheili%20sabz/second-half/zamin-shenasi-tajrobi/final-exam");
  return <>{children}</>;
}
