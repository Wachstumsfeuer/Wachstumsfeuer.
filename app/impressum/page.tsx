import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

export default function ImprintPage() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Wachstumsfeuer</h2>
        <p>Hier findest du Buchempfehlungen und eine Vorschau auf die Streetwear-Kollektion.
          Bestellungen sind über diese Website derzeit nicht möglich.</p>
      </section>
      <Link href="/datenschutz">Zur Datenschutzerklärung</Link>
    </LegalPage>
  );
}
