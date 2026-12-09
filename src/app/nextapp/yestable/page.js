import YesTablePage, { yesTableMetadata } from "@/components/YesTable/YesTablePage";

// /nextapp/yestable: YESTABLE, NextApp's fourth project, an event management and guest intelligence app,
// on its own page (content: src/data/yestable.js). Linked from the homepage NextApp showcase and
// /nextapp's Selected work.
export const metadata = yesTableMetadata();

export default function Page() {
  return <YesTablePage />;
}
