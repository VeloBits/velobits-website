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

  it("the phone-sized and tablet-sized displays draw the map under or beside the turn card", () => {
    render(<Revon />);
    const block = document.getElementById("companion")!;
    const labelOf = (re: RegExp) =>
      within(block)
        .getAllByRole("img")
        .find((i) => re.test(i.getAttribute("aria-label") ?? ""))!;
    const landscape = labelOf(/landscape/i);
    const portrait = labelOf(/upright/i);
    const watch = labelOf(/watch/i);
    expect(landscape.querySelector("#cd-land-map")).not.toBeNull();
    expect(portrait.querySelector("#cd-port-map")).not.toBeNull();
    expect(portrait.getAttribute("aria-label")).toMatch(/live map/);
    expect(watch.querySelector("clipPath")).toBeNull();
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
    expect(copy).toMatch(/saved places, bikes and ride history/);
    expect(copy).toMatch(/already paired with your phone needs no code/);
    expect(copy).toMatch(/already paired with your phone needs no code/);
    expect(copy).toMatch(/second confirmation/);
    expect(copy).not.toMatch(/voice|apple watch|carplay/i);
  });
});

describe("Privacy policy: companion displays", () => {
  const text = () => render(<PrivacyPage />).container.textContent ?? "";

  it("says what a display receives by screen size and what it never receives", () => {
    const t = text();
    expect(t).toContain("Companion displays (coming soon)");
    expect(t).toMatch(/next turn \(the manoeuvre, the instruction and the distance\)/);
    expect(t).toMatch(/so\s+they can draw the map/);
    expect(t).toMatch(
      /a phone-sized display that draws no\s+map shows how many riders are ahead and behind instead/
    );
    expect(t).toMatch(/Tablet-sized screens also get where\s+an alert happened/);
    expect(t).toMatch(/where an alert happened/);
    expect(t).toMatch(
      /never\s+receives your Medical ID, phone numbers, email address, account ID, sign-in details, ride\s+history, saved places or bike details/
    );
  });

  it("says a display has no account and never contacts a server", () => {
    const t = text();
    expect(t).toMatch(/has no account and never signs in: pairing takes its place/);
    expect(t).toMatch(/never contact a Velobits server/);
    expect(t).toMatch(/fetches one thing from the internet: map tiles/);
    expect(t).toMatch(/only when\s+the device has a connection/);
    expect(t).toMatch(/OpenStreetMap tile provider/);
    expect(t).toMatch(/sees the device.s IP\s+address and which tiles it asks for/);
    expect(t).toMatch(/phone passes the tiles on over a private Wi-Fi link/);
    expect(t).toMatch(/the display contacts nobody/);
    expect(t).toMatch(/watch app fetches nothing from the internet/);
    expect(t).not.toMatch(/or any other\s+server/);
    expect(t).toMatch(/Wearable Data Layer/);
    expect(t).toMatch(/A watch is not paired inside Revon/);
    expect(t).toMatch(/used as it is, with no code/);
    expect(t).toMatch(/lists it under Connected devices\s+by itself/);
    expect(t).toMatch(/Revon stores nothing about it/);
    expect(t).toMatch(/map on a display is always OpenStreetMap/);
    expect(t).toMatch(/Google.s map is never shown on a\s+display/);
    expect(t).toMatch(/A watch is not paired inside Revon/);
    expect(t).toMatch(/used as it is, with no code/);
    expect(t).toMatch(/lists it under Connected devices\s+by itself/);
    expect(t).toMatch(/Revon stores nothing about it/);
    expect(t).toMatch(/map on a display is always OpenStreetMap/);
    expect(t).toMatch(/Google.s map is never shown on a\s+display/);
    expect(t).toMatch(/Google services and follow\s+Google/);
    expect(t).toMatch(/Android Auto is the Revon phone app\s+drawn on your car or bike screen/);
  });

  it("covers what a display and the phone keep, the commands and how to remove a pairing", () => {
    const t = text();
    expect(t).toMatch(/secure storage/);
    expect(t).toMatch(/held in memory only/);
    expect(t).toMatch(/keeps no ride log/);
    expect(t).toMatch(/not on your account or on a server/);
    expect(t).toMatch(/second confirmation by touch or a button, never by voice alone/);
    expect(t).toMatch(/opens your phone.s SOS screen/);
    expect(t).toMatch(/turn commands from displays off on your phone/);
    expect(t).toMatch(/Logout on the display/);
  });

  it("describes voice commands as coming, on the device only", () => {
    const t = text();
    expect(t).toContain("Voice commands (coming soon)");
    expect(t).toMatch(/Android and iOS, but not on watches/);
    expect(t).toMatch(/only while you hold or tap the talk button/);
    expect(t).toMatch(/refuses network recognition/);
    expect(t).toMatch(/Audio is not recorded, stored or sent anywhere/);
    expect(t).toMatch(/only the recognised command goes to your phone/);
  });

  it("lists the permissions as expected rather than final, and no location for the companion", () => {
    const t = text();
    expect(t).toContain("Permissions we expect");
    expect(t).toMatch(/Nearby devices \(Bluetooth scan and connect\)/);
    expect(t).toMatch(/connected-device\s+foreground service/);
    expect(t).toMatch(/asks for no location, contacts, storage or camera access/);
    expect(t).toMatch(/internet only for map tiles and Wi-Fi to join/);
    expect(t).toMatch(/This is the list\s+we expect today/);
    expect(t).not.toMatch(/Apple Watch|Live Activity/);
  });

  it("records the pairing in the collection table, retention and the store summary", () => {
    const t = text();
    expect(t).toContain("Paired displays (coming soon)");
    expect(t).toMatch(/not on your account and not on our servers/);
    expect(t).toContain("Paired displays:");
    expect(t).toContain("Nearby devices (coming soon)");
    expect(t).toContain("Voice commands (coming soon)");
    expect(t).toMatch(/companion apps for displays have none of these in this release/);
  });

  it("states the background location rule for solo rides only while a display is connected", () => {
    const t = text();
    expect(t).toMatch(/so does a solo ride while a companion display is connected/);
    expect(t).toMatch(/A solo ride without a display does not use background location/);
  });

  it("keeps the section numbers its cross references use", () => {
    const { container } = render(<PrivacyPage />);
    const heading = (id: string) =>
      container.querySelector(`#${id} h2`)?.textContent?.slice(0, 2) ?? "";
    expect(heading("who-sees-what")).toBe("04");
    expect(heading("sharing")).toBe("05");
    expect(heading("retention")).toBe("07");
    expect(heading("delete-account")).toBe("09");
    expect(heading("other-policies")).toBe("11");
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
