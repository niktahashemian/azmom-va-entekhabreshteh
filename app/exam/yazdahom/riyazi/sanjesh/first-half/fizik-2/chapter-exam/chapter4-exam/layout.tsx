import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/sanjesh/first-half/fizik-2/chapter-exam/chapter4-exam");
  return <>{children}</>;
}
