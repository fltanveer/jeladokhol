# জেলা দখল

ডিজাইন ফেজ। সব স্ক্রিন নমুনা ডেটায় চলে, ব্যাকএন্ড এখনো নেই।

- **এখনই দেখুন:** `preview/index.html` ডাবল-ক্লিক করুন (ইনস্টল লাগে না)
- **ডেভেলপমেন্ট:** `npm install`, তারপর `npm run dev` → http://localhost:3000
- **প্রিভিউ নতুন করে বানাতে:** `npm run preview:build`

| পেজ | ঠিকানা |
|---|---|
| ম্যাপ ও লিডারবোর্ড | `/` |
| জেলার পেজ | `/d/cumilla` |
| হল অব ফেম | `/hall-of-fame` |
| অ্যাডমিন (ডেমোতে যেকোনো ৪ সংখ্যার পিন) | `/admin` |

## ব্যাকএন্ড বসানোর সময়
- `src/lib/store.tsx`: নমুনা যুদ্ধের `setInterval` এর জায়গায় `/api/map-state` পোল
- `BkashCheckoutModal.tsx`: ৩.৫ সেকেন্ডের নকল অনুমোদনের জায়গায় `/api/payments/[id]/status`
- `Admin.tsx`: পিন এখন শুধু দেখানোর জন্য, কোনো নিরাপত্তা নেই। আসল লগইন ছাড়া লাইভ করবেন না
- `src/lib/config.ts`: `demo: false`, আর `.env` এ আসল bKash ও WhatsApp নম্বর
- জেলার খাবার, জায়গা ও তথ্য (`src/data/districts-info.json`) লাইভের আগে একবার মিলিয়ে নিন

ম্যাপের পাথ: github.com/arifulsunny/Selectable-BD-Map (রিপোতে লাইসেন্স ফাইল নেই, লাইভের আগে অনুমতি নিন)। আঁকা ছবি: লোকাল ComfyUI, Krea 2 Turbo।
