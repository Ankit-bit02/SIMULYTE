import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <main className="band bg-night text-center text-night-ink">
      <div className="wrap max-w-[640px] py-16">
        <p className="font-display text-[96px] font-extrabold leading-none text-cyan">404</p>
        <h1 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold">This page does not exist.</h1>
        <p className="mt-3 text-night-mute">The link may be old, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="light">Go to home</ButtonLink>
          <ButtonLink href="/resources" variant="outlineDark">Browse resources</ButtonLink>
        </div>
      </div>
    </main>
  );
}