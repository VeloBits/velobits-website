/**
 * Help guides for the apps, shown at /help and /help/<slug>.
 *
 * Written for riders, from how the apps behave today: the labels in quotes are the apps' own
 * words. Features that are built but not in a released version are marked "coming-soon"; things
 * that are only planned are not guides at all, they are answered in the FAQ. When an app changes,
 * change its guide here too.
 */
export type HelpApp = "revon" | "companion";
export type HelpStatus = "available" | "coming-soon";

export type HelpSection = {
  heading: string;
  body?: string;
  steps?: string[];
  tips?: string[];
  /** Links to other pages on this site, shown under the section. */
  links?: { label: string; href: string }[];
};

export type HelpGuide = {
  slug: string;
  app: HelpApp;
  icon: string;
  title: string;
  summary: string;
  status: HelpStatus;
  /** Extra words people may search for that are not in the text. */
  keywords: string[];
  sections: HelpSection[];
  related?: string[];
};

export type HelpFaq = { q: string; a: string };

export const helpApps: Record<HelpApp, { name: string; blurb: string; icon: string }> = {
  revon: {
    name: "Revon",
    blurb: "The group ride app on your phone.",
    icon: "bike",
  },
  companion: {
    name: "RevonCompanion and displays",
    blurb: "Your ride on a second screen or a Wear OS watch.",
    icon: "tablet",
  },
};

