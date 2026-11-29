import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("yazdahom/tajrobi/ghalamchi/first-half/shimi-2-tajrobi/final-exam");
  return <>{children}</>;
}
