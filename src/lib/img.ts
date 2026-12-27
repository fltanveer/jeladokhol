/** প্রিভিউ বিল্ডে ছবিগুলো পেজের ভেতরেই থাকে, আসল সাইটে /public/images থেকে আসে */
export const img = (name: string): string =>
  (typeof window !== "undefined" && (window as any).__IMG?.[name]) || `/images/${name}.webp`;
