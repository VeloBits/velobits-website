/**
 * Illustrations of Revon's companion displays, drawn in SVG like RevonPhone: sharp at any
 * size, no remote assets, and the app's own colours (ink and one lime accent) whatever the
 * site theme is. Every screen shows the next turn and an alert banner, because that is what
 * every display gets; larger screens add more. Rider names are made up.
 */
const LIME = "#c8f135";
const INK = "#0a0a0a";
const PANEL = "#161615";
const LINE = "#262624";
const MUTED = "#a8a8a0";
const TEXT = "#f5f5f0";
const SANS = "system-ui, sans-serif";

const base = "block h-auto w-full";

/** A left-turn arrow drawn in a 56 x 56 box at the origin. */
function TurnArrow({
  x,
  y,
  scale = 1,
  color = LIME,
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke={color}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M46 52 V28 Q46 14 32 14 H10" />
      <polyline points="22 2 10 14 22 26" />
    </g>
  );
}

/** A made-up route and a few riders for the map area of the larger screens. */
function MiniMap({ x, y, w, h, id }: { x: number; y: number; w: number; h: number; id: string }) {
  return (
    <g>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx="10" />
      </clipPath>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#0f0f0e" />
      <g clipPath={`url(#${id})`}>
        <g stroke={LINE} strokeWidth="6" strokeLinecap="round" fill="none">
          <path d={`M${x - 5} ${y + h * 0.3} L${x + w + 5} ${y + h * 0.4}`} />
          <path d={`M${x - 5} ${y + h * 0.75} L${x + w + 5} ${y + h * 0.65}`} />
          <path d={`M${x + w * 0.3} ${y - 5} L${x + w * 0.4} ${y + h + 5}`} />
        </g>
        <path
          d={`M${x + w * 0.2} ${y + h * 0.92} C${x + w * 0.25} ${y + h * 0.6} ${x + w * 0.45} ${y + h * 0.55} ${x + w * 0.55} ${y + h * 0.35} S${x + w * 0.8} ${y + h * 0.2} ${x + w * 0.9} ${y + h * 0.08}`}
          stroke={LIME}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx={x + w * 0.55}
          cy={y + h * 0.35}
          r="6"
          fill="#f5f5f0"
          stroke={INK}
          strokeWidth="2"
        />
        <circle
          cx={x + w * 0.36}
          cy={y + h * 0.58}
          r="7"
          fill={LIME}
          stroke={INK}
          strokeWidth="2"
        />
        <circle
          cx={x + w * 0.24}
          cy={y + h * 0.84}
          r="6"
          fill="#f5f5f0"
          stroke={INK}
          strokeWidth="2"
        />
      </g>
    </g>
  );
}

function AlertBanner({
  x,
  y,
  w,
  text,
  tag,
  sos = false,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  tag: string;
  sos?: boolean;
}) {
  // SOS is the one red thing in Revon; every other alert uses the lime accent.
  const fill = sos ? "#e5342b" : LIME;
  const ink = sos ? "#ffffff" : INK;
  return (
    <g>
      <rect x={x} y={y} width={w} height="30" rx="15" fill={fill} />
      <text x={x + 16} y={y + 19.5} fontSize="11" fontWeight="800" fill={ink} fontFamily={SANS}>
        {tag}
      </text>
      <text
        x={x + 16 + tag.length * 7 + 8}
        y={y + 19.5}
        fontSize="11"
        fontWeight="600"
        fill={ink}
        fontFamily={SANS}
      >
        {text}
      </text>
    </g>
  );
}

/**
 * A tablet-sized bike display in landscape (the plan's large tier): the route and riders take
 * the left two thirds, the turn card and the tiles sit on the right. No ahead-and-behind count
 * at this size, because the riders are on the map.
 */
export function BikeDisplayLandscape({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 230"
      role="img"
      aria-label="Illustration of a bike-mounted tablet display in landscape: a live map with the route and riders on the left, the next-turn card, speed, distance left and arrival time on the right, and an alert banner on top"
      className={`${base} ${className}`}
    >
      <rect
        x="2"
        y="2"
        width="376"
        height="226"
        rx="22"
        fill="#1c1c1a"
        stroke={LIME}
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <rect x="12" y="12" width="356" height="206" rx="14" fill="#0f0f0e" />

      <AlertBanner x={24} y={22} w={332} tag="HEADS UP" text="Maya: fuel stop ahead" />

      <MiniMap x={24} y={62} w={226} h={134} id="cd-land-map" />

      <rect
        x="262"
        y="62"
        width="94"
        height="66"
        rx="12"
        fill={PANEL}
        stroke="#ffffff"
        strokeOpacity="0.08"
      />
      <TurnArrow x={270} y={70} scale={0.55} />
      <text x="304" y="92" fontSize="16" fontWeight="800" fill={TEXT} fontFamily={SANS}>
        400 m
      </text>
      <text x="270" y="118" fontSize="10" fill={MUTED} fontFamily={SANS}>
        Turn left, Ring Road
      </text>

      <g fontFamily={SANS}>
        <text x="264" y="148" fontSize="15" fontWeight="800" fill={TEXT}>
          62
        </text>
        <text x="284" y="148" fontSize="10" fill={MUTED}>
          km/h
        </text>
        <text x="264" y="170" fontSize="15" fontWeight="800" fill={TEXT}>
          18 km
        </text>
        <text x="320" y="170" fontSize="10" fill={MUTED}>
          left
        </text>
        <text x="264" y="192" fontSize="15" fontWeight="800" fill={TEXT}>
          14:32
        </text>
        <text x="312" y="192" fontSize="10" fill={MUTED}>
          arrive
        </text>
      </g>
    </svg>
  );
}

