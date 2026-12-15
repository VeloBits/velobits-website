import LegalChrome from "@/components/legal/LegalChrome";

/**
 * The help pages use the legal pages' chrome on purpose: the same navbar and footer on the site,
 * and the same `?embed=1` mode, so the apps can open a guide in their in-app browser with only
 * the guide showing.
 */
export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return <LegalChrome>{children}</LegalChrome>;
}
