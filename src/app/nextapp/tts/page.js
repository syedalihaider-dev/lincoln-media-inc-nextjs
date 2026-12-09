import TtsPage, { ttsMetadata } from "@/components/TTS/TtsPage";

// /nextapp/tts: TTS, NextApp's first project, an IoT LED controller app, on its own page (content:
// src/data/tts.js). Linked from the homepage NextApp showcase and /nextapp's Selected work.
export const metadata = ttsMetadata();

export default function Page() {
  return <TtsPage />;
}
