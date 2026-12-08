import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  lead?: string;
  /** Short label above the title, shown as a small pill. */
  label?: string;
  /** Larger statement headline instead of a standard page title. */
  statement?: boolean;
};

/**
 * Page opening in the sitewide "warm editorial" style: a soft paper grid and a
 * warm glow behind a Fraunces headline, matching the home page hero.
 */
export function PageHeader({ title, lead, label, statement }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_70%_at_85%_10%,rgba(217,154,62,0.16),transparent_70%),radial-gradient(ellipse_45%_60%_at_10%_100%,rgba(194,83,43,0.08),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
      />
      <Container className="grid gap-x-6 gap-y-6 pt-14 pb-14 md:pt-20 md:pb-20 lg:grid-cols-12">
        {label ? (
          <p className="inline-flex items-center gap-2.5 justify-self-start rounded-full border border-[rgba(27,21,18,0.14)] bg-[#fffaf3] px-3.5 py-1.5 font-mono text-[0.75rem] tracking-[0.04em] text-accent lg:col-span-12">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {label}
          </p>
        ) : null}
        <h1
          className={cn(
            "text-balance wrap-break-word lg:col-span-11",
            statement
              ? "text-[clamp(2.5rem,1.3rem+4.6vw,5rem)]"
              : "text-[clamp(2.25rem,1.3rem+3.8vw,4.25rem)]",
          )}
        >
          {title}
        </h1>
        {lead ? (
          <p className="max-w-[40rem] text-[clamp(1.0625rem,0.95rem+0.4vw,1.25rem)] leading-[1.7] text-[#4a3b33] lg:col-span-8">
            {lead}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
