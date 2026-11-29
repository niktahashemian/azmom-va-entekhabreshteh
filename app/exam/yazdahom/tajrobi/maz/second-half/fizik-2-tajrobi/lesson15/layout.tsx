import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/maz/second-half/fizik-2-tajrobi/lesson15");
  return <>{children}</>;
}