export const helpGuides: HelpGuide[] = [
  // ── Revon ─────────────────────────────────────────────────────────────
  {
    slug: "getting-started",
    app: "revon",
    icon: "bike",
    title: "Getting started",
    summary: "Create your account, verify your phone number and set up your rider profile.",
    status: "available",
    keywords: [
      "sign in",
      "sign up",
      "account",
      "login",
      "register",
      "otp",
      "verification",
      "onboarding",
    ],
    sections: [
      {
        heading: "Sign in",
        steps: [
          'Open Revon and go through the welcome slides, or tap "Skip".',
          'Tap "Continue with Google", or use your email: switch to "Create account", then enter your full name, email and a password.',
          'With email, open the message we send you and verify your address, then tap "I\'ve verified my email".',
        ],
      },
      {
        heading: "Verify your phone number",
        body: "Every Revon account has a verified mobile number, so the riders in your group know who they are riding with.",
        steps: [
          'On "Your rider profile", enter the name your group will see and your mobile number.',
          'Choose whether to turn on "Let riders in my group call me".',
          'Tap "Send code" and enter the six-digit code from the SMS. It checks itself once all six digits are in.',
        ],
        tips: ["No code yet? You can ask for a new one after 60 seconds."],
      },
      {
        heading: "Finish your profile",
        body: 'After your number, Revon asks where you ride, for a photo, for your bike and for emergency details. Everything after the phone number is optional: tap "Skip for now", "Add later" or "Set up later" and come back to it in Settings.',
        tips: [
          "Revon is for riders aged 13 and over.",
          "Emergency details are worth filling in. They help your group if you ever send an SOS.",
        ],
      },
    ],
    related: ["medical-id", "plan-a-ride", "group-ride"],
  },
  {
    slug: "plan-a-ride",
    app: "revon",
    icon: "navigation",
    title: "Plan a ride and navigate",
    summary:
      "Search a destination, choose your route options and follow the turns on Revon's own map.",
    status: "available",
    keywords: ["directions", "route", "navigation", "turn by turn", "full screen", "map", "solo"],
    sections: [
      {
        heading: "Start navigating",
        steps: [
          'On the map, tap "Where are you riding to?" and pick a place.',
          'Check the time and distance. Turn on "Avoid highways" or "Avoid tolls" if you like.',
          'Tap "Navigate" to ride alone, or "Start group ride" to ride with others.',
        ],
      },
      {
        heading: "On the way",
        body: "The ride view shows the next turn, follows you on the map and works out a new route by itself if you leave the planned one. Within 100 metres of the destination it tells you that you have arrived.",
        tips: [
          "Tap the compass to switch between heading-up and north-up.",
          "After you move the map, tap the re-center pill to follow yourself again.",
          'Use "Full screen" to keep only the map and the next turn. The SOS button is hidden in full screen, so exit full screen to reach it.',
          "Switch from Map to Controls for large buttons you can hit with gloves on.",
          "Revon does not speak turn instructions. The list of steps can hand your route to another navigation app if you want spoken guidance.",
        ],
      },
      {
        heading: "Choose your map",
        body: 'Revon can draw its map, search and routes with Google Maps or OpenStreetMap. Choose in Settings under "Map", or with the globe button on the map. A group ride always shows on the map it was created with.',
      },
    ],
    related: ["group-ride", "settings", "saved-places"],
  },
  {
    slug: "group-ride",
    app: "revon",
    icon: "users",
    title: "Start a group ride and invite riders",
    summary:
      "Create a ride, invite your group with a code, a link or a QR code, and run the ride as its host.",
    status: "available",
    keywords: ["create", "host", "invite", "share", "qr", "code", "link", "lock", "end ride"],
    sections: [
      {
        heading: "Start the ride",
        steps: [
          'Search your destination and tap "Start group ride".',
          '"Invite riders" opens. Share the ride with your group in any of these ways: copy the six-character "Ride code", tap "Copy link", let a rider scan the QR code, or tap "Share" to send a picture or "Share as text".',
          "Ride. Everyone who joins shows up on the map.",
        ],
        tips: [
          'Any rider in the ride can invite others with "Invite" on the ride panel.',
          "A ride ends by itself after 24 hours with no activity.",
        ],
      },
      {
        heading: "What the host can do",
        body: "You are the host of the rides you create. Only the host can set a regroup point, lock the ride and end it.",
        steps: [
          'Lock the ride: open "Ride settings" from the sliders button and turn on "Lock the ride". No one new can join, and riders who leave cannot come back.',
          'End the ride: tap "Leave" and confirm "End ride". Everyone sees that the host ended the ride.',
        ],
        tips: [
          "The host cannot be changed during a ride. If the host's phone goes off, the ride ends by itself after 24 hours.",
        ],
      },
      {
        heading: "Arriving",
        body: 'At the destination Revon asks whether to keep sharing your position with the group or stop sharing. If the app closes during a ride, Revon offers "Continue the ride" the next time you open it.',
      },
    ],
    related: ["join-a-ride", "during-a-ride", "sos"],
  },
  {
    slug: "join-a-ride",
    app: "revon",
    icon: "phone",
    title: "Join a ride",
    summary: "Join your group with a code, a link or a QR code.",
    status: "available",
    keywords: ["join", "code", "invite", "qr", "scan", "link", "locked", "ended"],
    sections: [
      {
        heading: "With a code or a QR code",
        steps: [
          'On the map, tap "Join a ride".',
          'Type the six-character code, tap "Paste", or use "Scan QR code" or "Scan from a photo".',
          'Tap "Join ride".',
        ],
      },
      {
        heading: "With a link",
        body: "Tap the invite link your group sent you. If Revon is installed, it opens the ride. If not, the page shows the code so you can join once you have the app.",
      },
      {
        heading: "If it does not work",
        tips: [
          '"No ride found for that code." Check the code with the host. Codes never use 0, O, 1 or I.',
          '"This ride has ended." The host ended it, or it had no activity for 24 hours.',
          '"This ride is locked." Ask the host to unlock it.',
          "Finish setting up your account first. A link opened before that is not remembered.",
        ],
      },
    ],
    related: ["group-ride", "during-a-ride"],
  },
  {
    slug: "during-a-ride",
    app: "revon",
    icon: "hand",
    title: "During a group ride",
    summary: "See your riders, share your status, send hand signals, report hazards and regroup.",
    status: "available",
    keywords: [
      "status",
      "fuel",
      "rest",
      "food",
      "mechanical",
      "signs",
      "signals",
      "hazard",
      "regroup",
      "alerts",
      "call",
    ],
    sections: [
      {
        heading: "Your riders",
        body: 'Open the riders list to see everyone in the ride. Tap a rider for their speed, whether they are moving and how far away they are, and "Call" if they share their number.',
      },
      {
        heading: "Tell the group what you are doing",
        body: 'Tap "Fuel", "Rest", "Food" or "Mechanical" on the ride panel. Your marker shows the stop to everyone. Tap it again when you are riding again.',
      },
      {
        heading: "Hand signals and hazards",
        steps: [
          'Tap the hand button, or "Signs" on Controls, and pick a sign such as Slow down or Fuel stop. It shows full screen on every phone in the ride for a few seconds.',
          'Tap "Hazard" on Controls to report a pothole, a speed breaker, gravel or oil, police, an accident, a closed road, traffic, animals, water or fog.',
          'Tap "Alert" to send a heads-up to the group, or "All OK" to say you are fine.',
        ],
        tips: ['Settings, "Learn signs" shows every sign and what it means.'],
      },
      {
        heading: "Regroup",
        body: 'The host can set a meeting point: long-press the map, or tap "Regroup here", then "Set". Every rider is routed to it first. There is one regroup point at a time.',
      },
      {
        heading: "Alerts",
        body: 'Joins, stops, signs, hazards and SOS arrive as banners at the top of the screen and are read aloud. Choose "Ride alerts" and "Sound" in Settings under "Notifications". SOS alerts are always on.',
      },
    ],
    related: ["sos", "group-ride"],
  },
  {
    slug: "sos",
    app: "revon",
    icon: "alert",
    title: "SOS: get help from your group",
    summary: "Alert every rider in your ride, show them your Medical ID and call for help.",
    status: "available",
    keywords: ["emergency", "help", "accident", "breakdown", "police", "safe", "112", "call"],
    sections: [
      {
        heading: "Send an SOS",
        steps: [
          'Tap the red "SOS" button.',
          'A five-second countdown starts. Pick "Breakdown", "Accident" or "Traffic police" if you can.',
          'Let the countdown run out. To stop it, use "Slide to cancel".',
        ],
        tips: ["The SOS button is hidden in full screen. Exit full screen to reach it."],
      },
      {
        heading: "After it is sent",
        body: 'Your group sees a red banner with what happened, hears it read aloud and can tap "Ride to them". Your SOS screen offers to call the local emergency number and your primary emergency contact, and shows your Medical ID for anyone helping you.',
        tips: [
          "While your SOS is on, the riders in your ride can see your Medical ID. Before and after, they cannot.",
          "Closing the SOS screen only hides it. Your SOS stays on.",
          'When you are safe, use "Slide when you are safe".',
        ],
      },
      {
        heading: "Riding alone",
        body: "On a solo ride, SOS opens a text to your emergency contacts with a link to your location. You still tap Send. With no contacts saved, it calls the emergency number.",
      },
      {
        heading: "Important",
        body: "SOS is not an emergency service. It alerts the riders in your ride, and only those whose app is open: Revon cannot reach a phone with the app fully closed. In an emergency, call your local emergency number first.",
      },
    ],
    related: ["medical-id", "display-sos"],
  },
  {
    slug: "medical-id",
    app: "revon",
    icon: "shield",
    title: "Medical ID and emergency contacts",
    summary: "Add the details someone helping you would need, and choose who to call first.",
    status: "available",
    keywords: [
      "medical",
      "blood group",
      "allergies",
      "medications",
      "conditions",
      "insurance",
      "organ donor",
      "contacts",
      "privacy",
    ],
    sections: [
      {
        heading: "Fill in your Medical ID",
        steps: [
          'Open Settings, then "Medical ID".',
          "Add your blood group, allergies, medications and conditions, whether you are an organ donor, your insurance policy number and any extra notes.",
          "Choose the emergency contact to call first.",
        ],
        tips: [
          "Everything is optional. Add only what you are comfortable sharing in an emergency.",
        ],
      },
      {
        heading: "Emergency contacts",
        body: 'Add up to three in Settings under "Emergency contacts". The one on your Medical ID is called first from your SOS screen.',
      },
      {
        heading: "Who sees it",
        body: 'Only you, until you send an SOS: while it is on, the riders in your ride see your Medical ID and the contact to call first. "Show my Medical ID" also opens a card you can share yourself. Settings, "Privacy" shows what your group can see.',
      },
    ],
    related: ["sos", "settings"],
  },
  {
    slug: "saved-places",
    app: "revon",
    icon: "route",
    title: "Ride history, ride cards and saved places",
    summary: "Look back at your rides, share a ride card and keep the places you go to often.",
    status: "available",
    keywords: [
      "history",
      "rides",
      "recording",
      "share",
      "card",
      "instagram",
      "story",
      "favourite",
      "star",
    ],
    sections: [
      {
        heading: "Your rides",
        body: 'The "Rides" tab lists your recorded rides with distance, time, speed, stops and a timeline. A solo ride is recorded while the app is open. Very short trips are not kept.',
        steps: [
          'Open a ride in the "Rides" tab.',
          'Tap "Share ride card", arrange the card, then save it or share it.',
        ],
        tips: ['"Delete ride" removes a ride you do not want to keep.'],
      },
      {
        heading: "Saved places",
        body: 'Tap the star on a place to save it. Find your places in Settings under "Saved places", where you can navigate there, rename or remove them. They also show on the map and in search.',
      },
    ],
    related: ["plan-a-ride"],
  },
  {
    slug: "settings",
    app: "revon",
    icon: "layers",
    title: "Settings, permissions and troubleshooting",
    summary:
      "Theme and display size, units, alerts, the permissions Revon needs and what to check when something is off.",
    status: "available",
    keywords: [
      "theme",
      "dark mode",
      "units",
      "country",
      "km",
      "miles",
      "permissions",
      "location",
      "notifications",
      "not working",
      "battery",
    ],
    sections: [
      {
        heading: "Appearance and units",
        tips: [
          '"Appearance": theme (System, Light or Dark), route colour, colour vision and "Display size" for the buttons on the map.',
          '"Where you ride": your riding country. Units follow it. Turn on "Ask when I\'m in another country" to be asked when you cross a border.',
        ],
      },
      {
        heading: "Permissions",
        body: 'Settings, "Permissions" shows each one with "Allow" or "Open Settings".',
        tips: [
          "Location while using the app: needed to ride. Without it, your group cannot see you.",
          "Background location: lets your group keep seeing you while your phone is locked in a group ride.",
          "Notifications: for ride alerts and SOS.",
          "Camera: to scan QR codes and take photos. Photos: to save ride cards.",
        ],
      },
      {
        heading: "If something is off",
        tips: [
          "Your group cannot see you: check that location is allowed and that Revon is open.",
          "You missed an alert: Revon has to be open (it can be in the background) to receive ride alerts.",
          "A rider shows as stale: their phone has stopped sending its position, for example because it lost signal.",
        ],
      },
    ],
    related: ["delete-account", "plan-a-ride"],
  },
  {
    slug: "delete-account",
    app: "revon",
    icon: "lock",
    title: "Legal pages and deleting your account",
    summary: "Where to read the privacy policy and terms, and how to delete your Revon account.",
    status: "available",
    keywords: ["delete", "remove", "account", "privacy", "terms", "gdpr", "data"],
    sections: [
      {
        heading: "Read the policies",
        body: 'In Revon, open Settings, then "Legal" for the privacy policy, the terms of service and the payment policy. They are also on this website.',
      },
      {
        heading: "Delete your account",
        steps: [
          'In Settings, open "Account", then "Delete my account". It opens the deletion page.',
          "Send the email it describes from the address you sign in with.",
          "Your account and its data are deleted within 14 days. Send another email before then to cancel.",
        ],
        links: [
          { label: "Revon account deletion page", href: "/app/revon/delete-account" },
          { label: "Revon Privacy Policy", href: "/app/revon/privacy" },
          { label: "Revon Terms of Service", href: "/app/revon/terms" },
        ],
      },
    ],
    related: ["settings"],
  },

  // ── RevonCompanion and displays ────────────────────────────────────────
  {
    slug: "pair-a-display",
    app: "companion",
    icon: "bluetooth",
    title: "Pair a phone or tablet as a display",
    summary:
      "Turn a spare phone or tablet into a second screen for your rides with RevonCompanion.",
    status: "coming-soon",
    keywords: [
      "pair",
      "bluetooth",
      "code",
      "connect",
      "companion",
      "tablet",
      "remove",
      "logout",
      "unpair",
    ],
    sections: [
      {
        heading: "Pair it once",
        steps: [
          'Install RevonCompanion on the spare phone or tablet and open it. It shows "Pair with your phone".',
          'In Revon on your own phone, open Settings, "Connected devices", then "Add a device". Allow Nearby devices when asked.',
          'Both screens show the same six-digit code. Tap "Confirm" on both, only if the codes match.',
        ],
        tips: [
          "RevonCompanion has no account and you never sign in to it.",
          "Keep Bluetooth on and the two devices near each other.",
        ],
      },
      {
        heading: "Options for each display",
        body: 'Tap the display in "Connected devices" to set its orientation, how much detail it shows and whether it opens by itself.',
      },
      {
        heading: "Remove a display",
        tips: [
          'On your phone: "Remove device". On the display: "Logout".',
          'Turn off "Connected devices" to disconnect your displays for now. It does not affect a watch.',
          '"Allow commands from displays" controls whether a display can send an SOS to your phone.',
        ],
      },
    ],
    related: ["cast", "display-sos"],
  },
  {
    slug: "cast",
    app: "companion",
    icon: "tablet",
    title: "Cast your ride to a display",
    summary: "Choose which screen shows your ride, one at a time.",
    status: "coming-soon",
    keywords: ["cast", "show", "screen", "second screen", "stop casting", "connected"],
    sections: [
      {
        heading: "Show your ride",
        steps: [
          "Start a ride in Revon.",
          'Tap the Cast button beside Full screen, or "Cast" on Controls.',
          'In "Cast your ride", pick the display or watch. Your ride shows there.',
        ],
        tips: [
          "Your ride shows on one device at a time. Picking another moves it there.",
          'A connected display shows "Connected" until you cast to it, and nothing of your ride.',
          "If the link drops, the ride comes back on the display when it is in reach again.",
        ],
      },
      {
        heading: "Stop",
        body: 'Tap "Stop casting". Casting also ends when you leave the ride view.',
      },
    ],
    related: ["pair-a-display", "wear-os"],
  },
  {
    slug: "wear-os",
    app: "companion",
    icon: "watch",
    title: "Use Revon on a Wear OS watch",
    summary:
      "The map, the next turn and alerts on your wrist, and your ride's invite as a QR code.",
    status: "coming-soon",
    keywords: ["watch", "wear os", "wrist", "qr", "invite"],
    sections: [
      {
        heading: "Set it up",
        body: 'There is nothing to pair in Revon. A watch that is already paired with your Android phone is listed under "Connected devices" by itself. If the watch says "Pair your watch", pair it with your phone in the watch\'s own app first.',
      },
      {
        heading: "During a ride",
        body: "Cast your ride to the watch to see the map, the next turn and alerts. Without a cast, the watch shows nothing of your ride.",
      },
      {
        heading: "Invite from your wrist",
        body: 'While "Invite riders" is open on your phone, your watch shows "Scan to join" with the ride\'s QR code, so another rider can scan it. It disappears when you close the invite.',
      },
    ],
    related: ["cast", "display-sos"],
  },
  {
    slug: "display-sos",
    app: "companion",
    icon: "alert",
    title: "SOS from a display or watch",
    summary: "Raise an SOS from RevonCompanion or your watch with three taps.",
    status: "coming-soon",
    keywords: ["sos", "three taps", "emergency", "watch", "display", "safe"],
    sections: [
      {
        heading: "Send it",
        steps: [
          "Tap the screen three times quickly, not on a button or an alert.",
          'A five-second countdown starts. Tap "Cancel" to stop it.',
          "When it runs out, your phone alerts your group and opens its SOS screen, just as its own SOS button does.",
        ],
        tips: [
          "While your SOS is on, three more taps mark you safe.",
          "Tapping an alert, such as another rider's SOS, only closes it.",
        ],
      },
      {
        heading: "When it is not sent",
        body: 'The display says "SOS not sent" if you are not in a group ride, if commands from displays are turned off on your phone, if another phone is sharing the ride, or if the link to your phone has dropped.',
      },
    ],
    related: ["sos", "pair-a-display"],
  },
];

