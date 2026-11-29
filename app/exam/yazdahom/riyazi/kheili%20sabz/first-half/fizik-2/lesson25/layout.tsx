import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/kheili%20sabz/first-half/fizik-2/lesson25");
  return <>{children}</>;
}
