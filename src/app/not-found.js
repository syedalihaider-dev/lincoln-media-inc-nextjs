import PageShell from "@/components/Common/PageShell";
import Button from "@/components/Common/Button";
import { StartButton } from "@/components/Common/CtaButtons";
import s from "./not-found.module.css";

// Every unknown URL: the site's own frame (header, footer, chat) and a way back in, with a real 404 status.
export const metadata = {
  title: { absolute: "Page not found — The Lincoln Media" },
  description: "The page you were looking for isn't here. Head back to the homepage, browse our services or start a project.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageShell>
      <section className={s.wrap} aria-labelledby="nf-title">
        <p className={s.code} aria-hidden="true">404</p>
        <p className={s.kicker}>Page not found</p>
        <h1 id="nf-title" className={s.title}>This page has moved, or never existed.</h1>
        <p className={s.lead}>The link may be out of date. Everything we do is one step away.</p>
        <div className={s.acts}>
          <Button href="/" icon="right">Back to the homepage</Button>
          <Button href="/services" variant="outline" icon="right">Explore services</Button>
          <StartButton variant="text">Start a project</StartButton>
        </div>
      </section>
    </PageShell>
  );
}
