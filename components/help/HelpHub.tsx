"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import FeatureIcon from "@/components/ui/FeatureIcon";
import { helpApps, type HelpApp, type HelpFaq, type HelpGuide } from "@/lib/help-content";

/**
 * The help hub's list: one filter box over every guide and FAQ answer, guides grouped by app.
 * Filtering is plain substring matching on the words a rider would type ("sos", "pair",
 * "invite"); with no query everything shows, so the page works without JavaScript too.
 */
function matches(text: string, words: string[]) {
  const t = text.toLowerCase();
  return words.every((w) => t.includes(w));
}

function guideText(g: HelpGuide) {
  return [
    g.title,
    g.summary,
    ...g.keywords,
    ...g.sections.flatMap((s) => [s.heading, s.body ?? "", ...(s.steps ?? []), ...(s.tips ?? [])]),
  ].join(" ");
}

export default function HelpHub({ guides, faq }: { guides: HelpGuide[]; faq: HelpFaq[] }) {
  const [query, setQuery] = useState("");
  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);

  const shownGuides = guides.filter((g) => matches(guideText(g), words));
  const shownFaq = faq.filter((f) => matches(`${f.q} ${f.a}`, words));
  const apps = Object.keys(helpApps) as HelpApp[];

  return (
    <>
      <div className="relative mx-auto mt-8 max-w-[560px]">
        <label htmlFor="help-search" className="sr-only">
          Search the guides
        </label>
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-subtle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <input
          id="help-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: invite, SOS, pair a display…"
          className="field w-full pl-11 text-[0.92rem]"
          autoComplete="off"
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {words.length ? `${shownGuides.length} guides and ${shownFaq.length} answers match.` : ""}
      </p>

      {apps.map((app) => {
        const list = shownGuides.filter((g) => g.app === app);
        if (!list.length) return null;
        const meta = helpApps[app];
        return (
          <section key={app} aria-labelledby={`help-${app}`} className="mt-14">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent/5 text-accent">
                <FeatureIcon name={meta.icon} size={20} />
              </span>
              <div>
                <h2
                  id={`help-${app}`}
                  className="font-display text-[1.15rem] font-extrabold tracking-[-0.01em] text-foreground uppercase"
                >
                  {meta.name}
                </h2>
                <p className="text-[0.82rem] text-muted">{meta.blurb}</p>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
              {list.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/help/${g.slug}`}
                    className="card group flex h-full gap-4 p-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="mt-0.5 shrink-0 text-accent">
                      <FeatureIcon name={g.icon} size={22} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[0.95rem] font-semibold text-foreground group-hover:underline group-hover:decoration-accent/60 group-hover:underline-offset-4">
                          {g.title}
                        </span>
                        {g.status === "coming-soon" && (
                          <span className="rounded-full bg-[var(--hover-wash)] px-1.5 py-[0.1rem] text-[0.58rem] font-bold tracking-[0.1em] text-subtle uppercase">
                            Coming soon
                          </span>
                        )}
                      </span>
                      <span className="text-[0.83rem] leading-[1.6] text-muted">{g.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {shownFaq.length > 0 && (
        <section aria-labelledby="help-faq" className="mt-16">
          <h2
            id="help-faq"
            className="mb-5 font-display text-[1.15rem] font-extrabold tracking-[-0.01em] text-foreground uppercase"
          >
            Common questions
          </h2>
          <div className="flex flex-col gap-3">
            {shownFaq.map((f) => (
              <details key={f.q} className="card group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.92rem] font-semibold text-foreground">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.88rem] leading-[1.75] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {words.length > 0 && shownGuides.length === 0 && shownFaq.length === 0 && (
        <p className="mt-14 text-center text-[0.9rem] text-muted">
          Nothing matches &quot;{query}&quot;. Try another word, or write to us below.
        </p>
      )}
    </>
  );
}
