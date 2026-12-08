import { fireEvent, render, screen, within } from "@testing-library/react";
import { act } from "react";
import { describe, it, expect, vi } from "vitest";
import Revon from "@/components/sections/Revon";
import PrivacyPage from "../../app/app/revon/privacy/page";
import TermsPage from "../../app/app/revon/terms/page";
import { revonCompanion } from "@/lib/site-content";

const block = () => document.getElementById("companion")!;
const stage = () => document.getElementById("cmp-stage")!;

describe("Revon section: companion displays", () => {
  it("says coming soon and names the RevonCompanion app", () => {
    render(<Revon />);
    expect(screen.getByText(revonCompanion.eyebrow)).toBeInTheDocument();
    expect(revonCompanion.eyebrow).toMatch(/coming soon/i);
    expect(revonCompanion.eyebrow).toMatch(/RevonCompanion/);
    expect(revonCompanion.lede).toMatch(/RevonCompanion turns a spare phone or tablet/);
    expect(screen.getByRole("heading", { name: revonCompanion.title })).toBeInTheDocument();
  });

  it("lists the platforms, with Apple Watch marked as later", () => {
    render(<Revon />);
    const list = within(block()).getByRole("list", { name: "Platforms" });
    const items = within(list)
      .getAllByRole("listitem")
      .map((li) => li.textContent);
    expect(items).toEqual(["Android", "iOS", "Wear OS", "Android Auto", "Apple WatchLater"]);
  });

  it("shows one display beside a host phone, not four separate cards", () => {
    render(<Revon />);
    expect(stage().getAttribute("data-device")).toBe("bike-landscape");
    expect(within(stage()).getByText(/Your phone runs the ride/)).toBeInTheDocument();
    // The host phone illustration plus the one display: two pictures, not five.
    const pictures = within(stage()).getAllByRole("img");
    expect(pictures).toHaveLength(2);
    expect(pictures[1].getAttribute("aria-label")).toMatch(/tablet/i);
  });

  it("has one tab per device and switches the display from them", () => {
    render(<Revon />);
    const tabs = within(block()).getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual(revonCompanion.devices.map((d) => d.title));
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    fireEvent.click(screen.getByRole("tab", { name: /Wear OS watch/i }));
    expect(stage().getAttribute("data-device")).toBe("watch");
    expect(screen.getByRole("tab", { name: /Wear OS watch/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    const display = within(stage()).getAllByRole("img")[1];
    expect(display.getAttribute("aria-label")).toMatch(/Wear OS watch: the live map/);

    fireEvent.click(screen.getByRole("tab", { name: /Android Auto/i }));
    expect(stage().getAttribute("data-device")).toBe("auto");
    expect(stage().querySelector(".cmp-banner")?.textContent).toMatch(/^SOS/);
  });

  it("switches device on its own every 2.8 seconds while on screen", () => {
    vi.useFakeTimers();
    try {
      render(<Revon />);
      // The test IntersectionObserver reports "on screen" on a zero-delay timer: let it land.
      act(() => {
        vi.advanceTimersByTime(0);
      });
      expect(stage().getAttribute("data-device")).toBe("bike-landscape");
      act(() => {
        vi.advanceTimersByTime(2700);
      });
      expect(stage().getAttribute("data-device")).toBe("bike-landscape");
      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(stage().getAttribute("data-device")).toBe("bike-portrait");
      act(() => {
        vi.advanceTimersByTime(2800);
      });
      expect(stage().getAttribute("data-device")).toBe("watch");
    } finally {
      vi.useRealTimers();
    }
  });

  it("moves between tabs with the arrow keys", () => {
    render(<Revon />);
    const first = screen.getByRole("tab", { name: /Bike tablet/i });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(stage().getAttribute("data-device")).toBe("bike-portrait");
    fireEvent.keyDown(document.activeElement!, { key: "ArrowLeft" });
    expect(stage().getAttribute("data-device")).toBe("bike-landscape");
  });

  it("keeps the same map under every device, including the watch", () => {
    render(<Revon />);
    for (const d of revonCompanion.devices) {
      fireEvent.click(screen.getByRole("tab", { name: d.title }));
      expect(stage().querySelectorAll(".cmp-map")).toHaveLength(1);
      expect(stage().querySelector(".cmp-map-route")).not.toBeNull();
      expect(within(stage()).getByText("400 m")).toBeInTheDocument();
    }
  });

  it("keeps engineering detail and unreleased promises off the page", () => {
    render(<Revon />);
    const text = block().textContent ?? "";
    expect(text).not.toMatch(/ECDH|AES|GATT|protocol|firebase|expo|react native/i);
    const copy = JSON.stringify(revonCompanion);
    expect(copy).toMatch(/never sent to it/);
    expect(copy).toMatch(/saved places, bikes and ride history/);
    expect(copy).toMatch(/already paired with your phone needs no code/);
    expect(copy).not.toMatch(/voice|carplay/i);
  });
});

describe("Privacy policy: companion displays", () => {
  const text = () => render(<PrivacyPage />).container.textContent ?? "";

  it("says what a display receives by screen size and what it never receives", () => {
    const t = text();
    expect(t).toContain("Companion displays (coming soon)");
    expect(t).toMatch(/RevonCompanion app on a spare phone or tablet/);
    expect(t).toMatch(/next turn \(the manoeuvre, the instruction and the\s+distance\)/);
    expect(t).toMatch(/To draw the map, displays also get your position and heading/);
    expect(t).toMatch(/Phone-sized and\s+larger screens add the turn after and your speed/);
    expect(t).toMatch(/a phone-sized display that draws no\s+map shows how many riders/);
    expect(t).toMatch(/Any display that draws the map also gets where an alert happened/);
    expect(t).not.toMatch(/Tablet-sized screens also get where/);
    expect(t).toMatch(
      /never receives your Medical ID, phone numbers,\s+email address, account ID, sign-in details, ride history, saved places or bike details/
    );
  });

  it("explains servers, map tiles, transports and pairing", () => {
    const t = text();
    expect(t).toMatch(/has no account and never signs in: pairing takes its place/);
    expect(t).toMatch(/never contact a Velobits server/);
    expect(t).toMatch(/The one thing they fetch from the internet is map tiles/);
    expect(t).toMatch(/sees the device.s IP\s+address and which tiles it asks for/);
    expect(t).toMatch(/private Wi-Fi link/);
    expect(t).toMatch(/the display contacts nobody/);
    expect(t).toMatch(/watch app fetches map tiles in the same way/);
    expect(t).not.toMatch(/watch app fetches nothing/);
    expect(t).toMatch(/A watch is not paired inside Revon/);
    expect(t).toMatch(/Revon stores nothing about it/);
    expect(t).toMatch(/Google services and follow Google/);
    expect(t).toMatch(/map\s+on a display is always OpenStreetMap/);
  });

  it("covers storage, commands, voice and the expected permissions", () => {
    const t = text();
    expect(t).toMatch(/secure storage/);
    expect(t).toMatch(/held in memory only/);
    expect(t).toMatch(/second confirmation by touch or a button, never by voice alone/);
    expect(t).toMatch(/opens your phone.s SOS screen/);
    expect(t).toContain("Voice commands (coming soon)");
    expect(t).toMatch(/Audio is not recorded, stored or sent anywhere/);
    expect(t).toContain("Permissions we expect");
    expect(t).toMatch(
      /The watch app asks for internet and network state \(for map tiles only\), vibration/
    );
    expect(t).toMatch(
      /foreground service to keep the link alive with the phone locked \(planned\)/
    );
    expect(t).not.toMatch(/A phone with no paired display never searches/);
    expect(t).toMatch(/asks for no location, contacts, storage or camera access/);
    expect(t).not.toMatch(/Apple Watch|Live Activity/);
  });

  it("follows DATA.md on casting, the watch invite, SOS by three taps and the planned Wi-Fi link", () => {
    const t = text();
    expect(t).toMatch(/until you tap Cast in Revon and pick that device/);
    expect(t).toMatch(
      /the watch does not store them, and RevonCompanion on a phone or tablet never receives them/
    );
    expect(t).toMatch(
      /When the countdown starts, the display asks your phone whether an SOS can be sent/
    );
    expect(t).toMatch(/your phone only answers yes or no and alerts nobody/);
    expect(t).toMatch(/If you do not cancel, the display confirms when the countdown ends/);
    expect(t).toMatch(/In this release an SOS is the only one a display has a control for/);
    expect(t).not.toMatch(/cancelling sends nothing\./);
    expect(t).toMatch(/when another phone is sharing the ride/);
    expect(t).toMatch(/Nothing but that request and its confirmation leaves the display/);
    expect(t).toMatch(/private Wi-Fi link between the two devices is planned/);
    expect(t).toMatch(/It does not affect a watch/);
    expect(t).toMatch(/riders who do not cast, are never asked for it/);
    expect(t).toMatch(/from the moment you pick a companion display with Cast until the cast ends/);
    expect(t).toMatch(/stays on while the link to that display is down/);
    expect(t).toMatch(/not on a button and not on an alert/);
    expect(t).toMatch(/Wi-Fi state \(for map tiles only\), vibration, and biometric permissions/);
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
    expect(t).toMatch(/second confirmation/);
  });
});
