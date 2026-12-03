import { notFound } from "next/navigation";
import LaunchPage, { launchMetadata } from "@/components/Launches/LaunchPage";
import { SYBRID_LAUNCHES, getLaunch } from "@/data/sybrid";

// One page per Sybrid launch (src/data/sybrid.js): /launches/syvox, /syhox, /sydesk, /syforce, /syshield
export const dynamicParams = false;
export function generateStaticParams() {
  return SYBRID_LAUNCHES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const launch = getLaunch((await params).slug);
  return launch ? launchMetadata(launch) : {};
}

export default async function Page({ params }) {
  const launch = getLaunch((await params).slug);
  if (!launch) notFound();
  return <LaunchPage launch={launch} />;
}
