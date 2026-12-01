import { ButtonLink } from "./ButtonLink";
import { h2 } from "@/lib/ui";

export function CtaPanel({
  title = "See it on your own model.",
  text = "A 30-minute walkthrough with our team.",
  children,
}: {
  title?: string;
  text?: string;
  children?: React.ReactNode; // custom buttons; defaults to demo + contact
}) {
  return (
    <section className="shell py-24">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[20px] bg-tint px-8 py-12 md:px-14 md:py-16">
        <div className="max-w-[560px]">
          <h2 className={h2}>{title}</h2>
          <p className="mt-3 text-body">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {children ?? (
            <>
              <ButtonLink href="/contact?tab=demo">Request a demo</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Contact sales</ButtonLink>
            </>
          )}
        </div>
      </div>
    </section>
  );
}