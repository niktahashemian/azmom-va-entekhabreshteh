This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## پرداخت و دسترسی به کتاب‌ها

- هر آزمون (هر درس، آزمون جامع فصل، آزمون جامع نیم‌سال) جداگانه ۲۰۰,۰۰۰ تومان است.
- قفل در `layout.tsx` کنار هر `page.tsx` آزمون است (سمت سرور) و از `app/lib/ExamGate.tsx` استفاده می‌کند. صفحه‌ی لیست کتاب‌ها و فصل‌ها آزاد است.
- آزمون جدید اضافه کردید: کلیدش را به `app/lib/exam-keys.ts` اضافه کنید و یک `layout.tsx` مثل بقیه کنار `page.tsx` آن بگذارید.
- راه‌اندازی: `cp .env.example .env` ← مقادیر را پر کنید ← `npm install` ← `npx prisma db push` ← `npm run dev`
- درگاه در `app/lib/payment.ts` است (زرین‌پال). برای درگاه دیگر فقط همین فایل را عوض کنید.
- آزمونی که هنوز ساخته نشده به صفحه‌ی «به‌زودی» می‌رود (`app/exam/[...rest]/page.tsx`) و پرداختی ندارد. وقتی صفحه‌ی واقعی آزمون را ساختید، خودبه‌خود جایش را می‌گیرد.
