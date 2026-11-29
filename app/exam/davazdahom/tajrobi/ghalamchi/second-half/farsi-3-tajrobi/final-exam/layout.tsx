import { requireExamAccess } from '../../../../../../../lib/ExamGate';

export default async function ExamLayout({ children }: { children: React.ReactNode }) {
  await requireExamAccess("davazdahom/tajrobi/ghalamchi/second-half/farsi-3-tajrobi/final-exam");
  return <>{children}</>;
}
