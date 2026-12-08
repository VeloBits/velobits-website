import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PrivacyPage, { metadata as privacyMeta } from "../../app/app/revon-companion/privacy/page";
import TermsPage, { metadata as termsMeta } from "../../app/app/revon-companion/terms/page";
import sitemap from "../../app/sitemap";
import nextConfig from "../../next.config";

describe("RevonCompanion privacy policy", () => {
  const text = () => render(<PrivacyPage />).container.textContent ?? "";

  it("has a title and a canonical URL on the public domain", () => {
    expect(privacyMeta.title).toMatch(/RevonCompanion Privacy Policy/);
    expect(privacyMeta.alternates?.canonical).toBe(
      "https://velobits.dev/app/revon-companion/privacy"
    );
  });

  it("renders a single h1, a date and a table of contents", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1, name: /Privacy Policy/i })).toBeInTheDocument();
    expect(screen.getByText(/Last updated/i)).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /On this page/i })).toBeInTheDocument();
  });

  it("has a section for each platform, with iOS and Apple Watch marked as planned", () => {
    const { container } = render(<PrivacyPage />);
    const title = (id: string) => container.querySelector(`#${id} h2`)?.textContent ?? "";
    expect(title("android")).toContain("Android");
    expect(title("ios")).toContain("iOS (planned)");
    expect(title("wear-os")).toContain("Wear OS");
    expect(title("apple-watch")).toContain("Apple Watch (planned)");
    const t = container.textContent ?? "";
    expect(t).toContain("RevonCompanion for iOS is not available yet");
    expect(t).toContain("There is no RevonCompanion app for Apple Watch");
  });

  it("says there is no account, no server, no analytics and no advertising", () => {
    const t = text();
    expect(t).toContain("has no account and you never sign in to it");
    expect(t).toContain("never contacts a Velobits server");
    expect(t).toContain("no advertising, analytics or crash-reporting software");
  });

  it("names the permissions, the map tile provider and what a display never receives", () => {
    const t = text();
    for (const needle of [
      "Nearby devices (Bluetooth advertise and connect)",
      "it never scans for other devices",
      "asks for no location, contacts, storage or camera permission",
      "Internet access and network state",
      "tiles.openfreemap.org",
      "IP address and which tiles it asks for",
      "Wearable Data Layer",
      "AES-256-GCM",
      "never receives your Medical ID",
    ]) {
      expect(t).toContain(needle);
    }
  });

  it("covers Cast, the invite on a watch and an SOS started on a display", () => {
    const t = text();
    expect(t).toContain("only after you tap Cast in Revon and pick that display");
    expect(t).toContain("one device at a time");
    expect(t).toContain("gets nothing of the ride");
    expect(t).toContain("the ride code and its join link");
    expect(t).toContain("removed from the watch when you close the invite");
    expect(t).toContain("Tap three times quickly");
    expect(t).toContain("five second countdown");
    expect(t).toContain("Cancel stops the countdown and sends nothing more");
    expect(t).toMatch(/not on a button and not on an alert/);
    expect(t).toMatch(/only closes that alert/);
    expect(t).toMatch(
      /Firebase.s core library, but no Firebase product: no Analytics, no Crashlytics/
    );
    expect(t).toMatch(/core library by itself collects nothing and contacts nobody/);
    expect(t).toMatch(/The Wear OS app has no Firebase in it/);
    expect(t).toMatch(/Internet access, network state and Wi-Fi state/);
    expect(t).toMatch(/Biometric and fingerprint/);
    expect(t).toMatch(/the older Bluetooth and Bluetooth admin permissions stand in for it/);
    expect(t).toMatch(/Only Nearby devices makes the system ask you anything/);
    expect(t).toMatch(/When it starts, the display asks your phone whether an SOS can be sent/);
    expect(t).toMatch(/only then is the SOS raised on your phone/);
    expect(t).toContain("never from voice");
    expect(t).not.toContain("read-only");
    expect(t).toContain("Voice commands are planned and are not in this version");
  });

  it("says how to remove everything", () => {
    const { container } = render(<PrivacyPage />);
    const remove = container.querySelector("#remove")?.textContent ?? "";
    expect(remove).toContain("Logout");
    expect(remove).toContain("Remove device");
    expect(remove).toContain("Uninstall");
  });

  it("keeps the section numbers its cross references use", () => {
    const { container } = render(<PrivacyPage />);
    const number = (id: string) =>
      container.querySelector(`#${id} h2`)?.textContent?.slice(0, 2) ?? "";
    expect(number("what-it-receives")).toBe("02");
    expect(number("what-leaves")).toBe("03");
    expect(number("what-is-stored")).toBe("04");
    expect(number("wear-os")).toBe("07");
    expect(number("link")).toBe("09");
    expect(number("sharing")).toBe("10");
    expect(number("remove")).toBe("11");
  });

  it("points to the Revon policy and gives a way to reach us", () => {
    render(<PrivacyPage />);
    expect(screen.getAllByRole("link", { name: "Revon Privacy Policy" })[0]).toHaveAttribute(
      "href",
      "/app/revon/privacy"
    );
    expect(screen.getAllByRole("link", { name: "support@velobits.dev" })[0]).toHaveAttribute(
      "href",
      "mailto:support@velobits.dev"
    );
  });
});

describe("RevonCompanion terms of service", () => {
  it("has a title and a canonical URL on the public domain", () => {
    expect(termsMeta.title).toMatch(/RevonCompanion Terms of Service/);
    expect(termsMeta.alternates?.canonical).toBe("https://velobits.dev/app/revon-companion/terms");
  });

  it("renders a single h1 and links to its privacy policy", () => {
    render(<TermsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Terms of Service/i })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Privacy Policy/i })[0]).toHaveAttribute(
      "href",
      "/app/revon-companion/privacy"
    );
  });

  it("says a display is an aid, not a safety device, and not an emergency service", () => {
    const { container } = render(<TermsPage />);
    const t = container.textContent ?? "";
    expect(t).toContain("It is an aid, not a safety device");
    expect(t).toContain("Do not operate a display or a watch while you are moving");
    expect(t).toMatch(/SOS is not an emergency service/i);
    expect(t).toContain("three quick taps and a five second countdown that you can cancel");
    expect(t).not.toContain("cannot raise an SOS");
  });
});

describe("RevonCompanion legal pages on the site", () => {
  it("are in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://velobits.dev/app/revon-companion/privacy");
    expect(urls).toContain("https://velobits.dev/app/revon-companion/terms");
  });

  it("may be framed, like the other legal pages", async () => {
    const headers = await nextConfig.headers!();
    const sources = headers.map((h) => h.source);
    const i = sources.indexOf("/app/revon-companion/:path*");
    expect(i).toBeGreaterThan(sources.indexOf("/(.*)"));
    expect(headers[i].headers[0].value).toBe("frame-ancestors *");
  });
});
