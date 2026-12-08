import CanvasDigitalPage, { canvasMetadata } from "@/components/CanvasDigital/CanvasDigitalPage";

// /canvas-digital — the Canvas Digital company page (content: src/data/canvas-digital.js). Reached from the
// homepage "Three companies. One ecosystem." chapter; indexable like every other page.
export const metadata = canvasMetadata();

export default function Page() {
  return <CanvasDigitalPage />;
}
