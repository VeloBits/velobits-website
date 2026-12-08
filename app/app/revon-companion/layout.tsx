import LegalChrome from "@/components/legal/LegalChrome";

/** RevonCompanion-only pages: privacy policy and terms of service. */
export default function RevonCompanionLayout({ children }: { children: React.ReactNode }) {
  return <LegalChrome>{children}</LegalChrome>;
}
