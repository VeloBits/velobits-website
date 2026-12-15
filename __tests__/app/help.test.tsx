import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HelpPage, { metadata as hubMeta } from "../../app/help/page";
import HelpGuidePage, { generateStaticParams } from "../../app/help/[slug]/page";
import sitemap from "../../app/sitemap";
import { getGuide, helpApps, helpFaq, helpGuides } from "@/lib/help-content";
import { navLinks } from "@/lib/site-content";

const renderGuide = async (slug: string) =>
  render(await HelpGuidePage({ params: Promise.resolve({ slug }) }));

describe("help content", () => {
  it("has unique slugs, and every related guide exists", () => {
    const slugs = helpGuides.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const g of helpGuides) {
      for (const r of g.related ?? []) expect(getGuide(r), `${g.slug} -> ${r}`).toBeDefined();
      expect(g.sections.length).toBeGreaterThan(0);
    }
  });

  it("covers both apps, and marks the companion guides coming soon", () => {
    expect(helpGuides.filter((g) => g.app === "revon").length).toBeGreaterThan(5);
    const companion = helpGuides.filter((g) => g.app === "companion");
    expect(companion.length).toBeGreaterThan(2);
    expect(companion.every((g) => g.status === "coming-soon")).toBe(true);
    expect(Object.keys(helpApps)).toEqual(["revon", "companion"]);
  });

  it("links only to pages that exist on this site", () => {
    const known = new Set([
      "/app/revon/delete-account",
      "/app/revon/privacy",
      "/app/revon/terms",
      "/app/revon-companion/privacy",
      "/app/revon-companion/terms",
    ]);
    for (const g of helpGuides)
      for (const s of g.sections) for (const l of s.links ?? []) expect(known).toContain(l.href);
  });

  it("does not present planned features as guides", () => {
    const titles = helpGuides.map((g) => g.title).join(" ");
    expect(titles).not.toMatch(/Android Auto|Apple Watch|voice/i);
    const faq = helpFaq.map((f) => f.a).join(" ");
    expect(faq).toMatch(
      /Apple Watch, Android Auto and voice commands on RevonCompanion are planned/
    );
  });

  it("follows the app on the points the old wiki got wrong", () => {
    const text = JSON.stringify(helpGuides);
    expect(text).toContain("Start group ride");
    expect(text).toMatch(/Only the host can set a regroup point, lock the ride and end it/);
    expect(text).toMatch(/Closing the SOS screen only hides it/);
    expect(text).not.toMatch(/revon:\/\//);
  });
});

describe("help hub", () => {
  it("is at /help, indexed, and lists every guide grouped by app", () => {
    expect(hubMeta.alternates?.canonical).toBe("https://velobits.dev/help");
    render(<HelpPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/How can we help/i);
    for (const app of Object.values(helpApps))
      expect(screen.getByRole("heading", { name: app.name })).toBeInTheDocument();
    for (const g of helpGuides)
      expect(screen.getByRole("link", { name: new RegExp(g.title) })).toHaveAttribute(
        "href",
        `/help/${g.slug}`
      );
  });

  it("filters guides and answers as you type", () => {
    render(<HelpPage />);
    const search = screen.getByRole("searchbox", { name: /Search the guides/i });
    fireEvent.change(search, { target: { value: "qr" } });
    expect(screen.getByRole("link", { name: /Join a ride/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Medical ID and emergency contacts/ })).toBeNull();

    fireEvent.change(search, { target: { value: "zzqq" } });
    expect(screen.getByText(/Nothing matches/)).toBeInTheDocument();
  });

  it("answers common questions and offers a way to write to us", () => {
    render(<HelpPage />);
    expect(screen.getByText(helpFaq[0].q)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Email support@velobits.dev/ })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:support@velobits\.dev/)
    );
  });
});

describe("guide pages", () => {
  it("are generated for every guide", () => {
    expect(generateStaticParams()).toEqual(helpGuides.map((g) => ({ slug: g.slug })));
  });

  it("show numbered steps, tips and related guides", async () => {
    await renderGuide("join-a-ride");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Join a ride");
    expect(screen.getByText(/Tap "Join ride"/)).toBeInTheDocument();
    const related = screen.getByRole("heading", { name: /Related guides/ }).parentElement!;
    expect(within(related).getByRole("link", { name: /Start a group ride/ })).toHaveAttribute(
      "href",
      "/help/group-ride"
    );
    expect(screen.queryByText(/Coming soon\./)).toBeNull();
  });

  it("says coming soon on a companion guide", async () => {
    await renderGuide("cast");
    expect(screen.getByText(/Coming soon\./)).toBeInTheDocument();
  });

  it("renders a section's links", async () => {
    await renderGuide("delete-account");
    expect(screen.getByRole("link", { name: "Revon account deletion page" })).toHaveAttribute(
      "href",
      "/app/revon/delete-account"
    );
  });
});

describe("findable from the rest of the site", () => {
  it("is in the navbar links and the sitemap", () => {
    expect(navLinks.find((l) => l.label === "Help")?.href).toBe("/help");
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://velobits.dev/help");
    for (const g of helpGuides) expect(urls).toContain(`https://velobits.dev/help/${g.slug}`);
  });
});
