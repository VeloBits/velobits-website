import type { Metadata } from "next";
import Link from "next/link";
import HelpHub from "@/components/help/HelpHub";
import { brand } from "@/lib/site-content";
import { helpFaq, helpGuides } from "@/lib/help-content";
import { CONTAINER } from "@/lib/ui-classes";

export const metadata: Metadata = {
  title: "Help and guides | Velobits",
  description:
    "Guides for Revon, the group motorcycle ride app, and RevonCompanion, its second screen: getting started, group rides, SOS, pairing a display and more.",
  alternates: { canonical: `${brand.domain}/help` },
  robots: { index: true, follow: true },
};

export default function HelpPage() {
  return (
    <div className={`${CONTAINER} legal-doc pt-[8rem] pb-24`}>
      <div className="mx-auto max-w-[880px]">
        <header className="text-center">
          <p className="label-mono mb-4 text-accent">Help · Guides</p>
          <h1 className="font-display text-[clamp(2rem,6vw,3.4rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-foreground uppercase">
            How can we help?
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] text-[0.95rem] leading-[1.8] text-muted">
            Step-by-step guides for Revon and RevonCompanion. Revon is coming soon to Android and
            iOS, so these guides show how it works ahead of the release.
          </p>
        </header>

        <HelpHub guides={helpGuides} faq={helpFaq} />

        <section className="card mt-16 flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="text-[1rem] font-semibold text-foreground">Still stuck?</h2>
            <p className="mt-1 text-[0.86rem] text-muted">
              Write to us and a person will answer. Include your phone model and what you tried.
            </p>
          </div>
          <a
            href={`mailto:${brand.contactEmail}?subject=${encodeURIComponent("Help with Revon")}`}
            className="btn btn-primary text-[0.85rem]"
          >
            Email {brand.contactEmail}
          </a>
        </section>

        <p className="mt-6 text-center text-[0.8rem] text-subtle">
          Privacy and terms:{" "}
          <Link href="/app/revon/privacy" className="underline underline-offset-4">
            Revon
          </Link>{" "}
          ·{" "}
          <Link href="/app/revon-companion/privacy" className="underline underline-offset-4">
            RevonCompanion
          </Link>{" "}
          ·{" "}
          <Link href="/app/revon/delete-account" className="underline underline-offset-4">
            Delete your account
          </Link>
        </p>
      </div>
    </div>
  );
}
