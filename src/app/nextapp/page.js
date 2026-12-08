import NextAppPage, { nextappMetadata } from "@/components/NextApp/NextAppPage";

// /nextapp — the NextApp company page (content: src/data/nextapp.js). Reached from the homepage
// "Three companies. One ecosystem." chapter; indexable like every other page.
export const metadata = nextappMetadata();

export default function Page() {
  return <NextAppPage />;
}
