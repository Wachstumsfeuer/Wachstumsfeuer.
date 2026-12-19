import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

export const metadata: Metadata = { title: "Datenschutz", robots: { index: false } };

const host = process.env.VERCEL === "1"
  ? { name: "Vercel Inc.", terms: "https://vercel.com/legal/dpa" }
  : { name: "Netlify, Inc.", terms: "https://www.netlify.com/pdf/netlify-dpa.pdf" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <section>
        <h2>Aufruf der Website</h2>
        <p>Die Seiten und Bilder werden über {host.name} (USA) ausgeliefert. Dabei verarbeitet
          der Hostinganbieter insbesondere deine IP-Adresse, den Zeitpunkt, die angeforderte
          Adresse, den Antwortstatus sowie Angaben zu Browser und Betriebssystem. Je nach
          Browsereinstellung kann auch die zuvor besuchte Seite übermittelt werden.</p>
        <p>Diese Daten dienen der Auslieferung, der Fehlersuche und dem Schutz vor Missbrauch.
          Rechtsgrundlage ist mein berechtigtes Interesse an einem sicheren und zuverlässigen
          Betrieb gemäß Art. 6 Abs. 1 Buchst. f DSGVO. Ohne Übermittlung der technischen
          Verbindungsdaten kann dein Browser die Seite nicht abrufen.</p>
        <p>Protokolldaten werden für die technische Fehleranalyse und die Untersuchung von
          Sicherheitsvorfällen benötigt. {process.env.HOST_RETENTION ||
            (process.env.VERCEL === "1" ? "Die genaue Speicherdauer wird noch geprüft." :
              "Im aktuellen Tarif kann ich Anfragedaten der letzten 24 Stunden einsehen. Für interne Protokolle und Sicherungskopien gelten eigene Löschzyklen von Netlify. Deren genaue Dauer wird noch geklärt.")}</p>
        <p>Der Anbieter kann Unterauftragnehmer einsetzen und Daten auch außerhalb des
          Europäischen Wirtschaftsraums verarbeiten, insbesondere in den USA.
          {" "}{process.env.HOST_TRANSFERS || (process.env.VERCEL === "1"
            ? "Welche Garantien im konkreten Fall gelten, wird noch geprüft."
            : "Für Übermittlungen an Netlify in den USA sieht Abschnitt 14 des Vertrags zur Auftragsverarbeitung vorrangig das EU-US Data Privacy Framework vor. Soweit dieser Rahmen nicht greift, sieht der Vertrag die Standardvertragsklauseln der Europäischen Kommission vor.")}
          {" "}<a href={host.terms} rel="noreferrer">Informationen zur Auftragsverarbeitung bei {host.name}</a>.
          Eine Kopie der geltenden Garantien kannst du über die oben genannte Adresse anfordern.</p>
      </section>
      {process.env.VERCEL !== "1" && (
        <section>
          <h2>Besucherstatistik mit Netlify Web Analytics</h2>
          <p>Netlify wertet die Anfragen an seine Server aus und zeigt mir zusammengefasste
            Statistiken zu Besuchen und Seitenaufrufen. Um Besuche innerhalb eines Zeitraums
            zu zählen, unterscheidet Netlify IP-Adressen. Für diese Auswertung setzt
            Netlify laut eigenen Angaben keine Analyse-Cookies ein.</p>
          <p>Ich nutze die Statistik, um zu erkennen, welche Inhalte gefragt sind und wo
            Seitenaufrufe fehlschlagen. Auf dieses berechtigte Interesse stütze ich die
            Verarbeitung gemäß Art. 6 Abs. 1 Buchst. f DSGVO. Informationen zum Widerspruch
            findest du unter „Deine Rechte“. Mehr zur
            {" "}<a href="https://docs.netlify.com/manage/monitoring/web-analytics/how-web-analytics-works/" rel="noreferrer">Funktionsweise der Statistik</a>.</p>
        </section>
      )}
      <section>
        <h2>Büchersuche und Produktvorschau</h2>
        <p>Die Suche filtert die Bücher direkt in deinem Browser. Deine Suchbegriffe werden
          dabei nicht an einen Suchdienst gesendet. Die Website bindet keine eigenen
          Analyse- oder Werbepixel ein. Die Produktbilder sind lokal hinterlegt.
          Im Shop kannst du derzeit keine Bestellung aufgeben.</p>
      </section>
      <section>
        <h2>Kontakt per E-Mail</h2>
        <p>Wenn du mir schreibst, verarbeite ich deine E-Mail-Adresse, gegebenenfalls deinen
          Namen und den Inhalt deiner Nachricht, um dir zu antworten. Ich nutze Outlook.com von Microsoft Ireland Operations Limited (Irland). Microsoft verarbeitet dabei auch technische Angaben zur Zustellung. Eine Verarbeitung in den USA ist möglich. Microsoft beschreibt dafür unter anderem das EU-US Data Privacy Framework und Standardvertragsklauseln in den <a href="https://www.microsoft.com/de-de/privacy/privacystatement" rel="noreferrer">Datenschutzbestimmungen</a>. Für allgemeine Anfragen beruht das auf meinem
          berechtigten Interesse an der Kommunikation (Art. 6 Abs. 1 Buchst. f DSGVO).
          Bei Anfragen zu einem Vertrag mit dir gilt Art. 6 Abs. 1 Buchst. b DSGVO.</p>
        <p>Ich lösche die Korrespondenz, sobald die Anfrage abschließend geklärt ist,
          sofern keine gesetzlichen Aufbewahrungspflichten bestehen oder die Nachrichten
          noch zur Klärung von Rechtsansprüchen erforderlich sind.</p>
      </section>
      <section>
        <h2>Deine Rechte</h2>
        <p>Unter den gesetzlichen Voraussetzungen kannst du Auskunft, Berichtigung,
          Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen.
          Wende dich dafür an die oben genannte Kontaktadresse. Du kannst dich außerdem
          bei einer Datenschutzaufsichtsbehörde beschweren, etwa an deinem Wohnort.</p>
        <p><strong>Widerspruch nach Art. 21 DSGVO</strong></p>
        <p>Beruht die Verarbeitung auf berechtigten Interessen, kannst du ihr jederzeit
          aus Gründen deiner besonderen Situation widersprechen. Ich verarbeite die
          betroffenen Daten dann nur weiter, wenn ich zwingende schutzwürdige Gründe
          nachweisen kann, die deine Interessen, Rechte und Freiheiten überwiegen,
          oder wenn dies der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen dient.</p>
      </section>
    </LegalPage>
  );
}
