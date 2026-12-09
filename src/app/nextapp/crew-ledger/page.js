import CrewLedgerPage, { crewLedgerMetadata } from "@/components/CrewLedger/CrewLedgerPage";

// /nextapp/crew-ledger: CREW LEDGER, NextApp's fifth project, on its own page (content:
// src/data/crew-ledger.js). Linked from the homepage NextApp showcase and /nextapp's Selected work.
export const metadata = crewLedgerMetadata();

export default function Page() {
  return <CrewLedgerPage />;
}