/**
 * A phone-sized display held upright (the plan's medium tier, drawing the map): the alert
 * banner, the next-turn card, the map with the route and riders under it, and the tiles below.
 */
export function BikeDisplayPortrait({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 380"
      role="img"
      aria-label="Illustration of a bike-mounted phone display held upright: an alert banner, the next-turn card, a live map with the route and riders under it, and speed, distance left and arrival time below"
      className={`${base} ${className}`}
    >
      <rect
        x="2"
        y="2"
        width="216"
        height="376"
        rx="24"
        fill="#1c1c1a"
        stroke={LIME}
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <rect x="12" y="12" width="196" height="356" rx="16" fill="#0f0f0e" />

      <AlertBanner x={24} y={24} w={172} tag="HAZARD" text="Pothole" />

      <rect
        x="24"
        y="62"
        width="172"
        height="88"
        rx="12"
        fill={PANEL}
        stroke="#ffffff"
        strokeOpacity="0.08"
      />
      <TurnArrow x={34} y={72} scale={0.75} />
      <text x="88" y="100" fontSize="24" fontWeight="800" fill={TEXT} fontFamily={SANS}>
        400 m
      </text>
      <text x="88" y="118" fontSize="10" fill={MUTED} fontFamily={SANS}>
        Turn left onto Ring Road
      </text>
      <text x="88" y="136" fontSize="10" fill={MUTED} fontFamily={SANS}>
        Then right in 1.2 km
      </text>

      <MiniMap x={24} y={160} w={172} h={118} id="cd-port-map" />

      <g fontFamily={SANS}>
        <text x="26" y="318" fontSize="18" fontWeight="800" fill={TEXT}>
          62
        </text>
        <text x="26" y="336" fontSize="9" fill={MUTED}>
          km/h
        </text>
        <text x="84" y="318" fontSize="18" fontWeight="800" fill={TEXT}>
          18 km
        </text>
        <text x="84" y="336" fontSize="9" fill={MUTED}>
          left
        </text>
        <text x="150" y="318" fontSize="18" fontWeight="800" fill={TEXT}>
          14:32
        </text>
        <text x="150" y="336" fontSize="9" fill={MUTED}>
          arrive
        </text>
      </g>
    </svg>
  );
}

/**
 * A round watch face, after the real Wear OS screens: a lime disc with the arrow in ink, the
 * distance as the headline and the road below it. An alert takes the screen on the real watch;
 * here it sits as a small pill so the drawing shows both.
 */
export function WatchDisplay({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      role="img"
      aria-label="Illustration of a round watch showing the next turn with its distance and an alert"
      className={`${base} ${className}`}
    >
      <rect x="86" y="0" width="88" height="40" rx="10" fill="#1c1c1a" />
      <rect x="86" y="220" width="88" height="40" rx="10" fill="#1c1c1a" />
      <circle
        cx="130"
        cy="130"
        r="112"
        fill="#1c1c1a"
        stroke={LIME}
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <circle cx="130" cy="130" r="100" fill="#0a0a0a" />
      <circle cx="130" cy="92" r="36" fill={LIME} />
      <TurnArrow x={109} y={71} scale={0.75} color={INK} />
      <text
        x="130"
        y="158"
        textAnchor="middle"
        fontSize="26"
        fontWeight="800"
        fill={TEXT}
        fontFamily={SANS}
      >
        400 m
      </text>
      <text x="130" y="177" textAnchor="middle" fontSize="12" fill={MUTED} fontFamily={SANS}>
        Turn left, Ring Road
      </text>
      <rect x="84" y="192" width="92" height="22" rx="11" fill={LIME} />
      <text
        x="130"
        y="207"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fill={INK}
        fontFamily={SANS}
      >
        FUEL STOP
      </text>
    </svg>
  );
}

/** Revon on a car or bike's Android Auto screen: a narrow turn card beside the map. */
export function AndroidAutoDisplay({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 230"
      role="img"
      aria-label="Illustration of Revon on an Android Auto screen: a next-turn card beside a live map, with an alert banner along the bottom"
      className={`${base} ${className}`}
    >
      <rect
        x="2"
        y="2"
        width="396"
        height="190"
        rx="20"
        fill="#1c1c1a"
        stroke={LIME}
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <rect x="12" y="12" width="376" height="170" rx="12" fill="#0f0f0e" />
      <rect x="12" y="196" width="376" height="26" rx="13" fill="#1c1c1a" />
      <circle cx="40" cy="209" r="5" fill={MUTED} fillOpacity="0.5" />
      <circle cx="62" cy="209" r="5" fill={MUTED} fillOpacity="0.5" />
      <circle cx="84" cy="209" r="5" fill={LIME} />

      <rect
        x="24"
        y="24"
        width="124"
        height="112"
        rx="12"
        fill={PANEL}
        stroke="#ffffff"
        strokeOpacity="0.08"
      />
      <TurnArrow x={40} y={30} scale={0.85} />
      <text x="40" y="104" fontSize="22" fontWeight="800" fill={TEXT} fontFamily={SANS}>
        400 m
      </text>
      <text x="40" y="124" fontSize="11" fill={MUTED} fontFamily={SANS}>
        Turn left
      </text>

      <MiniMap x={158} y={24} w={218} h={112} id="cd-auto-map" />

      <AlertBanner x={24} y={146} w={352} tag="SOS" text="Kabir needs help: breakdown" sos />
    </svg>
  );
}
