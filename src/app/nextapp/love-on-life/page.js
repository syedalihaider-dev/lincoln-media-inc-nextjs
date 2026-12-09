import LoveOnLifePage, { loveOnLifeMetadata } from "@/components/LoveOnLife/LoveOnLifePage";

// /nextapp/love-on-life: LOVE ON LIFE, NextApp's second project, a hybrid social and event platform, on
// its own page (content: src/data/love-on-life.js). Linked from the homepage NextApp showcase and
// /nextapp's Selected work.
export const metadata = loveOnLifeMetadata();

export default function Page() {
  return <LoveOnLifePage />;
}
