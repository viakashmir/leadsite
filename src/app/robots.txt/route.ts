import { SITE_URL } from "@/lib/site";

// Search engines and AI answer engines are all welcome on public pages.
// Named groups make that explicit for crawlers that only read their own
// group; private areas stay closed to everyone. Written by hand because
// Next's robots.ts has no field for Content-Signal.
export const dynamic = "force-static";

const PRIVATE = ["/agent/dashboard", "/admin", "/api/"];

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "YandexBot",
];

// contentsignals.org: search = show in search results, ai-input = use in AI
// answers, ai-train = train models. All yes, matching the groups below, which
// have always welcomed the training crawlers (GPTBot, Google-Extended).
const CONTENT_SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";

const group = (agents: string[]) => [
  ...agents.map((a) => `User-Agent: ${a}`),
  CONTENT_SIGNAL,
  "Allow: /",
  ...PRIVATE.map((p) => `Disallow: ${p}`),
  "",
];

export function GET() {
  const lines = [...group(["*"]), ...group(AI_AND_SEARCH_BOTS), `Host: ${SITE_URL}`, `Sitemap: ${SITE_URL}/sitemap.xml`, ""];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
