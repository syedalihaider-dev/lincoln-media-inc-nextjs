import SybridProfile, { sybridMetadata } from "@/components/Sybrid/SybridProfile";

// /sybrid — the Sybrid brand profile (content: src/data/sybrid-profile.js). Reached from the homepage
// Partners chapter; robots follow the site-wide setting (noindex while seo.indexing is false).
export const metadata = sybridMetadata();

export default function Page() {
  return <SybridProfile />;
}
