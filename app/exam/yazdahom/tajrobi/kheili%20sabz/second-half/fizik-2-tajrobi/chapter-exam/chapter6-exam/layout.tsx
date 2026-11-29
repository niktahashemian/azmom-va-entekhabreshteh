import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/kheili%20sabz/second-half/fizik-2-tajrobi/chapter-exam/chapter6-exam");
  return <>{children}</>;
}
