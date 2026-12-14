import type { Metadata } from "next";
import LegalDocument, { A, P, UL, type LegalSectionData } from "@/components/legal/LegalDocument";
import { brand } from "@/lib/site-content";

const UPDATED = "8 December 2026";
const MAIL = brand.contactEmail;

export const metadata: Metadata = {
  title: "RevonCompanion Terms of Service | Velobits",
  description:
    "The terms for using RevonCompanion, the second screen for the Revon motorcycle ride app, including riding safely with a display and what the app depends on.",
  alternates: { canonical: `${brand.domain}/app/revon-companion/terms` },
  robots: { index: true, follow: true },
};

const strong = "text-foreground";

const sections: LegalSectionData[] = [
  {
    id: "agreement",
    title: "Agreement",
    body: (
      <>
        <P>
          These terms govern your use of RevonCompanion, the second screen for the Revon app, made
          by Velobits (&quot;Velobits&quot;, &quot;we&quot;, &quot;us&quot;). By installing or using
          RevonCompanion you agree to them. If you do not agree, please do not use the app.
        </P>
        <P>
          RevonCompanion only works with Revon on your phone, so the{" "}
          <A href="/app/revon/terms">Revon Terms of Service</A> apply to your ride, your account and
          everything your phone does. Our <A href="/app/revon-companion/privacy">Privacy Policy</A>{" "}
          explains what RevonCompanion receives and keeps, and is part of this agreement.
        </P>
      </>
    ),
  },
  {
    id: "safety",
    title: "Ride safely: important",
    body: (
      <>
        <P>
          Riding a motorcycle is dangerous. RevonCompanion is a second screen for Revon. It is an
          aid, not a safety device, and it does not replace your judgement, your training or the
          law.
        </P>
        <UL>
          <li>
            <strong className={strong}>Keep your attention on the road.</strong> Set the display up,
            mount it securely and pair it before you ride. Do not operate a display or a watch while
            you are moving. Stop in a safe place to read more than a glance or to touch the screen.
          </li>
          <li>
            <strong className={strong}>You stay responsible.</strong> You are responsible for how
            and where a display is mounted, for whether using a screen on your bike or your wrist is
            allowed where you ride, and for how you ride.
          </li>
          <li>
            <strong className={strong}>A display can be late or wrong.</strong> It shows what your
            phone sends. It can lose its connection, run out of battery, show a turn or an alert
            late, or not show it at all. Maps, routes and positions can be wrong, and the map needs
            an internet connection. Use your own eyes and follow traffic laws and signs.
          </li>
          <li>
            <strong className={strong}>SOS is not an emergency service.</strong> A display shows the
            SOS alerts of your ride, and you can raise your own from it with three quick taps and a
            five second countdown that you can cancel. An SOS only alerts the riders in your group
            ride, through your phone. It does not contact the police, an ambulance or any rescue
            service, and it may not go out if the display has lost its link to your phone or your
            phone has no signal. In an emergency, call your local emergency number first.
          </li>
          <li>
            <strong className={strong}>You ride at your own risk.</strong> You are responsible for
            your bike, your gear, your licence, your insurance and how you ride.
          </li>
        </UL>
      </>
    ),
  },
  {
    id: "how-it-works",
    title: "What RevonCompanion needs",
    body: (
      <UL>
        <li>
          RevonCompanion has no account. It shows a ride only when Revon on your phone casts one to
          it, so you need Revon and a Revon account on the phone.
        </li>
        <li>
          A phone or tablet is paired with your phone by a six-digit code that you confirm on both
          screens. Pair only devices you control.
        </li>
        <li>
          Anyone who can see the display can see your ride, including the names and positions of the
          riders in it. Tap Logout before you give a device to someone else.
        </li>
        <li>
          On a Wear OS watch, RevonCompanion is part of Revon and works only with Revon on the phone
          the watch is paired with.
        </li>
      </UL>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <P>You agree not to:</P>
        <UL>
          <li>use RevonCompanion to break the law or to ride unsafely;</li>
          <li>
            interfere with RevonCompanion, Revon or the services they rely on, probe or bypass their
            security, or overload them;
          </li>
          <li>copy, scrape, reverse engineer or resell the app, except where the law allows it.</li>
        </UL>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Maps and other services",
    body: (
      <P>
        RevonCompanion draws its map from OpenStreetMap data served by OpenFreeMap, and a Wear OS
        watch reaches your phone through Google Play services. Your use of the map is also subject
        to the provider&apos;s terms. Map data from OpenStreetMap is © OpenStreetMap contributors.
        These services can change or become unavailable, which can affect RevonCompanion.
      </P>
    ),
  },
  {
    id: "ownership",
    title: "Our rights",
    body: (
      <P>
        RevonCompanion, its name, logo and design belong to Velobits and its licensors. We give you
        a personal, non-exclusive, non-transferable licence to use the app for your own
        non-commercial riding for as long as you follow these terms.
      </P>
    ),
  },
  {
    id: "availability",
    title: "Changes and availability",
    body: (
      <P>
        RevonCompanion is still growing, and there are no purchases or payments in it. These terms
        cover RevonCompanion on Android and Wear OS. Versions for iOS and Apple Watch are planned,
        and we do not promise that they will be released or when. We may add, change or remove
        features, and we cannot promise the app will always be available or error free. We may
        update the app and these terms.
      </P>
    ),
  },
  {
    id: "termination",
    title: "Stopping",
    body: (
      <P>
        You can stop using RevonCompanion at any time: tap Logout and uninstall it. Sections that by
        their nature should continue (including safety, disclaimers and liability) continue after
        that.
      </P>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimers and liability",
    body: (
      <>
        <P>
          RevonCompanion is provided &quot;as is&quot; and &quot;as available&quot;. To the extent
          the law allows, we do not promise that it will be accurate, uninterrupted or suited to a
          particular purpose.
        </P>
        <P>
          To the extent the law allows, Velobits is not liable for indirect or consequential loss,
          or for loss or injury that results from riding, from another rider&apos;s actions, from a
          delayed or missing alert, or from reliance on a map, route or position. Nothing in these
          terms limits liability that cannot be limited by law, including for death or personal
          injury caused by our negligence, or for fraud. Your statutory consumer rights are not
          affected.
        </P>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <P>
        These terms are governed by the laws of the country where Velobits is established, and its
        courts have jurisdiction, except that mandatory consumer protections in the country where
        you live still apply to you.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <P>
        If we change these terms we will update the date at the top. Using RevonCompanion after a
        change means you accept it.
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

export default function RevonCompanionTermsPage() {
  return (
    <LegalDocument
      eyebrow="RevonCompanion · Legal"
      title="Terms of Service"
      updated={UPDATED}
      summary={
        <>
          <p className="text-[0.95rem] font-semibold text-foreground">The short version</p>
          <UL>
            <li>
              RevonCompanion is a second screen for Revon. It is an aid, not a safety device: keep
              your eyes on the road.
            </li>
            <li>Set it up before you ride, and do not operate it while you are moving.</li>
            <li>
              It can lose its connection or show something late, and it does not call emergency
              services.
            </li>
            <li>
              It needs Revon on your phone, and the Revon Terms of Service apply to your ride.
            </li>
          </UL>
        </>
      }
      sections={sections}
      sibling={{ label: "← Privacy Policy", href: "/app/revon-companion/privacy" }}
    />
  );
}