export const helpFaq: HelpFaq[] = [
  {
    q: "Can I download Revon yet?",
    a: "Revon is coming soon to Android and iOS. Join the waitlist on the home page and we will tell you when it is out.",
  },
  {
    q: "Is Revon free?",
    a: "Yes. Revon has no purchases, subscriptions or ads.",
  },
  {
    q: "Do riders get alerts when Revon is closed?",
    a: "No. Revon has to be open, in the foreground or the background, to receive ride alerts and SOS. A phone with the app fully closed gets nothing.",
  },
  {
    q: "Who can see my Medical ID?",
    a: "Only you, until you send an SOS. While your SOS is on, the riders in your ride can see it. You can also share your Medical ID card yourself.",
  },
  {
    q: "Can I change the host of a ride?",
    a: "Not during a ride. The rider who creates a group ride is its host. If the host's phone goes off, the ride ends by itself after 24 hours.",
  },
  {
    q: "Which map does Revon use?",
    a: 'Google Maps or OpenStreetMap, whichever you choose in Settings under "Map". A group ride uses the map it was created with. RevonCompanion and the watch always use OpenStreetMap.',
  },
  {
    q: "Does RevonCompanion need an account?",
    a: "No. It is paired with your phone and shows what your phone sends it. It never signs in and never contacts our servers.",
  },
  {
    q: "Which phones and watches work with RevonCompanion?",
    a: "A display connects to Revon on an Android phone. Revon on an iPhone cannot connect displays over Bluetooth yet. A Wear OS watch works with an Android phone only, because Wear OS watches pair with Android phones.",
  },
  {
    q: "Is there an Apple Watch app, Android Auto or voice control?",
    a: "Not yet. Apple Watch, Android Auto and voice commands on RevonCompanion are planned and are not in a release yet.",
  },
  {
    q: "How do I delete my account?",
    a: 'In Revon, open Settings, "Account", then "Delete my account", or see the account deletion page. Your account and its data are deleted within 14 days of your email.',
  },
];

export function getGuide(slug: string): HelpGuide | undefined {
  return helpGuides.find((g) => g.slug === slug);
}
