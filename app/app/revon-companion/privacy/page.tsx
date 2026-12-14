import type { Metadata } from "next";
import LegalDocument, {
  A,
  P,
  Table,
  UL,
  type LegalSectionData,
} from "@/components/legal/LegalDocument";
import { brand } from "@/lib/site-content";

const UPDATED = "8 December 2026";
const MAIL = brand.contactEmail;
const strong = "text-foreground";

export const metadata: Metadata = {
  title: "RevonCompanion Privacy Policy | Velobits",
  description:
    "What RevonCompanion, the second screen for the Revon motorcycle ride app, receives from your phone, what it keeps and what leaves the device on Android and Wear OS, and what is planned for iOS and Apple Watch.",
  alternates: { canonical: `${brand.domain}/app/revon-companion/privacy` },
  robots: { index: true, follow: true },
};

const sections: LegalSectionData[] = [
  {
    id: "who-we-are",
    title: "What RevonCompanion is and what this covers",
    body: (
      <>
        <P>
          RevonCompanion is made by Velobits (&quot;Velobits&quot;, &quot;we&quot;, &quot;us&quot;).
          It puts the ride from Revon, our group motorcycle ride app, on a second screen: a spare
          phone, a tablet, a display mounted on the bike, or a watch. Your phone runs the ride.
          RevonCompanion shows what the phone sends it.
        </P>
        <P>
          This policy covers RevonCompanion on Android and on Wear OS, as they are released. It also
          says what is planned for iOS and Apple Watch, which are not available yet. Each platform
          has its own section below. The phone side (your account, what Revon collects, and what
          your phone keeps about a display) is in the{" "}
          <A href="/app/revon/privacy">Revon Privacy Policy</A>.
        </P>
        <P>
          RevonCompanion has no account and you never sign in to it. It never contacts a Velobits
          server, and it contains no advertising, analytics or crash-reporting software. Its Android
          build carries the configuration of its own Firebase project and Firebase&apos;s core
          library, but no Firebase product: no Analytics, no Crashlytics, no Messaging, nothing
          else. The core library by itself collects nothing and contacts nobody, and this policy
          will change before any Firebase product is added. The Wear OS app has no Firebase in it.
        </P>
        <P>
          Questions or requests: <A href={`mailto:${MAIL}`}>{MAIL}</A>.
        </P>
      </>
    ),
  },
  {
    id: "what-it-receives",
    title: "What a display receives from your phone",
    body: (
      <>
        <P>
          Your phone sends the ride to a display only after you tap Cast in Revon and pick that
          display, and it shows the ride on one device at a time. A display that is connected but
          not chosen gets nothing of the ride: only your display name and your settings (the third
          row below), and on a watch the invite (the last row). What the chosen display receives
          depends on the size of its screen, so a small screen gets less.
        </P>
        <Table
          head={["What your phone sends", "Which displays get it"]}
          rows={[
            [
              "Whether a ride is running, whether it is a solo or a group ride, when it started, and the name of the destination.",
              "Every display",
            ],
            [
              "Navigation: the next turn (the manoeuvre, the instruction and the distance), whether you are on the route, off it or have arrived, whether your phone has a GPS fix, the distance and time left, and the arrival time.",
              "Every display",
            ],
            [
              "Your display name, and your settings for distance units, light or dark theme, clock format, alerts and alert sound.",
              "Every connected display, chosen or not",
            ],
            [
              "Every alert your phone shows, in the phone's own words: SOS and its kind, hazards, hand signals, heads-ups, requests for a hand, status changes, off-route and arrival notices, regroup points, and riders joining and leaving, with the name of the rider it is about.",
              "Every display",
            ],
            [
              "The turn after the next one, your speed, and how far away an alert is.",
              "Phone-sized and larger displays",
            ],
            [
              "To draw the map: your position and heading, the route line, where an alert happened, and for each other rider in a group ride their name, colour, status, position, heading, speed, how recent that position is and the distance they have left.",
              "Every display that draws the map. RevonCompanion draws it on a phone, a tablet and a watch.",
            ],
            [
              "The invite to your group ride: the ride code and its join link, which the watch shows as a QR code for another rider to scan.",
              "A Wear OS watch, chosen or not, while the invite is open on your phone. It is removed from the watch when you close the invite.",
            ],
          ]}
        />
        <P>
          A display never receives your Medical ID, phone numbers, email address, Revon account ID,
          sign-in details, ride history, saved places or bike details. Other riders reach a display
          under an ID that exists only for that session, never their account ID.
        </P>
        <P>
          The map on a display is always OpenStreetMap. Google&apos;s map is never shown on a
          display.
        </P>
      </>
    ),
  },
  {
    id: "what-leaves",
    title: "What leaves the display",
    body: (
      <>
        <Table
          head={["Where it goes", "What is sent", "Why"]}
          rows={[
            [
              "Your phone, over the link described in section 9",
              "A random ID that the app made for itself, the app's version, the size and shape of its screen, its language and region, and whether the app is on screen. The platform sections below add what is specific to each device. During pairing, your answer to the code. On Logout, a message that tells the phone to forget the display. An SOS, when you start one on the display (see below).",
              "So your phone can list the display, decide how much to send it, stop sending navigation to a screen that is not showing, and raise an SOS you asked for.",
            ],
            [
              "The map tile provider, OpenFreeMap (tiles.openfreemap.org)",
              "Requests for the map style and for the tiles of the area on screen. The provider sees the device's IP address and which tiles it asks for.",
              "To draw the map. See section 10.",
            ],
            ["Velobits", "Nothing.", "RevonCompanion never contacts a Velobits server."],
          ]}
        />
        <P>
          <strong className={strong}>SOS from a display.</strong> Raising an SOS is the one thing
          you can ask your phone to do from RevonCompanion in this version. Tap three times quickly
          in one place on the screen, not on a button and not on an alert, while the display is
          connected to your phone. A five second countdown follows. When it starts, the display asks
          your phone whether an SOS can be sent; your phone only answers yes or no and alerts
          nobody. Cancel stops the countdown and sends nothing more. If you do not cancel, the
          display confirms when the countdown ends, and only then is the SOS raised on your phone as
          if you had started it there: it alerts the riders in your group ride and opens your
          phone&apos;s SOS screen. As with an SOS started on the phone, the riders in your ride can
          see your Medical ID while it is active, as the{" "}
          <A href="/app/revon/privacy">Revon Privacy Policy</A> describes. Nothing but that request
          and its confirmation leaves the display: no location and no sound. An SOS always starts
          from a touch, never from voice.
        </P>
        <P>
          Your phone refuses an SOS from a display when you are not in a group ride, when another
          phone is sharing the ride, or when commands from displays are turned off in Revon, and the
          display then says that the SOS was not sent. Tapping an alert, such as another
          rider&apos;s SOS, only closes that alert.
        </P>
      </>
    ),
  },
  {
    id: "what-is-stored",
    title: "What is stored on the display",
    body: (
      <Table
        head={["What", "Where", "Until"]}
        rows={[
          [
            "The pairing with your phone: the phone's ID and name, a 32-byte key made when you paired, and the date.",
            "RevonCompanion on a phone or tablet, in the system's secure storage. A watch has no pairing of its own.",
            "You tap Logout, your phone removes the display while it is connected, or the app is uninstalled.",
          ],
          [
            "A random ID for this installation of the app.",
            "The system's secure storage on a phone or tablet. The app's private storage on a watch.",
            "The app's data is cleared or the app is uninstalled. Logout does not change it.",
          ],
          [
            "The last light or dark theme your phone sent, so the watch opens in it.",
            "The app's private storage on a watch.",
            "The app's data is cleared or the app is uninstalled.",
          ],
          [
            "Map tiles that were loaded recently, kept by the map software so the map draws faster.",
            "The app's own storage.",
            "The map software replaces them, the app's data is cleared or the app is uninstalled.",
          ],
          [
            "The ride being shown.",
            "In memory only.",
            "The ride ends or the app closes. A display keeps no ride log.",
          ],
        ]}
      />
    ),
  },
  {
    id: "android",
    title: "Android",
    body: (
      <>
        <P>
          RevonCompanion for Android runs on a phone, a tablet or a display on the bike. It is its
          own app (com.velobits.RevonCompanion), separate from Revon.
        </P>
        <Table
          head={["Permission or capability", "What it is used for"]}
          rows={[
            [
              "Nearby devices (Bluetooth advertise and connect), on Android 12 and later. Asked for when the app starts. If you refuse, the Pair screen says why it is needed and has an Allow Bluetooth button. On Android 11 and earlier, the older Bluetooth and Bluetooth admin permissions stand in for it, and Android grants them when the app is installed.",
              "To be found by your phone and to carry the link to it. The display only advertises: it never scans for other devices, and Bluetooth is never used to work out where the display is.",
            ],
            [
              "Internet access, network state and Wi-Fi state",
              "Map tiles only. Wi-Fi state is declared by the map library, which reads whether the device is online; the app reads nothing else from it.",
            ],
            ["Vibration", "The display vibrates when an SOS arrives."],
            ["Keeping the screen on", "The screen stays awake while the ride is shown."],
            ["The system's secure storage", "To keep the pairing key."],
            [
              "Biometric and fingerprint",
              "Not used. Declared by the library behind the device's secure storage: the pairing key is read with no fingerprint or face prompt, and the app never shows one. They will be removed from the app once that is tested on a device.",
            ],
          ]}
        />
        <P>
          These are all the permissions the app declares, read from the built app, apart from one
          that Android&apos;s own libraries add and that only the app itself can hold. Only Nearby
          devices makes the system ask you anything. RevonCompanion for Android asks for no
          location, contacts, storage or camera permission, and cannot draw over other apps. The
          location and storage permissions that its map and app libraries declare are removed from
          the app on purpose. It does not read the device&apos;s own position: the position on its
          map is the one your phone sends.
        </P>
        <P>
          Voice commands are planned and are not in this version, so the app does not use the
          microphone today. When they are added, the microphone will be used only while you hold or
          tap the talk button, for a few seconds. Speech will be recognised on the device, audio
          will not be recorded, stored or sent anywhere, and only the recognised command will go to
          your phone. This policy will be updated before then.
        </P>
        <UL>
          <li>
            <strong className={strong}>Receives from your phone:</strong> what section 2 lists for
            its screen size, including the map data.
          </li>
          <li>
            <strong className={strong}>Stores:</strong> the pairing, its own random ID and recently
            loaded map tiles (section 4). The ride is held in memory only.
          </li>
          <li>
            <strong className={strong}>Sends:</strong> what section 3 lists, and the device&apos;s
            model name, which is the name your phone lists the display under. It asks the map tile
            provider for tiles only when the device has a connection. Without one it draws the route
            and the riders on a plain background. An SOS goes to your phone only when you start one
            with three taps (section 3).
          </li>
          <li>
            <strong className={strong}>Account, advertising and analytics:</strong> none. No crash
            reporting either.
          </li>
          <li>
            <strong className={strong}>Remove everything:</strong> tap Logout on the &quot;Searching
            for host&quot; screen to delete the pairing, and uninstall the app to delete the rest
            (section 11).
          </li>
        </UL>
      </>
    ),
  },
  {
    id: "ios",
    title: "iOS (planned)",
    body: (
      <>
        <P>
          RevonCompanion for iOS is not available yet. It is planned, and we do not have a date.
        </P>
        <P>
          It is planned as the same app as on Android: the same link to your phone, the same data
          from it (section 2), the same things stored and sent (sections 3 and 4), a Logout button,
          and no account, advertising or analytics. We expect it to ask for the iOS Bluetooth
          permission for the link, to keep the pairing in the iOS Keychain, and to ask for no
          location permission. This section will be rewritten from the finished app before it is
          released.
        </P>
      </>
    ),
  },
  {
    id: "wear-os",
    title: "Wear OS",
    body: (
      <>
        <P>
          On a Wear OS watch the app is also called RevonCompanion, but it is part of Revon: it has
          Revon&apos;s app ID (com.velobits.Revon), comes from Revon&apos;s own store listing and
          only works with Revon on the phone the watch is paired with. The{" "}
          <A href="/app/revon/privacy">Revon Privacy Policy</A> covers it too.
        </P>
        <P>
          There is nothing to pair in the app and no code. A watch that is paired with your phone in
          the system is linked to Revon on that phone through Google&apos;s Wearable Data Layer,
          which is part of Google Play services and only connects the two apps because they have the
          same app ID and signing key. Your phone lists the watch under Connected devices by itself.
          Because the system&apos;s pairing is the link, the watch app has no Logout.
        </P>
        <Table
          head={["Permission or capability", "What it is used for"]}
          rows={[
            [
              "Internet access and network state",
              "Map tiles only, through the watch's own connection or the phone's.",
            ],
            ["Vibration", "So you feel an alert on your wrist."],
            [
              "Wake lock and keeping the screen on",
              "The screen stays on while a ride or the invite is shown, and the app can turn the screen on when your phone asks the watch to show a ride.",
            ],
          ]}
        />
        <P>
          Android grants these when the app is installed, so the watch app shows no permission
          prompt. It asks for no location, contacts, storage or camera permission, and it does not
          read the watch&apos;s own position or any health data. Voice commands are not planned for
          watches.
        </P>
        <UL>
          <li>
            <strong className={strong}>Receives from your phone:</strong> once you tap Cast in Revon
            and pick the watch, what section 2 lists for a small display: the next turn, the
            navigation state, the distance and time left, the arrival time, your display name and
            settings, every alert, and the map data (your position and heading, the route line and
            the other riders). It does not receive the turn after the next one or your speed. While
            the invite to your group ride is open on your phone, the watch also gets the ride code
            and its join link and shows them as a QR code, and removes them when you close the
            invite.
          </li>
          <li>
            <strong className={strong}>Stores:</strong> a random ID for the app, the last light or
            dark theme your phone sent, and recently loaded map tiles (section 4). The ride is held
            in memory only. The app&apos;s data is left out of Android backups.
          </li>
          <li>
            <strong className={strong}>Sends:</strong> to your phone, what section 3 lists and
            whether the watch has a rotating crown. To the map tile provider, tile requests. An SOS
            request goes to your phone only when you start one with three quick taps, and the SOS is
            raised only if you let the five second countdown run out (section 3). The watch sends no
            other commands.
          </li>
          <li>
            <strong className={strong}>Account, advertising and analytics:</strong> none. No crash
            reporting either.
          </li>
          <li>
            <strong className={strong}>Remove everything:</strong> uninstall RevonCompanion from the
            watch, or clear its data in the watch&apos;s settings.
          </li>
        </UL>
      </>
    ),
  },
  {
    id: "apple-watch",
    title: "Apple Watch (planned)",
    body: (
      <>
        <P>
          There is no RevonCompanion app for Apple Watch, and nothing for Apple Watch is available
          yet.
        </P>
        <P>
          What is planned is not a watch app. The Revon iPhone app would show the ride as a Live
          Activity, which iOS also shows on a paired Apple Watch, so the watch would show what the
          iPhone&apos;s Lock Screen shows. It would be part of Revon and covered by the Revon
          Privacy Policy, and no app would be installed on the watch. We do not have a date. This
          section will be rewritten from the finished feature before it is released.
        </P>
      </>
    ),
  },
  {
    id: "link",
    title: "Pairing and how the link is protected",
    body: (
      <>
        <P>
          A phone or tablet running RevonCompanion is paired with your phone once. In Revon, open
          Settings, then Connected devices, then Add a device. Both screens show the same six-digit
          code, and nothing is paired unless you confirm on both.
        </P>
        <P>
          The two devices then talk over Bluetooth Low Energy, device to device, with no server in
          between. The display advertises and your phone connects to it. The app itself encrypts
          what they exchange after pairing: a P-256 key agreement, HKDF-SHA-256 and AES-256-GCM,
          with new keys for every connection. While it waits, a paired display advertises a short
          tag that only your phone can recognise, and the tag changes at least every 15 minutes.
        </P>
        <P>
          A Wear OS watch uses Google&apos;s Wearable Data Layer instead (section 7). Revon adds no
          pairing or encryption of its own to that link: Google Play services provides it, and
          Google&apos;s own terms and privacy policy apply.
        </P>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    body: (
      <>
        <P>
          We do not sell personal data and we do not share it for advertising. RevonCompanion sends
          nothing to Velobits. These are the only other parties involved.
        </P>
        <Table
          head={["Provider", "What it does", "What it receives"]}
          rows={[
            [
              "OpenFreeMap (tiles.openfreemap.org), which serves OpenStreetMap data",
              "Supplies the map style and the map tiles that the display draws. It is a public server run by a third party.",
              "The device's IP address and which tiles it asks for, which are the tiles of the area on screen. On a watch the request goes through the watch's own connection or the phone's.",
            ],
            [
              "Google (Wearable Data Layer, part of Google Play services)",
              "Carries the link between your phone and a Wear OS watch.",
              "What your phone sends to the watch and what the watch sends back, as described above. Google's own terms and privacy policy apply.",
            ],
            [
              "The app store you install from",
              "Distributes the app and its updates.",
              "What its own policy describes.",
            ],
          ]}
        />
      </>
    ),
  },
  {
    id: "remove",
    title: "Remove everything",
    body: (
      <>
        <UL>
          <li>
            <strong className={strong}>Logout, on a phone or tablet:</strong> tap Logout on the
            &quot;Searching for host&quot; screen. The display deletes its pairing and goes back to
            its Pair screen. If your phone is connected at that moment, it is told and removes the
            display from its list.
          </li>
          <li>
            <strong className={strong}>From your phone:</strong> in Revon, open Settings, then
            Connected devices, pick the display and tap Remove device. A display that is connected
            is told to delete its pairing. One that is not connected keeps its copy until you tap
            Logout on it. Your phone no longer recognises it and sends it nothing.
          </li>
          <li>
            <strong className={strong}>Turn the feature off:</strong> the Connected devices switch
            in Revon stops your phone from looking for and connecting to RevonCompanion. It does not
            affect a Wear OS watch.
          </li>
          <li>
            <strong className={strong}>Uninstall:</strong> uninstalling RevonCompanion, or clearing
            its data in the system settings, deletes everything it keeps: the pairing, its random
            ID, the saved theme on a watch and the stored map tiles.
          </li>
        </UL>
        <P>
          There is no RevonCompanion account to delete and nothing held by Velobits. The{" "}
          <A href="/app/revon/delete-account">Revon account deletion page</A> says how to delete
          your Revon account.
        </P>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    body: (
      <>
        <P>
          Velobits holds no data from RevonCompanion, so there is nothing for us to export, correct
          or erase for it. The data in your Revon account, and your rights over it, are described in
          the <A href="/app/revon/privacy">Revon Privacy Policy</A>.
        </P>
        <P>
          Depending on where you live (for example the EU, the UK or California) you may have the
          right to access, correct, export or erase your data, to object to or restrict how it is
          used, and to complain to your data protection authority. Email{" "}
          <A href={`mailto:${MAIL}`}>{MAIL}</A> and we will reply within 30 days.
        </P>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <P>
        RevonCompanion is not directed to children under 13, or under the minimum age in your
        country. It has no account and sends nothing to Velobits.
      </P>
    ),
  },
  {
    id: "other-policies",
    title: "Other Velobits policies",
    body: (
      <P>
        This policy covers RevonCompanion only. Revon has its own{" "}
        <A href="/app/revon/privacy">Privacy Policy</A>, which also covers the phone side of
        connected displays, and the Velobits website has its own{" "}
        <A href="/legal/privacy">Privacy Policy</A>. The rules for using RevonCompanion are in its{" "}
        <A href="/app/revon-companion/terms">Terms of Service</A>.
      </P>
    ),
  },
  {
    id: "store-summary",
    title: "Summary for app store listings",
    body: (
      <>
        <P>
          The same information as above, grouped the way app stores ask for it. The sections above
          are the full policy.
        </P>
        <Table
          head={["Category", "RevonCompanion", "Notes"]}
          rows={[
            [
              "Data collected by Velobits",
              "None.",
              "The app has no account and never contacts a Velobits server.",
            ],
            [
              "Location",
              "The app does not read the device's own location and asks for no location permission.",
              "It shows the position, the route and the riders that your own phone sends it, and holds them in memory only.",
            ],
            [
              "Personal info",
              "Not collected. Your display name and the names of the riders in your ride are shown on screen during a ride.",
              "Held in memory only.",
            ],
            [
              "Nearby devices (Android)",
              "A Bluetooth link to your own phone.",
              "Encrypted by the app between the two devices. Not used to work out location.",
            ],
            [
              "Map tiles",
              "Requests to the OpenStreetMap tile provider, OpenFreeMap.",
              "It sees the device's IP address and which tiles it asks for.",
            ],
            [
              "Not used",
              "Location, contacts, storage and camera permissions. Advertising, analytics and crash reporting.",
              "RevonCompanion has no ads and no payments. The Android build includes Firebase&apos;s core library with no Firebase product, which collects nothing. The microphone is not used in this version: voice commands are planned, see section 5.",
            ],
            [
              "Security and control",
              "Data is encrypted in transit.",
              "Logout or uninstalling removes what the app keeps, see section 11.",
            ],
          ]}
        />
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <P>
        If we change this policy we will update the date at the top. If a change significantly
        affects how your data is used, we will say so on this page before it applies.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <P>
        Velobits · <A href={`mailto:${MAIL}`}>{MAIL}</A> · {brand.domain.replace("https://", "")}
      </P>
    ),
  },
];

export default function RevonCompanionPrivacyPage() {
  return (
    <LegalDocument
      eyebrow="RevonCompanion · Legal"
      title="Privacy Policy"
      updated={UPDATED}
      summary={
        <>
          <p className="text-[0.95rem] font-semibold text-foreground">The short version</p>
          <UL>
            <li>
              RevonCompanion shows the ride from your own phone on a second screen. It has no
              account and sends nothing to Velobits.
            </li>
            <li>
              Your phone sends it the ride only after you tap Cast in Revon and pick that display.
              It never receives your Medical ID, phone numbers, email address, ride history, saved
              places or bike details.
            </li>
            <li>
              The only thing it fetches from the internet is map tiles. The tile provider sees the
              device&apos;s IP address and which tiles it asks for.
            </li>
            <li>
              No ads, no analytics and no crash reporting. Logout or uninstalling removes what it
              keeps.
            </li>
            <li>
              This policy covers Android and Wear OS. iOS and Apple Watch are planned and not
              available yet.
            </li>
          </UL>
        </>
      }
      sections={sections}
      sibling={{ label: "Terms of Service →", href: "/app/revon-companion/terms" }}
    />
  );
}
