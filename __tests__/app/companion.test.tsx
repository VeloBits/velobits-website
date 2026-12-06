import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Revon from "@/components/sections/Revon";
import PrivacyPage from "../../app/app/revon/privacy/page";
import TermsPage from "../../app/app/revon/terms/page";
import { revonCompanion } from "@/lib/site-content";

describe("Revon section: companion displays block", () => {
  it("has the four device illustrations, each described for assistive tech", () => {
    render(<Revon />);
    const block = document.getElementById("companion")!;
    const images = within(block).getAllByRole("img");
    expect(images).toHaveLength(4);
    const labels = images.map((i) => i.getAttribute("aria-label") ?? "");
    expect(labels.some((l) => /landscape/i.test(l))).toBe(true);
    expect(labels.some((l) => /upright/i.test(l))).toBe(true);
    expect(labels.some((l) => /watch/i.test(l))).toBe(true);
    expect(labels.some((l) => /Android Auto/i.test(l))).toBe(true);
  });

  it("every illustration shows a next-turn card and an alert", () => {
    render(<Revon />);
    const block = document.getElementById("companion")!;
    for (const svg of within(block).getAllByRole("img")) {
      expect(svg.textContent).toMatch(/400 m/);
      expect(svg.textContent).toMatch(/HEADS UP|HAZARD|FUEL STOP|SOS/);
    }
  });

  it("is worded as coming soon, with titles and copy for every device", () => {
    render(<Revon />);
    expect(screen.getByText(revonCompanion.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: revonCompanion.title })).toBeInTheDocument();
    for (const d of revonCompanion.devices) {
      expect(screen.getByRole("heading", { name: d.title })).toBeInTheDocument();
      expect(screen.getByText(d.body)).toBeInTheDocument();
    }
    expect(revonCompanion.eyebrow).toMatch(/coming soon/i);
  });

  it("keeps engineering detail off the marketing page", () => {
    render(<Revon />);
    const text = document.getElementById("companion")!.textContent ?? "";
    expect(text).not.toMatch(/ECDH|AES|GATT|protocol|firebase|expo|react native/i);
  });

  it("does not promise anything the policy does not", () => {
    const copy = JSON.stringify(revonCompanion);
    expect(copy).toMatch(/never sent to it/);
    expect(copy).toMatch(/second confirmation/);
    expect(copy).not.toMatch(/voice|apple watch|carplay/i);
  });
});

describe("Privacy policy: companion displays", () => {
  const text = () => render(<PrivacyPage />).container.textContent ?? "";

  it("says what a display receives and what it never receives", () => {
    const t = text();
    expect(t).toContain("Companion displays (coming soon)");
    expect(t).toMatch(/next turn, the destination name/);
    expect(t).toMatch(/Large screens add your position and heading/);
    expect(t).toMatch(
      /never\s+receives your Medical ID, phone numbers, email address, account ID, sign-in details or ride\s+history/
    );
  });

  it("says a display has no account and does not contact a server itself", () => {
    const t = text();
    expect(t).toMatch(
      /has no account, never signs in, and does not contact Velobits or any other\s+server itself/
    );
    expect(t).toMatch(/Wearable Data Layer/);
    expect(t).toMatch(/Google services and follow Google/);
  });

  it("covers what a display keeps, its commands and how to remove a pairing", () => {
    const t = text();
    expect(t).toMatch(/held in memory only/);
    expect(t).toMatch(/keeps no ride log/);
    expect(t).toMatch(/second confirmation by touch or button/);
    expect(t).toMatch(/turn display commands off on your phone/);
    expect(t).toMatch(/Logout on the display/);
  });

  it("records the pairing in the collection table, retention and the store summary", () => {
    const t = text();
    expect(t).toContain("Paired displays (coming soon)");
    expect(t).toMatch(/not on your account and not on our servers/);
    expect(t).toContain("Paired displays:");
    expect(t).toContain("Nearby devices (coming soon)");
    expect(t).toMatch(/companion apps for displays have none of these in this release/);
  });

  it("states the background location rule for solo rides only while a display is connected", () => {
    expect(text()).toMatch(/so does a solo ride while a companion display is connected/);
  });

  it("keeps the section numbers its cross references use, and does not claim voice or permissions", () => {
    const { container } = render(<PrivacyPage />);
    const heading = (id: string) =>
      container.querySelector(`#${id} h2`)?.textContent?.slice(0, 2) ?? "";
    expect(heading("who-sees-what")).toBe("04");
    expect(heading("sharing")).toBe("05");
    expect(heading("retention")).toBe("07");
    expect(heading("delete-account")).toBe("09");
    expect(heading("other-policies")).toBe("11");
    const t = container.textContent ?? "";
    expect(t).not.toMatch(/voice command|speech recognition|microphone permission/i);
  });
});

describe("Terms: companion displays", () => {
  it("says a display is a second screen, not a safety device", () => {
    const { container } = render(<TermsPage />);
    const t = container.textContent ?? "";
    expect(t).toMatch(/Companion displays are a second screen, not a safety device/);
    expect(t).toMatch(/keep your attention on the road/);
    expect(t).toMatch(/second confirmation/);
  });
});
