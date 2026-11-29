import { EXAMS } from './exam-keys';

/** قیمت هر آزمون: ۲۰۰,۰۰۰ تومان = ۲,۰۰۰,۰۰۰ ریال (فقط سمت سرور مبلغ را تعیین می‌کند) */
export const EXAM_PRICE_TOMAN = 200_000;
export const EXAM_PRICE_RIAL = EXAM_PRICE_TOMAN * 10;

export function isValidExamKey(key: unknown): key is string {
  return typeof key === 'string' && Object.prototype.hasOwnProperty.call(EXAMS, key);
}

export function examInfo(key: string): { book: string; title: string } {
  return EXAMS[key] ?? { book: '', title: key };
}

export function examPath(key: string): string {
  return `/exam/${key}`;
}
