import { SITE } from "@/data/site";

// robots.txt: every public page may be crawled; the form endpoint is not a page
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
