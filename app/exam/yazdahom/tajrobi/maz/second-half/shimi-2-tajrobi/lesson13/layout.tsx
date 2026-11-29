import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/maz/second-half/shimi-2-tajrobi/lesson13");
  return <>{children}</>;
}
