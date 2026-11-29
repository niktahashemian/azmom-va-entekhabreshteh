import { requireExamAccess } from '../../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/maz/first-half/fizik-2/chapter-exam/chapter4-exam");
  return <>{children}</>;
}
