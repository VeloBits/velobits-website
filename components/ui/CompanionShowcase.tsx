"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import FeatureIcon from "@/components/ui/FeatureIcon";
import RevonPhone from "@/components/ui/RevonPhone";
import { revonCompanion, type CompanionDevice } from "@/lib/site-content";

/**
 * One display that morphs between the devices RevonCompanion runs on, fed by a host phone.
 *
 * The morph is a single element whose width, height and corner radius change together on one
 * curve, so it reads as the same device reshaping rather than four pictures swapping. The map
 * underneath is one continuous layer that is never replaced: it re-crops as the screen changes
 * shape. The turn card, the alert banner and the tiles move to where each device puts them;
 * only their text fades, after the shapes have mostly settled. All of the geometry lives in
 * globals.css (`.cmp-*`) keyed off `data-device`, so this component only decides which device is
 * showing and when to move on.
 *
 * It advances on its own while it is on screen, pauses while the pointer or keyboard focus is
 * inside it, and never advances for visitors who prefer reduced motion (they still get the tabs).
 */
// Each device stays about 1.8 s after its 1 s morph settles.
const INTERVAL_MS = 2800;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

const SCREEN_LABEL: Record<CompanionDevice["id"], string> = {
  "bike-landscape":
    "RevonCompanion on a tablet on the handlebars, in landscape: the live map with the route and riders, the next-turn card and the speed, distance left and arrival time on the right, and an alert banner on top",
  "bike-portrait":
    "RevonCompanion on a phone held upright on the handlebars: an alert banner, the next-turn card, the live map with the route and riders, and the speed, distance left and arrival time below",
  watch:
    "Revon on a round Wear OS watch: the live map, the next turn with its distance, and an alert",
  auto: "Revon on an Android Auto screen: the next-turn card beside the live map, with an alert banner along the bottom",
};

/** The instruction under the distance, as long as each screen has room for. */
const INSTRUCTION: Record<CompanionDevice["id"], string> = {
  "bike-landscape": "Turn left, Ring Road",
  "bike-portrait": "Turn left, Ring Road",
  watch: "Ring Road",
  auto: "Turn left, Ring Road",
};

/** A left-turn arrow, drawn on a 56 x 56 grid. */
function TurnArrow() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="cmp-arrow-svg">
      <path d="M46 52 V28 Q46 14 32 14 H10" />
      <polyline points="22 2 10 14 22 26" />
    </svg>
  );
}

/** The map: one layer for every device, cropped by the screen it sits in. */
function LiveMap() {
  return (
    <svg
      className="cmp-map"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="400" height="400" className="cmp-map-ground" />
      <g className="cmp-map-street" strokeLinecap="round" fill="none">
        <path d="M-20 110 L420 150" strokeWidth="14" />
        <path d="M-20 290 L420 250" strokeWidth="14" />
        <path d="M120 -20 L170 420" strokeWidth="14" />
        <path d="M300 -20 L260 420" strokeWidth="14" />
      </g>
      <g className="cmp-map-lane" strokeLinecap="round" fill="none">
        <path d="M-20 200 L420 196" strokeWidth="6" />
        <path d="M210 -20 L218 420" strokeWidth="6" />
      </g>
      <path
        className="cmp-map-done"
        d="M70 380 C90 330 120 300 150 270"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        className="cmp-map-route"
        d="M150 270 C180 240 190 210 215 185 C245 155 290 130 340 60"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="340" cy="60" r="16" className="cmp-map-dest-halo" />
      <circle cx="340" cy="60" r="8" className="cmp-map-dest" />
      <circle cx="248" cy="160" r="10" className="cmp-map-rider" />
      <circle cx="105" cy="330" r="10" className="cmp-map-rider" />
      <g transform="translate(150 270)">
        <circle r="15" className="cmp-map-me" />
        <path d="M0 -8 L6 6 L0 2 L-6 6 Z" className="cmp-map-me-arrow" />
      </g>
    </svg>
  );
}

export default function CompanionShowcase() {
  const devices = revonCompanion.devices;
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );

  const playing = onScreen && !hovering && !focused && !reduced;
  const device = devices[active];

  // Only cycle while the showcase can be seen: a hidden tab or a scrolled-away section never
  // spends frames on it.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % devices.length), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [playing, active, devices.length]);

  const onTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : devices.length - 1)) % devices.length;
    setActive(next);
    rootRef.current?.querySelector<HTMLButtonElement>(`#cmp-tab-${devices[next].id}`)?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="cmp-root"
      style={{ "--cmp-interval": `${INTERVAL_MS}ms` } as React.CSSProperties}
      data-playing={playing ? "true" : "false"}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div
        className="cmp-stage"
        data-device={device.id}
        id="cmp-stage"
        role="tabpanel"
        aria-labelledby={`cmp-tab-${device.id}`}
      >
        {/* Host: the phone that runs the ride */}
        <figure className="cmp-host">
          <RevonPhone className="cmp-host-phone" />
          <figcaption className="cmp-host-caption">
            <span className="label-mono text-accent">Host</span>
            <span>Your phone runs the ride</span>
          </figcaption>
        </figure>

        {/* The link between them */}
        <div className="cmp-link" aria-hidden="true">
          <span className="cmp-link-track">
            <i />
            <i />
            <i />
          </span>
          <span className="label-mono cmp-link-label">Live link</span>
        </div>

        {/* The display */}
        <div className="cmp-area">
          <div className="cmp-device" role="img" aria-label={SCREEN_LABEL[device.id]}>
            <span className="cmp-strap cmp-strap-top" aria-hidden="true" />
            <span className="cmp-strap cmp-strap-bottom" aria-hidden="true" />
            <span className="cmp-mount" aria-hidden="true" />
            <span className="cmp-dash" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="cmp-screen">
              <LiveMap />
              <div className="cmp-banner">
                <span key={device.id} className="cmp-fade">
                  <b>{device.id === "auto" ? "SOS" : "HEADS UP"}</b>
                  <em>
                    {device.id === "auto" ? "Kabir needs help: breakdown" : "Maya: fuel stop ahead"}
                  </em>
                </span>
              </div>
              <div className="cmp-turn">
                <span key={device.id} className="cmp-turn-inner cmp-fade">
                  <span className="cmp-arrow">
                    <TurnArrow />
                  </span>
                  <span className="cmp-turn-text">
                    <b>400 m</b>
                    <small>{INSTRUCTION[device.id]}</small>
                  </span>
                </span>
              </div>
              <div className="cmp-tiles">
                <span key={device.id} className="cmp-tiles-inner cmp-fade">
                  <span>
                    <b>62</b>
                    <small>km/h</small>
                  </span>
                  <span>
                    <b>18 km</b>
                    <small>left</small>
                  </span>
                  <span>
                    <b>14:32</b>
                    <small>arrive</small>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Device picker */}
      <div className="cmp-tabs" role="tablist" aria-label="Companion displays" onKeyDown={onTabKey}>
        {devices.map((d, i) => (
          <button
            key={d.id}
            id={`cmp-tab-${d.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="cmp-stage"
            tabIndex={i === active ? 0 : -1}
            className="cmp-tab"
            onClick={() => setActive(i)}
          >
            <FeatureIcon name={d.icon} size={18} />
            <span>{d.title}</span>
            {/* Restarts with each device, and again whenever autoplay resumes, so it always
                matches the timer that is actually running. */}
            {i === active && playing && <span key={active} className="cmp-tab-progress" />}
          </button>
        ))}
      </div>

      <p key={device.id} className="cmp-caption cmp-fade">
        {device.body}
      </p>
    </div>
  );
}
