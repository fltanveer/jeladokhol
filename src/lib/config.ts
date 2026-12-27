export const CONFIG = {
  bkash: process.env.NEXT_PUBLIC_BKASH_NUMBER || "01XXXXXXXXX",
  bkashType: process.env.NEXT_PUBLIC_BKASH_ACCOUNT_TYPE || "Send Money",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_SPONSOR_NUMBER || "8801XXXXXXXXX",
  /** ব্যাকএন্ড বসানো পর্যন্ত true: পয়েন্ট, যুদ্ধ ও পেমেন্ট সব নমুনা */
  demo: true,
};
export type Action = "boost" | "attack" | "shield" | "captain";
export const ACTIONS: Record<Action, { bn: string; price: number; pts: number; icon: string; effect: string }> = {
  boost: { bn: "সুপার বুস্ট", price: 10, pts: 20, icon: "bolt", effect: "আপনার স্লোগান লাইভ ফিডে উঠবে, ম্যাপে স্টিকার বৃষ্টি হবে" },
  attack: { bn: "অ্যাটাক", price: 15, pts: 10, icon: "swords", effect: "অন্য জেলার বুকে ১৫ মিনিট আপনার পতাকা উড়বে" },
  shield: { bn: "ঢাল", price: 20, pts: 25, icon: "shield", effect: "শত্রুর পতাকা নামবে, ১৫ মিনিট কেউ অ্যাটাক করতে পারবে না" },
  captain: { bn: "জেলার ক্যাপ্টেন", price: 50, pts: 60, icon: "crown", effect: "২৪ ঘণ্টা আপনার নাম ও পেজ লিংক জেলার মাথায় থাকবে" },
};
