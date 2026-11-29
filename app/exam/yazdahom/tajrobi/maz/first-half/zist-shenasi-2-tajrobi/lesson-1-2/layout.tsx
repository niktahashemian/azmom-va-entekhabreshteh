import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/maz/first-half/zist-shenasi-2-tajrobi/lesson-1-2");
  return <>{children}</>;
}
