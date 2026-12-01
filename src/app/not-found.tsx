import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm text-accent">Error 404</p>
      <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[44px]">This page does not exist.</h1>
      <p className="mt-4 max-w-[44ch] text-body">The link may be old, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go to home</ButtonLink>
        <ButtonLink href="/resources" variant="secondary">Browse resources</ButtonLink>
      </div>
    </section>
  );
}