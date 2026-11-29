import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/sanjesh/second-half/fizik-2/chapter-exam/chapter1-exam");
  return <>{children}</>;
}
