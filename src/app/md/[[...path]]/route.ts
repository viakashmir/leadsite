import { guideMarkdown, homeMarkdown, packageMarkdown } from "@/lib/markdown-pages";
import { SITE_URL } from "@/lib/site";

// Markdown twin of a page. next.config.ts sends a request here when it asks
// for text/markdown, or for the page's .md address. Like the HTML pages it is
// built once, then served from the cache until the next deploy or admin edit.
export const dynamic = "force-static";
export const revalidate = false;
export const generateStaticParams = () => [];

export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const path = (await params).path ?? [];
  const [kind, slug] = path;
  let body: string | null = null;
  if (path.length === 0) body = await homeMarkdown();
  else if (path.length === 2 && kind === "blog") body = guideMarkdown(slug);
  else if (path.length === 2 && kind === "packages") body = await packageMarkdown(slug);

  if (body === null) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The HTML page stays the one search engines index.
      Link: `<${SITE_URL}/${path.join("/")}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
