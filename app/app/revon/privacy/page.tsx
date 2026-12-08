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

export const metadata: Metadata = {
  title: "Revon Privacy Policy | Velobits",
  description:
    "How the Revon group motorcycle ride app collects, uses and shares your data, including location, profile and ride information.",
  alternates: { canonical: `${brand.domain}/app/revon/privacy` },
  robots: { index: true, follow: true },
};

const sections: LegalSectionData[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <P>
          Revon is a group motorcycle ride app made by Velobits (&quot;Velobits&quot;,
          &quot;we&quot;, &quot;us&quot;). This policy explains what the Revon mobile app collects,
          why, who it is shared with and what control you have. It covers the Revon app on Android
          and iOS and, as they are released, its companion displays (see section 4). The Velobits
          website and FixMyText have their own policies (see section 11).
        </P>
        <P>
          Questions or requests: <A href={`mailto:${MAIL}`}>{MAIL}</A>.
        </P>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <P>We collect only what Revon needs to work. There are no ads in Revon.</P>
        <Table
          head={["Data", "Why we need it", "Where it lives"]}
          rows={[
            [
              "Account: email address, sign-in method, and your name and photo if you sign in with Google. Passwords are handled by Google Firebase Authentication and are never visible to us.",
              "To create your account and sign you in.",
              "Firebase Authentication",
            ],
            [
              "Mobile number, verified with an SMS code.",
              "Every Revon account must have a verified number so riders in a group know who they are riding with.",
              "Firebase Authentication and your profile",
            ],
            [
              "Profile: display name, profile photo, and whether riders may call you.",
              "To show who you are in a group.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "App settings: the country you ride in, your units (distance, fuel economy, temperature), your theme and your map icon size.",
              "So Revon looks and measures the way you want, on every phone you sign in on. Your riding country starts from your phone's region. When you ride in another country, Revon may use your device location to suggest your riding country, and it asks before changing it.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "Ride history: the path, distance, time, speeds and stops of each ride you take, and the names of the riders you rode with.",
              "So you can look back on your rides, and see them on any phone you sign in on.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "Bikes: for each bike a name, vehicle number, RC number, a hidden registration number and, if you add one, a photo.",
              "To keep your garage and your riding profile.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "Paired displays (coming soon): for each display you pair, its name, an ID, a key created when you pair, the date, and your preferences for that display.",
              "So your phone recognises your own display and sends it your ride.",
              "Your phone only, with the key in the phone's secure storage: not on your account and not on our servers. The display keeps its own copy of the pairing.",
            ],
            [
              "Bike model suggestions: if you add a bike that is not in the list, the brand and model name you typed. Nothing else about the bike is sent: not the vehicle number, registration number or photo. The suggestion is stored with your account ID and the time you sent it, so abuse can be traced and the entry removed with your account.",
              "So the model can be reviewed and added to the shared bike list for all riders.",
              "A review queue in Firebase Realtime Database. Once approved, the brand and model name can appear in the bike list shown to every rider, without your account ID.",
            ],
            [
              "Saved places: when you star a destination, its name, address, coordinates and which map provider it came from.",
              "So you can go back to places you use often. Optional: nothing is saved unless you choose to.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "Medical ID (optional health information): medications, allergies, medical conditions, organ donor choice, insurance policy number, notes, and the primary emergency contact you choose.",
              "To help the people riding with you, and anyone who helps you, if you need help. See who sees it in section 4.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "Emergency contacts: up to three (name, number, relationship). Blood group and date of birth if you add them.",
              "To hold emergency details you choose to add.",
              "Your account in Firebase Realtime Database, and a copy on your phone",
            ],
            [
              "Precise location, including speed and heading, while you use Revon. During a group ride this continues in the background, and so does a solo ride from the moment you pick a companion display with Cast until the cast ends (Stop casting, or closing the ride view), so the display keeps working with the phone locked. It stays on while the link to that display is down, because Android does not let Revon start it again from the background. Riders without a display, and riders who do not cast, are never asked for it. Your phone shows a notification or indicator while it does.",
              "To show you on the group map, work out who is ahead or behind, detect a missed turn and arrival, and navigate.",
              "Firebase Realtime Database for group rides. For solo rides it is used on your phone and saved to your ride history.",
            ],
            [
              "Ride activity: ride code, destination, regroup point, who is in the ride, rider status (for example fuel stop), SOS alerts and their type, hand signals and ride alerts, with timestamps.",
              "To run the ride for everyone in it.",
              "Firebase Realtime Database",
            ],
            [
              "Places you search for, nearby places you look up and routes you request.",
              "To find destinations and compute routes.",
              "Sent to the map provider you choose, see section 5",
            ],
            [
              "Photos you pick or take for your profile picture, a bike or a ride card background, and cards and invite images you save to your photo library.",
              "To personalise your profile and bikes and let you keep and share cards.",
              "Profile and bike photos: your account. Saved cards and invite images: your phone.",
            ],
            [
              "Technical data such as IP address, device and app version.",
              "Created automatically when the app talks to the services in section 5.",
              "Those service providers",
            ],
          ]}
        />
        <P>
          <strong className="text-foreground">Medical ID is sensitive health information.</strong>{" "}
          It is optional: you add only what you want, and you can change or remove any of it at any
          time. We use it only for the purposes in section 4, and we handle it on the basis of your
          consent, which you withdraw by removing it or by deleting your account.
        </P>
        <P>
          Revon does not read your contacts or microphone, does not use an advertising ID, and does
          not include advertising, analytics or crash-reporting software. The companion apps for
          displays have none of these in this release either. The app asks permission before it uses
          location, camera, photos or notifications, and for nearby devices (Bluetooth) when you add
          a display, and you can withdraw each in your phone settings.
        </P>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your data",
    body: (
      <UL>
        <li>
          To provide Revon: sign-in, group rides, live map, navigation, alerts, SOS and signals.
        </li>
        <li>To verify your mobile number and keep accounts secure and free of abuse.</li>
        <li>To respond to your requests and to fix problems.</li>
        <li>To meet legal obligations.</li>
      </UL>
    ),
  },
  {
    id: "who-sees-what",
    title: "Who sees what",
    body: (
      <>
        <P>
          Other riders only see you when you share a ride with them. Joining a ride is by a code, an
          invite link or a QR code, and the host can lock a ride.
        </P>
        <Table
          head={["Who", "What they can see"]}
          rows={[
            [
              "Riders in your ride",
              "Your name, your colour on the map, your status, your live position, speed and heading, whether you are off the route or have arrived, your SOS alert and type, and the hand signals you send. Your mobile number only if you allow riders to call you.",
            ],
            [
              "Riders in your ride, only while you have an SOS active, and anyone you share your card with",
              "Your Medical ID: medications, allergies, medical conditions, organ donor choice, insurance policy number, notes and your primary emergency contact. It is shown to the riders in the same group only while an SOS from you is active, and on a Medical ID card only when you choose to share that card.",
            ],
            [
              "Only you",
              "Your ride history, your saved places, your bikes (including the vehicle, RC and registration numbers and any bike photo), your settings, your email address, your blood group and date of birth, and your emergency contacts other than the primary contact you choose to put on your Medical ID.",
            ],
          ]}
        />
        <P>
          <strong className="text-foreground">Bike suggestions.</strong> Your bikes are private to
          you. The only exception is a bike model you suggest because it is missing from the list:
          its brand and model name alone are reviewed (we can see which account sent it, to deal
          with abuse), and if approved they become part of the bike list that every rider sees.
        </P>
        <P>
          <strong className="text-foreground">Companion displays (coming soon).</strong> A display
          you pair with your phone, such as the RevonCompanion app on a spare phone or tablet on
          your bike, a Wear OS watch or Android Auto, shows your ride on a second screen. Nothing of
          your ride goes to RevonCompanion or a watch until you tap Cast in Revon and pick that
          device, and the ride is shown on one device at a time. A device that is connected but not
          chosen gets only your display name and its settings (your units, clock format and theme,
          and whether it shows alerts and plays their sound), and a watch can also show the invite
          described below.
        </P>
        <P>
          What the device you chose receives depends on its screen size. Every size gets the next
          turn (the manoeuvre, the instruction and the distance), the navigation state and
          destination name, distance and time left, arrival time, your display name, your units,
          theme and clock settings, and every alert your phone shows: SOS and its kind, hazards,
          hand signals, heads-ups, status changes, and riders joining and leaving. To draw the map,
          displays also get your position and heading, the route line, and the names, colours,
          statuses and positions of the other riders in your ride. Phone-sized and larger screens
          add the turn after and your speed, and a phone-sized display that draws no map shows how
          many riders are ahead and behind instead. Any display that draws the map also gets where
          an alert happened and, for the other riders, their heading, speed, how recent their
          position is and their distance to go. Android Auto is the Revon phone app drawn on your
          car or bike screen, so it shows what the phone shows.
        </P>
        <P>
          While the invite to your group ride is open on your phone, a Wear OS watch also gets the
          ride code and its join link and shows them as a QR code for another rider to scan, whether
          or not you chose the watch with Cast. They are removed from the watch when you close the
          invite, the watch does not store them, and RevonCompanion on a phone or tablet never
          receives them. A display never receives your Medical ID, phone numbers, email address,
          account ID, sign-in details, ride history, saved places or bike details.
        </P>
        <P>
          A display has no account and never signs in: pairing takes its place. The RevonCompanion
          and watch apps never contact a Velobits server, and have no analytics or crash reporting
          in this release. The one thing they fetch from the internet is map tiles. RevonCompanion
          asks the OpenStreetMap tile provider that Revon uses (see section 5) for the tiles of the
          area on screen, only when the device has a connection, and that provider sees the
          device&apos;s IP address and which tiles it asks for, as it does for your phone. Without a
          connection the display contacts nobody; passing the tiles on from your phone over a
          private Wi-Fi link between the two devices is planned. The watch app fetches map tiles in
          the same way, through the watch&apos;s own connection or the phone&apos;s, and nothing
          else.
        </P>
        <P>
          Your phone and RevonCompanion talk over Bluetooth, from one device to the other and not
          through our servers, encrypted between the two devices after you confirm the same
          six-digit code on both screens; that is how a phone or tablet is paired, once. When the
          planned private Wi-Fi link arrives, its name and password will travel over that encrypted
          Bluetooth link. A watch is not paired inside Revon: a watch you have paired with your
          phone in the system is used as it is, with no code, your phone lists it under Connected
          devices by itself, and Revon stores nothing about it. The phone and watch talk through
          Google&apos;s Wearable Data Layer, and Android Auto is drawn by the phone app on the car
          or bike screen. Those two are Google services and follow Google&apos;s own terms and
          privacy policy. The map on a display is always OpenStreetMap; Google&apos;s map is never
          shown on a display.
        </P>
        <P>
          A display keeps the pairing (your phone&apos;s ID and name, a key and the date) in the
          system&apos;s secure storage. The ride is held in memory only and is gone when the app
          closes, and a display keeps no ride log. The watch app holds no pairing: it keeps only a
          random ID of its own and the theme your phone last used. Your phone keeps the list of
          paired displays (ID, name, key, date and your preferences for each); it is not on your
          account or on a server.
        </P>
        <P>
          The link carries commands from a display to your phone, and each acts exactly as the same
          button on the phone does: report a hazard, send a hand signal, heads-up or all OK, set
          your status, ask for a hand, mute, ask how far or for the next turn, and raise or clear an
          SOS. In this release an SOS is the only one a display has a control for; the others exist
          on your phone only. An SOS from a display needs a second confirmation by touch or a
          button, never by voice alone, and it opens your phone&apos;s SOS screen. On RevonCompanion
          and on a watch that touch is three quick taps on the screen, not on a button and not on an
          alert (a tap on an alert, such as another rider&apos;s SOS, only closes it), followed by a
          five second countdown that you can cancel. When the countdown starts, the display asks
          your phone whether an SOS can be sent; your phone only answers yes or no and alerts
          nobody. If you do not cancel, the display confirms when the countdown ends, and only then
          does your phone alert your group and open its SOS screen, as if you had started the SOS
          there. Cancelling sends nothing more. Nothing but that request and its confirmation leaves
          the display: no location and no sound. Your phone refuses it when you are not in a group
          ride, when another phone is sharing the ride, or when commands from displays are turned
          off, and the display then says that the SOS was not sent. You can turn commands from
          displays off on your phone.
        </P>
        <P>
          Remove a pairing with Logout on the display or with Remove device on your phone, in
          Settings under Connected devices. Each tells the other to forget it when the two are
          connected. A display that is not connected when you remove it keeps its copy of the
          pairing, which your phone no longer uses, until you use Logout on it. Turning Connected
          devices off on the same screen disconnects RevonCompanion and stops your phone looking for
          it. It does not affect a watch, which is shown nothing until you cast to it.
        </P>
        <P>
          <strong className="text-foreground">Voice commands (coming soon).</strong> RevonCompanion
          on Android and iOS, but not on watches, will let you speak commands. The microphone is
          used only while you hold or tap the talk button, for a few seconds. Speech is recognised
          on the device: the app refuses network recognition, and uses a model bundled with the app
          where the system has no on-device recogniser. Audio is not recorded, stored or sent
          anywhere, and only the recognised command goes to your phone.
        </P>
        <P>
          <strong className="text-foreground">Permissions we expect.</strong> Revon on Android:
          Nearby devices (Bluetooth scan and connect) to find a paired display, a connected-device
          foreground service to keep the link alive with the phone locked (planned), background
          location (already used for group rides) for navigation on a display with the phone locked,
          and Android Auto navigation access. Revon asks for Nearby devices only when you tap Add a
          device, uses it only to find and connect to RevonCompanion, and does not use Bluetooth to
          work out your location. On Android 11 and earlier there is no Nearby devices permission,
          and the system uses the location permission for a Bluetooth search instead.
          RevonCompanion: on Android, Nearby devices (Bluetooth advertise and connect), internet,
          network state and Wi-Fi state (for map tiles only), vibration, and biometric permissions
          that a library declares and the app does not use (the RevonCompanion Privacy Policy has
          the full list); Bluetooth on iOS, with the iOS app (planned); and on both, the microphone
          and speech recognition, with voice commands (planned). The watch app asks for internet and
          network state (for map tiles only), vibration (so you feel an alert) and a wake lock (so
          the screen stays on while a ride or an invite is shown). RevonCompanion asks for no
          location, contacts, storage or camera access and cannot draw over other apps. It uses the
          internet only for map tiles, and Wi-Fi only to join your phone&apos;s local link once that
          is added (planned). This is the list we expect today, and your phone shows what each app
          asks for.
        </P>
        <P>
          <strong className="text-foreground">Invite links and QR codes.</strong> An invite contains
          only the ride code, in a link like https://revon.velobits.dev/join/CODE or in a QR code
          that holds the same link. Anyone who has it can ask to join an unlocked ride and will then
          see what the first row above describes, so share it only with people you trust. A shared
          invite image holds the code, the link and the QR code, and nothing else about you.
        </P>
        <P>
          Your ride history lists the names of the riders you rode with, and their histories list
          yours. Rides you take part in keep your name in their record, as explained in section 7.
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
          We do not sell your personal data and we do not share it for advertising. We use these
          service providers to run Revon. Each receives only what its part of the app needs.
        </P>
        <Table
          head={["Provider", "What it does", "What it receives"]}
          rows={[
            [
              "Google (Firebase Authentication, Firebase Realtime Database, Google Sign-In)",
              "Sign-in, SMS verification and storage of profiles and live rides.",
              "Your account, profile, ride and location data as described above.",
            ],
            [
              "Google Maps Platform (Maps, Places, Routes)",
              "Map, place search, nearby places and routes when you choose the Google map source.",
              "Map views, your search text, coordinates and route requests, plus your IP address.",
            ],
            [
              "OpenStreetMap services (map tiles from OpenFreeMap, search from Photon, routing from Valhalla or OSRM, nearby places from Overpass)",
              "The same jobs when you choose the OpenStreetMap map source. These are public servers run by third parties.",
              "Map views, your search text, coordinates and route requests, plus your IP address.",
            ],
            [
              "Google (Wear OS Data Layer, Android Auto)",
              "Carry the link between your phone and a paired watch, and show Revon on a car or bike screen.",
              "What your phone sends to a watch or shows on the screen, as described in section 4. Google's own terms and privacy policy apply to those services.",
            ],
            [
              "Expo (EAS Update)",
              "Delivers app updates.",
              "Basic device and app version information when the app checks for an update.",
            ],
            [
              "Apple and Google (app stores) and your mobile carrier",
              "Distribute the app and deliver SMS verification codes.",
              "What their own policies describe.",
            ],
          ]}
        />
        <P>
          You choose the map source in Settings. A ride always shows on the source it was created
          with, so riders in one ride use the same map. We may also disclose data if the law
          requires it or to protect someone&apos;s safety.
        </P>
      </>
    ),
  },
  {
    id: "storage",
    title: "Where data is stored and how it is protected",
    body: (
      <P>
        Account, profile and ride data are stored by Google Firebase on Google&apos;s servers, which
        may be outside your country. Data travels over encrypted connections. Database rules limit
        your profile to you and a ride&apos;s live data to its members. No system is perfectly
        secure, so please use a strong password and keep your phone locked.
      </P>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <UL>
        <li>
          <strong className="text-foreground">Account and profile:</strong> until you delete your
          account.
        </li>
        <li>
          <strong className="text-foreground">Ride records:</strong> a ride can no longer be joined
          or resumed 24 hours after its last activity. We do not yet delete finished ride records
          automatically, so a record of a ride you took part in (your name, route points and the
          ride events) can remain in that ride&apos;s history. We are building automatic clean-up.
          You can ask us to erase your part of any ride at any time.
        </li>
        <li>
          <strong className="text-foreground">
            Settings, saved places, ride history, bikes, Medical ID and emergency contacts:
          </strong>{" "}
          kept on your account until you remove them or delete your account. Deleting your account
          through the deletion request deletes them too.
        </li>
        <li>
          <strong className="text-foreground">Paired displays:</strong> the list of displays is kept
          on your phone until you remove a pairing or uninstall Revon. A display holds your ride in
          memory only, and it is gone when the display app closes.
        </li>
        <li>
          <strong className="text-foreground">Bike model suggestions:</strong> a suggestion waiting
          in the review queue is kept with your account ID and the time you sent it, and is deleted
          with your account when you ask us to delete it. A model that has already been approved is
          part of the shared bike list and holds only its brand and model name.
        </li>
        <li>
          <strong className="text-foreground">On your phone:</strong> the copy Revon keeps on your
          phone, saved cards and invite images stay until you delete them or uninstall Revon.
        </li>
      </UL>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    body: (
      <>
        <UL>
          <li>
            Edit or remove your photo, blood group, date of birth, notes and emergency contacts in
            Settings.
          </li>
          <li>
            Decide whether riders can call you and whether your details appear in recorded rides, in
            Settings under Privacy.
          </li>
          <li>
            Turn off location permission. The group will then not see you, and Revon will tell you
            so.
          </li>
          <li>Remove a saved place one by one in Settings under Saved places.</li>
          <li>
            Remove a paired display, turn off commands from displays, or turn connected devices off
            altogether, in Settings under Connected devices.
          </li>
          <li>Leave a ride at any time.</li>
        </UL>
        <P>
          Depending on where you live (for example the EU, the UK or California) you may also have
          the right to access, correct, export or erase your data, to object to or restrict how it
          is used, and to complain to your data protection authority. Email{" "}
          <A href={`mailto:${MAIL}`}>{MAIL}</A> from the address on your account and we will reply
          within 30 days.
        </P>
      </>
    ),
  },
  {
    id: "delete-account",
    title: "Delete your account and data",
    body: (
      <>
        <P>
          To delete your account, email{" "}
          <A href={`mailto:${MAIL}?subject=Delete%20my%20Revon%20account`}>{MAIL}</A> with the
          subject &quot;Delete my Revon account&quot;. Your account and its data are deleted within
          14 days of us receiving it, and you can cancel by sending another email. The{" "}
          <strong className="text-foreground">Delete my account</strong> button in the app opens the
          page that explains this, with sample emails, what is deleted and what is kept:{" "}
          <A href="/app/revon/delete-account">velobits.dev/app/revon/delete-account</A>.
        </P>
        <P>
          Rides you took part in may keep a record of your name and route points, as explained in
          section 7. Ask us to erase these in the same email and we will.
        </P>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <P>
        Revon is not directed to children under 13, or under the minimum age in your country, and we
        do not knowingly collect their data. If you believe a child has created an account, email us
        and we will delete it.
      </P>
    ),
  },
  {
    id: "other-policies",
    title: "Other Velobits policies",
    body: (
      <P>
        This policy covers the Revon app only. The Velobits website has its own{" "}
        <A href="/legal/privacy">Privacy Policy</A>, and FixMyText (
        {brand.fixmytextUrl.replace("https://", "")}) is a separate product with its own policy.
        RevonCompanion, the app for companion displays, has its own{" "}
        <A href="/app/revon-companion/privacy">RevonCompanion Privacy Policy</A>.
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
          head={["Category", "What Revon collects", "Notes"]}
          rows={[
            [
              "Location",
              "Precise location, speed and heading while you use Revon, in the background during a group ride, and during a solo ride while it is cast to a companion display. Places you choose to save, with their coordinates.",
              "Live location is shown to the riders in your ride and is needed to run the app. Saved places are optional, added by you, private to your account and not shared.",
            ],
            [
              "Personal info",
              "Name, email address, mobile number, date of birth, emergency contacts, vehicle and registration numbers.",
              "Optional parts can be removed at any time.",
            ],
            [
              "Health info",
              "Medications, allergies, medical conditions, organ donor choice, insurance policy number, blood group, notes.",
              "Optional. Shown to your group only during your SOS, or on a card you share.",
            ],
            ["Photos", "Profile and bike photos you choose.", "Optional."],
            [
              "App activity",
              "Ride history, rides you join, SOS alerts, hand signals, app settings, and the brand and model of a bike you suggest for the shared list.",
              "Ride history is private to your account. A suggested bike model, with nothing else about the bike, may be added to a list every rider sees.",
            ],
            [
              "Nearby devices (coming soon)",
              "A Bluetooth connection to a display you pair.",
              "Asked for when you add a display, and not used to work out your location. Stays between your phone and your own display. Not sent to our servers. A display may fetch map tiles from the OpenStreetMap tile provider.",
            ],
            [
              "Voice commands (coming soon)",
              "A few seconds of speech while you hold or tap the talk button in RevonCompanion.",
              "Recognised on the device. Audio is not recorded, stored or sent. Only the recognised command goes to your phone.",
            ],
            [
              "Not collected",
              "Contacts, microphone, advertising ID, payments, advertising or analytics data.",
              "Revon has no ads and no payments today.",
            ],
            [
              "Security and control",
              "Data is encrypted in transit.",
              "You can delete your account and data, see section 9.",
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
        If we change this policy we will update the date at the top. If a change affects how we use
        your data in a significant way, we will tell you in the app before it applies.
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

export default function RevonPrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Revon · Legal"
      title="Privacy Policy"
      updated={UPDATED}
      summary={
        <>
          <p className="text-[0.95rem] font-semibold text-foreground">The short version</p>
          <UL>
            <li>
              Revon shares your live location with the riders in your ride, and with nobody else.
            </li>
            <li>
              Your phone number is shared only if you allow it. Your Medical ID is shown to your
              group only while you have an SOS active, or on a card you choose to share.
            </li>
            <li>We do not sell your data and Revon has no ads or tracking software.</li>
            <li>You can delete your account by email, and it is gone within 14 days.</li>
          </UL>
        </>
      }
      sections={sections}
      sibling={{ label: "Terms of Service →", href: "/app/revon/terms" }}
    />
  );
}
