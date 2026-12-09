import AthleteOpPage, { athleteOpMetadata } from "@/components/AthleteOp/AthleteOpPage";

// /nextapp/athleteop: ATHLETEOP (the AthleteOpCenter app), NextApp's third project, an athlete training
// app, on its own page (content: src/data/athleteop.js). Linked from the homepage NextApp showcase and
// /nextapp's Selected work.
export const metadata = athleteOpMetadata();

export default function Page() {
  return <AthleteOpPage />;
}
