// পুরো সাইটের ডিজাইন এক ফাইলে: preview/index.html, ডাবল-ক্লিক করলেই খোলে
import { build } from "esbuild";
import fs from "node:fs";
const env = { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_BKASH_NUMBER": '""', "process.env.NEXT_PUBLIC_BKASH_ACCOUNT_TYPE": '""', "process.env.NEXT_PUBLIC_WHATSAPP_SPONSOR_NUMBER": '""' };
const js = await build({ entryPoints: ["preview/main.tsx"], bundle: true, minify: true, write: false, jsx: "automatic", define: env, target: "es2020", tsconfig: "tsconfig.json" });
const F = (f, w) => `@import "@fontsource/${f}/bengali-${w}.css";@import "@fontsource/${f}/latin-${w}.css";`;
const css = await build({ stdin: { contents: [700, 800].map((w) => F("baloo-da-2", w)).join("") + [500, 600].map((w) => F("hind-siliguri", w)).join("") + fs.readFileSync("src/app/globals.css", "utf8"), resolveDir: ".", loader: "css" }, bundle: true, minify: true, write: false, loader: { ".woff2": "dataurl", ".woff": "empty" } });
const imgs = Object.fromEntries(fs.readdirSync("public/images").filter((f) => f.endsWith(".webp")).map((f) => [f.slice(0, -5), "data:image/webp;base64," + fs.readFileSync("public/images/" + f).toString("base64")]));
const safe = (s) => s.replace(/<\/script/gi, "<\\/script");
fs.writeFileSync("preview/index.html", `<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8"><title>জেলা দখল</title><meta name="claude:search" content="JelaDokhol (জেলা দখল) design demo: a Bangla game site where 64 Bangladesh districts fight for first place on an illustrated live map. Vote, throw stickers, attack, shield, make share cards, see the hall of fame and admin screens. Bright rickshaw-art style with a tiger mascot. All scores are sample data."><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css.outputFiles[0].text}</style></head><body><div id="root"></div><script>window.__IMG=${JSON.stringify(imgs)}</script><script>${safe(js.outputFiles[0].text)}</script></body></html>`);
console.log("preview/index.html", (fs.statSync("preview/index.html").size / 1e6).toFixed(1) + " MB");
