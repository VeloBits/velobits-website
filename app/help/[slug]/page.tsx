import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FeatureIcon from "@/components/ui/FeatureIcon";
import { brand } from "@/lib/site-content";
import { getGuide, helpApps, helpGuides } from "@/lib/help-content";
import { CONTAINER } from "@/lib/ui-classes";

export function generateStaticParams() {
  return helpGuides.map((g) => ({ slug: g.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: `${g.title} | ${helpApps[g.app].name} help | Velobits`,
    description: g.summary,
    alternates: { canonical: `${brand.domain}/help/${g.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function HelpGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const app = helpApps[g.app];
  const related = (g.related ?? []).map(getGuide).filter((r) => r !== undefined);

  return (
    <div className={`${CONTAINER} legal-doc pt-[8rem] pb-24`}>
      <article className="mx-auto max-w-[760px]">
        <nav aria-label="Breadcrumb" className="label-mono mb-5 text-subtle">
          <Link href="/help" className="no-underline hover:text-foreground">
            Help
          </Link>
          <span aria-hidden="true"> · </span>
          <span className="text-accent">{app.name}</span>
        </nav>

        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent/5 text-accent">
            <FeatureIcon name={g.icon} size={24} />
          </span>
          <div>
            <h1 className="font-display text-[clamp(1.7rem,5vw,2.6rem)] leading-[1] font-extrabold tracking-[-0.02em] text-foreground uppercase">
              {g.title}
            </h1>
            <p className="mt-3 text-[0.95rem] leading-[1.75] text-muted">{g.summary}</p>
          </div>
        </div>

        {g.status === "coming-soon" && (
          <p className="card mt-6 p-4 text-[0.85rem] leading-[1.7] text-muted">
            <strong className="text-foreground">Coming soon.</strong> This feature is not in a
            released version yet. The guide shows how it works, and it will be updated when it
            ships.
          </p>
        )}

        <div className="mt-10 flex flex-col gap-10">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="mb-3 font-display text-[1.05rem] font-extrabold tracking-[-0.01em] text-foreground uppercase">
                {s.heading}
              </h2>
              {s.body && <p className="mb-3 text-[0.92rem] leading-[1.8] text-muted">{s.body}</p>}
              {s.steps && (
                <ol className="flex flex-col gap-3">
                  {s.steps.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.1rem] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-dim)] text-[0.75rem] font-bold text-accent"
                      >
                        {i + 1}
                      </span>
                      <span className="text-[0.92rem] leading-[1.75] text-muted">{step}</span>
                    </li>
                  ))}
                </ol>
              )}
              {s.tips && (
                <ul className="mt-4 flex flex-col gap-2 rounded-[12px] border border-border-subtle bg-card-alt p-4">
                  {s.tips.map((tip) => (
                    <li key={tip} className="flex gap-2 text-[0.86rem] leading-[1.7] text-muted">
                      <span aria-hidden="true" className="text-accent">
                        +
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.links && (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[0.88rem] font-medium text-foreground underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-border-subtle pt-8">
            <h2 className="label-mono mb-4 text-subtle">Related guides</h2>
            <ul className="flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/help/${r.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-card px-3 py-1.5 text-[0.82rem] font-medium text-foreground no-underline hover:border-accent/50"
                  >
                    <span className="text-accent">
                      <FeatureIcon name={r.icon} size={14} />
                    </span>
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6 text-[0.85rem]">
          <Link href="/help" className="text-muted no-underline hover:text-foreground">
            ← All guides
          </Link>
          <a
            href={`mailto:${brand.contactEmail}?subject=${encodeURIComponent(`Help: ${g.title}`)}`}
            className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
          >
            Still stuck? Email us
          </a>
        </div>
      </article>
    </div>
  );
}
