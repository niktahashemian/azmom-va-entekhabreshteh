import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/ghalamchi/second-half/fizik-2-tajrobi/chapter-exam/chapter2-exam");
  return <>{children}</>;
}
