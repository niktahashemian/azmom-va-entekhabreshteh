import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/ghalamchi/second-half/fizik-2/chapter-exam/chapter3-exam");
  return <>{children}</>;
}
