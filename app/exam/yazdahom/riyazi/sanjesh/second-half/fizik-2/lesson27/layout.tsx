import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/sanjesh/second-half/fizik-2/lesson27");
  return <>{children}</>;
}
