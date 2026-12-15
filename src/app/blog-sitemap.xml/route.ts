import { blogLastmod, blogPaths, urlset, xmlHeaders } from "@/lib/sitemaps";
export const dynamic = "force-static";
export function GET() {
  return new Response(urlset(blogPaths, blogLastmod), { headers: xmlHeaders });
}
