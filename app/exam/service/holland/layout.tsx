import { requireExamAccess } from '../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess('service/holland');
  return <>{children}</>;
}
