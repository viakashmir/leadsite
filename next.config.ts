import type { NextConfig } from "next";
import { INDEXNOW_KEY } from "./src/lib/site";
import { SUPERSEDED_POSTS } from "./src/data/blog/superseded";

// Baseline hardening for every response. A full script CSP is left out on
// purpose: Razorpay Checkout injects its own scripts and frames.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Where agents find the site map for assistants, the Markdown twin of a page
// and the MCP server (RFC 8288). md is the page's own Markdown address.
const agentLinks = (md?: string) =>
  [
    `</llms.txt>; rel="describedby"; type="text/markdown"`,
    ...(md ? [`<${md}>; rel="alternate"; type="text/markdown"`] : []),
    `</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
  ].join(", ");
const WANTS_MARKDOWN = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }];

const PRIVATE_HEADERS = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "private, no-store" },
];

// Set by scripts/next-build.sh on hosts with a tight process cap (Hostinger):
// one build worker instead of one per visible CPU (64 there).
const LOW_PROC_BUILD = process.env.NEXT_LOW_PROC_BUILD === "1";

const nextConfig: NextConfig = {
  // Names this build in shared cache keys (src/lib/shared-cache.ts).
  env: { SITE_BUILD_ID: Date.now().toString(36) },
  poweredByHeader: false,
  ...(LOW_PROC_BUILD
    ? {
        experimental: { cpus: 1, workerThreads: false, webpackBuildWorker: false },
        // The type check alone tips the account over its ~4 GB memory
        // ceiling. Types are still checked by `tsc` locally and on other hosts.
        typescript: { ignoreBuildErrors: true },
      }
    : {}),
  // Every sitemap page is prerendered at build (src/lib/prerender.ts). A page
  // that times out three times fails the whole deploy, so allow more than the
  // 60 s default for slow database round trips.
  staticPageGenerationTimeout: 180,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Photos exported to public/media at build (scripts/export-media.ts).
      // URLs change whenever a photo changes, so they never need revalidating.
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, s-maxage=31536000, immutable" }] },
      // These addresses answer in HTML or Markdown. Next.js writes its own Vary
      // header on HTML pages, so a CDN that caches pages (Hostinger's does not)
      // would have to be told to keep the two apart by Accept.
      { source: "/", headers: [{ key: "Link", value: agentLinks("/index.md") }] },
      {
        source: "/:kind(blog|packages)/:slug([a-z0-9-]+)",
        headers: [{ key: "Link", value: agentLinks("/:kind/:slug.md") }],
      },
      { source: "/admin/:path*", headers: PRIVATE_HEADERS },
      { source: "/agent/dashboard/:path*", headers: PRIVATE_HEADERS },
      { source: "/api/:path*", headers: PRIVATE_HEADERS },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "pixabay.com" },
      { protocol: "https", hostname: "cdn.pixabay.com" },
    ],
    // Fewer widths = each one is reused (and cached) more often. Our photos
    // are stored at up to 1600px, so larger widths only waste bytes.
    deviceSizes: [640, 828, 1080, 1280, 1600],
    imageSizes: [64, 128, 256, 384],
    // Photos ask for 60 (PHOTO_QUALITY in lib/site.ts). 75 stays allowed: image
    // search and pages already open still request it.
    qualities: [60, 75],
    // /media URLs change whenever a photo changes (new slug), so optimised
    // copies can safely stay cached for a year.
    minimumCacheTTL: 31536000,
  },
  // IndexNow expects the key at /{key}.txt on the site root.
  async rewrites() {
    return {
      // Before the pages themselves, or the HTML page would answer first.
      beforeFiles: [
        { source: "/", has: WANTS_MARKDOWN, destination: "/md" },
        { source: "/index.md", destination: "/md" },
        { source: "/:kind(blog|packages)/:slug([a-z0-9-]+)\\.md", destination: "/md/:kind/:slug" },
        { source: "/:kind(blog|packages)/:slug([a-z0-9-]+)", has: WANTS_MARKDOWN, destination: "/md/:kind/:slug" },
      ],
      afterFiles: [{ source: `/${INDEXNOW_KEY}.txt`, destination: "/indexnow.txt" }],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // One address for the whole site: the bare domain answered 200 with a
      // full copy of every page (Search Console: "Alternate page with proper
      // canonical tag"). /api is left alone because webhook senders do not
      // follow redirects, /_next so tabs already open keep their fonts and
      // scripts, /.well-known for certificate checks. Matched on
      // x-forwarded-host: Hostinger's proxy always sets it to the address the
      // visitor used (checked live 2026-12-24), so www can never loop.
      {
        source: "/:path((?!api/|_next/|\\.well-known/).*)",
        has: [{ type: "header" as const, key: "x-forwarded-host", value: "tavelpackage\\.in" }],
        destination: "https://www.tavelpackage.in/:path",
        permanent: true,
      },
      // Thin blog posts replaced by full guides on the same topic.
      ...Object.entries(SUPERSEDED_POSTS).map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: `/blog/${to}`,
        permanent: true,
      })),
      // WanderLeads-era URLs -> TravelTriangle-style structure.
      { source: "/destinations", destination: "/tour-packages", permanent: true },
      { source: "/destinations/jammu-and-kashmir", destination: "/tour-packages/kashmir", permanent: true },
      { source: "/destinations/golden-triangle-india", destination: "/tour-packages/golden-triangle", permanent: true },
      { source: "/destinations/:slug", destination: "/tour-packages/:slug", permanent: true },
      { source: "/packages", destination: "/tour-packages", permanent: true },
      { source: "/leads/jammu-and-kashmir/:path*", destination: "/leads/kashmir/:path*", permanent: true },
      { source: "/leads/golden-triangle-india/:path*", destination: "/leads/golden-triangle/:path*", permanent: true },
      { source: "/online-leads-for-travel-agents", destination: "/agent/register", permanent: false },
    ];
  },
};

export default nextConfig;
