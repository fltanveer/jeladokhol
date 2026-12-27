export type Sticker = { id: string; bn: string; kind: "support" | "attack"; free?: boolean };
export const STICKERS: Sticker[] = [
  { id: "kacchi", bn: "কাচ্চি", kind: "support", free: true },
  { id: "roshmalai", bn: "রসমালাই", kind: "support", free: true },
  { id: "cha", bn: "সাতরঙা চা", kind: "support", free: true },
  { id: "fire", bn: "আগুন", kind: "support", free: true },
  { id: "crown", bn: "রাজা", kind: "support" },
  { id: "flag", bn: "দখল", kind: "attack" },
  { id: "egg", bn: "ঘোড়ার ডিম", kind: "attack" },
  { id: "clown", bn: "চাপা", kind: "attack" },
  { id: "roadblock", bn: "রাস্তা বন্ধ", kind: "attack" },
  { id: "heartbreak", bn: "মন ভাঙা", kind: "attack" },
];
