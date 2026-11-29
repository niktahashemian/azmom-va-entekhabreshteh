import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/gozine2/second-half/fizik-2-tajrobi/lesson5");
  return <>{children}</>;
}
