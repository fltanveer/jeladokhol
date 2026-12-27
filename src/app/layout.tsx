import type { Metadata, Viewport } from "next";
import "@fontsource/baloo-da-2/500.css"; import "@fontsource/baloo-da-2/700.css"; import "@fontsource/baloo-da-2/800.css";
import "@fontsource/hind-siliguri/400.css"; import "@fontsource/hind-siliguri/500.css"; import "@fontsource/hind-siliguri/600.css"; import "@fontsource/hind-siliguri/700.css";
import "./globals.css";
import { Providers } from "./providers";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://jeladokhol.com"),
  title: { default: "জেলা দখল | ৬৪ জেলার লাইভ যুদ্ধ", template: "%s | জেলা দখল" },
  description: "ফ্রি ভোট দিন, পতাকা গাড়ুন, নিজের জেলাকে ১ নম্বরে তুলুন। প্রতি সপ্তাহে নতুন থিমে ৬৪ জেলার লড়াই।",
  manifest: "/manifest.json", icons: { icon: "/icons/icon-192.png", apple: "/icons/icon-192.png" },
};
export const viewport: Viewport = { themeColor: "#062E24", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="bn"><body><Providers>{children}</Providers></body></html>; }
