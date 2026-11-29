import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/gozine2/first-half/fizik-2-tajrobi/chapter-exam/chapter3-exam");
  return <>{children}</>;
}
