import type { HLetter } from './holland';

export const FIELD_LABELS: Record<string, string> = {
  riazi: 'علوم ریاضی',
  tajrobi: 'علوم تجربی',
  ensani: 'علوم انسانی',
  khadamat: 'رشته‌ی خدمات',
  sanat: 'رشته‌ی صنعت',
  keshavarzi: 'رشته‌ی کشاورزی',
};

export interface Major {
  field: string;
  name: string;
  code: string;
}

export const MAJORS: Major[] = [
  { field: 'riazi', name: 'مهندسی کامپیوتر', code: 'IRC' },
  { field: 'riazi', name: 'مهندسی برق', code: 'RIC' },
  { field: 'riazi', name: 'مهندسی مکانیک', code: 'RIC' },
  { field: 'riazi', name: 'مهندسی عمران', code: 'RCI' },
  { field: 'riazi', name: 'مهندسی هوافضا', code: 'IRA' },
  { field: 'riazi', name: 'مهندسی صنایع', code: 'ECI' },
  { field: 'riazi', name: 'ریاضی کاربردی', code: 'ICR' },
  { field: 'riazi', name: 'آمار', code: 'ICE' },
  { field: 'riazi', name: 'فیزیک', code: 'IRC' },
  { field: 'riazi', name: 'علوم کامپیوتر', code: 'ICR' },
  { field: 'riazi', name: 'مهندسی نفت', code: 'RIC' },

  { field: 'tajrobi', name: 'پزشکی', code: 'ISR' },
  { field: 'tajrobi', name: 'دندانپزشکی', code: 'RIS' },
  { field: 'tajrobi', name: 'داروسازی', code: 'ICR' },
  { field: 'tajrobi', name: 'پرستاری', code: 'SRI' },
  { field: 'tajrobi', name: 'زیست‌شناسی', code: 'IRS' },
  { field: 'tajrobi', name: 'مهندسی پزشکی', code: 'IRC' },
  { field: 'tajrobi', name: 'علوم آزمایشگاهی', code: 'IRC' },
  { field: 'tajrobi', name: 'دامپزشکی', code: 'RIS' },
  { field: 'tajrobi', name: 'شیمی', code: 'ICR' },
  { field: 'tajrobi', name: 'فیزیوتراپی', code: 'SRI' },
  { field: 'tajrobi', name: 'بهداشت عمومی', code: 'SIC' },

  { field: 'ensani', name: 'روان‌شناسی', code: 'SIA' },
  { field: 'ensani', name: 'مشاوره', code: 'SIA' },
  { field: 'ensani', name: 'حقوق', code: 'ESC' },
  { field: 'ensani', name: 'اقتصاد', code: 'IEC' },
  { field: 'ensani', name: 'مدیریت بازرگانی', code: 'ECS' },
  { field: 'ensani', name: 'جامعه‌شناسی', code: 'SIA' },
  { field: 'ensani', name: 'علوم سیاسی', code: 'EIS' },
  { field: 'ensani', name: 'زبان انگلیسی', code: 'AES' },
  { field: 'ensani', name: 'ادبیات فارسی', code: 'AIS' },
  { field: 'ensani', name: 'تاریخ', code: 'IAS' },
  { field: 'ensani', name: 'علوم ارتباطات', code: 'AES' },
  { field: 'ensani', name: 'حسابداری', code: 'CEI' },

  { field: 'khadamat', name: 'گردشگری', code: 'ESA' },
  { field: 'khadamat', name: 'مدیریت هتلداری', code: 'ESC' },
  { field: 'khadamat', name: 'تربیت بدنی', code: 'SRE' },
  { field: 'khadamat', name: 'حسابداری کاربردی', code: 'CEI' },
  { field: 'khadamat', name: 'بازرگانی', code: 'ECS' },
  { field: 'khadamat', name: 'فناوری اطلاعات', code: 'IRC' },

  { field: 'sanat', name: 'مهندسی تولید', code: 'RIC' },
  { field: 'sanat', name: 'تکنولوژی خودرو', code: 'RIC' },
  { field: 'sanat', name: 'برق صنعتی', code: 'RIC' },
  { field: 'sanat', name: 'مهندسی متالورژی', code: 'RIC' },
  { field: 'sanat', name: 'ساخت و تولید', code: 'RCE' },
  { field: 'sanat', name: 'معماری', code: 'ARC' },
  { field: 'sanat', name: 'طراحی صنعتی', code: 'ARC' },

  { field: 'keshavarzi', name: 'کشاورزی', code: 'RIS' },
  { field: 'keshavarzi', name: 'مهندسی کشاورزی', code: 'RIC' },
  { field: 'keshavarzi', name: 'شیلات', code: 'RIS' },
  { field: 'keshavarzi', name: 'علوم دامی', code: 'RSI' },
  { field: 'keshavarzi', name: 'محیط زیست', code: 'IRS' },
  { field: 'keshavarzi', name: 'گیاه‌پزشکی', code: 'IRC' },
  { field: 'keshavarzi', name: 'جنگل‌داری', code: 'RIS' },
  { field: 'keshavarzi', name: 'مهندسی آب', code: 'RIC' },
];

export interface MajorResult extends Major {
  score: number;
  percent: number;
}

// نمره‌ی تطابق هر رشته از کد تیپ آن رشته و نمره‌ی ترکیبی شما (mix) محاسبه می‌شود.
// حرف اول کد وزن بیشتری دارد.
export function scoreMajors(mix: Record<HLetter, number>): MajorResult[] {
  const weights = [3, 2, 1];
  const raw = MAJORS.map((m) => {
    const letters = m.code.split('') as HLetter[];
    let sum = 0;
    let wsum = 0;
    letters.forEach((L, i) => {
      const w = weights[i] ?? 1;
      sum += (mix[L] ?? 0) * w;
      wsum += w;
    });
    return { ...m, score: wsum ? sum / wsum : 0 };
  });
  const best = Math.max(...raw.map((r) => r.score), 0.0001);
  return raw.map((r) => ({
    ...r,
    score: Math.round(r.score * 100) / 100,
    percent: Math.round((r.score / best) * 100),
  }));
}
