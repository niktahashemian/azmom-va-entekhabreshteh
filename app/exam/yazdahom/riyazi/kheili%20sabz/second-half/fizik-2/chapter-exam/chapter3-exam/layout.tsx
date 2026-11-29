import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/kheili%20sabz/second-half/fizik-2/chapter-exam/chapter3-exam");
  return <>{children}</>;
}
