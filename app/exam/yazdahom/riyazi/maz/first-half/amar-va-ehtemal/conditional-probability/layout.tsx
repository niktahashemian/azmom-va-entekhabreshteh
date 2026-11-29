import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/riyazi/maz/first-half/amar-va-ehtemal/conditional-probability");
  return <>{children}</>;
}
