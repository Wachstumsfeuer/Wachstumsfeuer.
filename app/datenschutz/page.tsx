import {partnerActive} from "@/data/partners";
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { email } from "@/components/footer";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <p>Diese Hinweise gelten für wachstumsfeuer.de und www.wachstumsfeuer.de.
        Die Seite ist eine geschützte Vorschau. Du kannst Bücher entdecken und den
        Warenkorb ausprobieren. Bestellungen und echte Zahlungen sind derzeit nicht möglich.</p>

      <section>
        <h2>Wenn du die Website öffnest</h2>
        <p>Ich nutze Netlify, Inc. (USA) für die Auslieferung der Seiten und Bilder.
          Netlify verarbeitet dabei deine IP-Adresse, Datum und Uhrzeit, die angeforderte
          Adresse, den Antwortstatus sowie Angaben zu Browser und Betriebssystem. Je nach
          Browsereinstellung kann auch die zuvor besuchte Seite übermittelt werden.</p>
        <p>Diese Daten brauche ich, um die Website bereitzustellen, Fehler zu beheben
          und Angriffe abzuwehren. Das sind meine berechtigten Interessen gemäß Art. 6
          Abs. 1 Buchst. f DSGVO. Du bist weder gesetzlich noch vertraglich zum Besuch
          verpflichtet. Ohne die erforderlichen Verbindungsdaten kann dein Browser die
          Seiten nicht laden.</p>
        <p>Netlify nennt im
          {" "}<a href="https://www.netlify.com/pdf/netlify-dpa.pdf#page=18" rel="noreferrer">Vertrag zur Auftragsverarbeitung</a>
          {" "}unter „Logging and Monitoring“ folgende Speicherfristen. Die Anzeigedauer
          in meiner Verwaltungsansicht kann kürzer sein.</p>
        <ul className="my-3 list-disc space-y-2 pl-5">
          <li>Verkehrs- und Zugriffsprotokolle des Auslieferungsnetzes bleiben 30 Tage
            online und bis zu 13 Monate im Archiv.</li>
          <li>Allgemeine Plattformprotokolle bleiben 90 Tage online und ein Jahr offline.</li>
          <li>Sicherheits- und Missbrauchsprotokolle bleiben 365 Tage online und bis zu
            sechs Jahre im Archiv. Das betrifft nicht pauschal jeden Seitenaufruf.</li>
        </ul>
        <p>Nach Vertragsende löscht Netlify Kundendaten laut Abschnitt 12 grundsätzlich
          innerhalb von 90 Tagen. Für Protokolle gelten die genannten Fristen, für
          Sicherungskopien gilt der reguläre Sicherungszyklus. Gesetzliche
          Aufbewahrungspflichten bleiben unberührt.</p>
      </section>

      <section>
        <h2>Besucherstatistik</h2>
        <p>Netlify Web Analytics wertet die Anfragen an die Server aus. Ich sehe zusammengefasste
          Angaben zu Seitenaufrufen und Besucherzahlen. Netlify unterscheidet dazu IP-Adressen
          innerhalb des ausgewerteten Zeitraums. Laut
          {" "}<a href="https://docs.netlify.com/manage/monitoring/web-analytics/how-web-analytics-works/" rel="noreferrer">Netlify</a>
          {" "}setzt diese Auswertung keine Analyse-Cookies ein.</p>
        <p>Ich möchte erkennen, welche Inhalte gefragt sind und wo Aufrufe fehlschlagen.
          Grundlage ist mein berechtigtes Interesse, die Website zu verbessern
          (Art. 6 Abs. 1 Buchst. f DSGVO). Für die zugrunde liegenden Anfragen gelten
          die oben beschriebenen Speicherregeln. Ich erstelle daraus keine persönlichen Nutzungsprofile.</p>
      </section>

      <section>
        <h2>Geschützter Zugang und Cookies</h2>
        <p>Ich verwende auf Wachstumsfeuer keine eigenen Werbe-Cookies oder Tracking-Pixel.</p>
        <p>Solange der Zugang geschützt ist, kann Netlify dich vor dem Aufruf zu seiner
          eigenen Anmeldung auf app.netlify.com weiterleiten. Dort können Cookies und
          Browserspeicher zum Einsatz kommen und externe Dienste wie Google reCAPTCHA
          geladen werden. Informationen zu dieser Anmeldung, den beteiligten Diensten
          und deinen Einstellungen findest du in den
          {" "}<a href="https://www.netlify.com/privacy/" rel="noreferrer">Datenschutzhinweisen von Netlify</a>.</p>
      </section>

      <section>
        <h2>Versteckte Botschaften</h2>
        <p>Dein Browser merkt sich in diesem Tab, welche Botschaften du entdeckt hast. Diese Information bleibt im Sitzungsspeicher deines Browsers und wird nicht an mich übermittelt.</p>
      </section>
      <section>
        <h2>Büchersuche und externe Buchlinks</h2>
        <p>Die Suche filtert die Bücher direkt in deinem Browser. Deine Suchbegriffe
          werden dabei nicht an meinen Server oder einen Suchdienst geschickt. Öffnest du
          eine Kategorie über einen Link, kann die Kategorie Teil der protokollierten
          Seitenadresse sein.</p>
        <p>Die Buchcover werden über diese Website ausgeliefert. Erst wenn du dem Link
          zu einem Verlag folgst, verbindet sich dein Browser mit dessen Website. Dabei
          erhält der Verlag unter anderem deine IP-Adresse und je nach Browsereinstellung
          die Herkunftsseite. Dort gelten die Datenschutzhinweise des jeweiligen Verlags.
          {partnerActive ? "Bei gekennzeichneten Werbelinks erhält Amazon.de beim Anklicken meine Partnerkennung und kann Käufe darüber zuordnen. Dort gelten die Datenschutzhinweise von Amazon." : "Die aktuellen Buchlinks enthalten keine Affiliate-Kennung."}</p>
      </section>

      <section>
        <h2>Warenkorb und Produktdaten</h2>
        <p>Wenn du etwas in den Warenkorb legst, merkt sich dein Browser die Artikelkennung,
          Größe und Stückzahl im Sitzungsspeicher dieses Tabs (sessionStorage, „wf-cart-v1“).
          So bleibt deine Auswahl beim Seitenwechsel erhalten. Entfernst du den letzten
          Artikel, löscht die Website den Eintrag. Ansonsten endet die Speicherung mit der
          Tab-Sitzung, die dein Browser unter Umständen wiederherstellen kann.</p>
        <p>Das Speichern und Auslesen ist für den von dir gewünschten Warenkorb erforderlich
          (§ 25 Abs. 2 Nr. 2 TDDDG). Soweit dabei personenbezogene Daten verarbeitet werden,
          ist mein berechtigtes Interesse, den Warenkorb in der Vorschau funktionsfähig
          anzubieten (Art. 6 Abs. 1 Buchst. f DSGVO).</p>
        <p>Bei aktiver Anbindung ruft mein Server bei Printful Produktvarianten und Größen ab. Dabei übermittelt
          er weder deine IP-Adresse noch deinen Warenkorb oder deine Kontaktdaten an Printful.
          Die lokale Warenkorbprüfung überträgt keine Angaben an die Zahlungs- oder Versanddienste. Es wird kein Druckauftrag ausgelöst.</p>
      </section>

      <section id="paypal">
        <h2>Freiwilliger Zahlungstest mit PayPal</h2>
        <p>Bei aktiviertem E-Mail-Test für das freigegebene Testkonto verarbeitet Microsoft über Outlook die Testbestellnummer, Artikelauswahl, Beträge sowie die festgelegte Absender- und Testempfängeradresse. Die Bestätigung geht ausschließlich an dieses Testpostfach. Die E-Mail-Adresse des PayPal-Kontos und Lieferanschrift werden dafür nicht übernommen.</p>
        <p>Erst wenn du „Mit PayPal testen“ auswählst, sendet dein Browser die Auswahl
          an meinen Server. Er berechnet die Summe und übermittelt Produktart, Farbe,
          Größe, Anzahl, Preise, Versandkosten und eine zufällige Vorgangskennung an
          PayPal (Europe) S.à r.l. et Cie, S.C.A. (Luxemburg). Der Test läuft in der
          PayPal-Sandbox. Bitte nutze nur ein Testkäuferkonto. Es wird kein echtes
          Geld abgebucht und keine Lieferung veranlasst.</p>
        <p>Für die Zuordnung nach deiner Rückkehr speichere ich die Testauftragsnummer,
          die Vorgangskennung und die Artikelauswahl mit Mengen und Größen in einem technisch erforderlichen
          Cookie („__Host-wf-paypal-test“, § 25 Abs. 2 Nr. 2 TDDDG). Nach erfolgreicher
          Bestätigung wird es gelöscht, andernfalls läuft es spätestens nach 30 Minuten ab.</p>
        <p>Auf der Testseite verarbeitet PayPal auch Verbindungsdaten wie deine IP-Adresse
          und Browserangaben und kann eigene Cookies einsetzen. Nach der Rückkehr können
          Testauftragsnummer und Testkäuferkennung in der aufgerufenen Adresse und damit
          in den oben beschriebenen Protokollen stehen. Mein Server prüft den Vorgang
          bei PayPal und schließt die freigegebene Testzahlung ab. Er legt keine
          Bestelldatenbank an. Die von PayPal gelieferte Testadresse wird auf eine deutsche Lieferanschrift geprüft. Wenn der Entwurfstest für das Testkäuferkonto aktiviert ist, gehen der fiktive Empfängername, die Testanschrift, eine Auftragskennung und die Artikelauswahl an Printful zur Anlage eines unbestätigten Entwurfs. Dieser bleibt dort bis zur Löschung gespeichert. Verwende ausschließlich fiktive Testdaten. Der Vorgang kann im PayPal-Testkonto sichtbar bleiben.</p>
        <p>Mein berechtigtes Interesse ist es, die Zahlungsfunktion vor dem Verkaufsstart
          zu prüfen und Fehler zu beheben (Art. 6 Abs. 1 Buchst. f DSGVO). Ich benötige
          die Testangaben nur für diese Prüfung. Für PayPals eigene Verarbeitung und
          Speicherfristen gelten die
          {" "}<a href="https://www.paypal.com/de/legalhub/paypal/privacy-full" rel="noreferrer">Datenschutzhinweise von PayPal</a>.</p>
      </section>

      <section>
        <h2>Wenn du mir eine E-Mail schickst</h2>
        <p>Für mein Postfach nutze ich Outlook.com von Microsoft Ireland Operations Limited
          (Irland). Wenn du mir schreibst, verarbeite ich deine E-Mail-Adresse, den Inhalt
          deiner Nachricht, gegebenenfalls deinen Namen und Anhänge. Microsoft verarbeitet
          die Nachricht und technische Zustelldaten für Übermittlung und Speicherung.
          Deine Angaben sind freiwillig. Ohne Rückadresse kann ich dir nicht per E-Mail antworten.</p>
        <p>Allgemeine Anfragen bearbeite ich aufgrund meines berechtigten Interesses,
          deine Fragen zu beantworten (Art. 6 Abs. 1 Buchst. f DSGVO). Soweit deine Anfrage
          zur Erfüllung eines Vertrags mit dir oder für vorvertragliche Maßnahmen auf deinen
          Wunsch erforderlich ist, gilt Art. 6 Abs. 1 Buchst. b DSGVO.</p>
        <p>Ich lösche die Korrespondenz nach abschließender Bearbeitung. Soweit gesetzliche
          Pflichten bestehen, bewahre ich die erforderlichen Unterlagen bis zum Ablauf
          der jeweiligen Frist auf (Art. 6 Abs. 1 Buchst. c DSGVO). Zur Durchsetzung oder
          Abwehr von Ansprüchen benötigte Nachrichten behalte ich, solange sie dafür
          erforderlich sind (Art. 6 Abs. 1 Buchst. f DSGVO).</p>
        <p>Gelöschte E-Mails können zunächst im Ordner „Gelöschte Objekte“ verbleiben.
          Nach dem Leeren dieses Ordners kann Microsoft die Nachrichten laut seinen
          {" "}<a href="https://www.microsoft.com/de-de/privacy/privacystatement" rel="noreferrer">Datenschutzbestimmungen</a>
          {" "}noch bis zu 30 Tage im System behalten, sofern keine längere gesetzliche Pflicht besteht.</p>
      </section>

      <section>
        <h2>Verarbeitung außerhalb des Europäischen Wirtschaftsraums</h2>
        <p>Netlify, Microsoft und bei einem Zahlungstest auch PayPal können weitere Dienstleister einsetzen und Daten außerhalb
          des Europäischen Wirtschaftsraums verarbeiten, insbesondere in den USA.
          Für Übermittlungen an Netlify in den USA sieht Abschnitt 14 des oben verlinkten
          Vertrags vorrangig den Angemessenheitsbeschluss der Europäischen Kommission zum
          EU-US Data Privacy Framework vor. Greift dieser Rahmen nicht, sieht der Vertrag
          EU-Standardvertragsklauseln vor.</p>
        <p>Microsoft und PayPal nennen für internationale Übermittlungen unter anderem
          Angemessenheitsbeschlüsse und EU-Standardvertragsklauseln. Einzelheiten stehen in den oben
          verlinkten Datenschutzbestimmungen. Eine Kopie der geltenden Garantien kannst
          du über meine Kontaktadresse anfordern.</p>
      </section>

      <section>
        <h2>Deine Rechte</h2>
        <p>Unter den gesetzlichen Voraussetzungen hast du das Recht auf Auskunft,
          Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit.
          Ich treffe keine ausschließlich automatisierten Entscheidungen, die für dich
          rechtliche oder ähnlich erhebliche Auswirkungen haben.</p>
        <aside className="my-6 rounded-lg border-l-4 border-[#874327] bg-[#eee8dc] p-5">
          <h3 className="mb-2 font-bold">Widerspruch nach Art. 21 DSGVO</h3>
          <p>Wenn ich Daten aufgrund berechtigter Interessen verarbeite, kannst du
            aus Gründen deiner besonderen Situation jederzeit widersprechen.
            Schreib mir dazu zum Beispiel an <a href={`mailto:${email}`}>{email}</a>.</p>
          <p>Ich beende dann die betroffene Verarbeitung, es sei denn, ich kann zwingende
            schutzwürdige Gründe nachweisen, die deine Interessen, Rechte und Freiheiten
            überwiegen, oder ich benötige die Daten, um Rechtsansprüche geltend zu machen,
            auszuüben oder zu verteidigen.</p>
        </aside>
        <p>Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere
          an deinem Wohnort, deinem Arbeitsplatz oder am Ort des vermuteten Verstoßes.
          In Baden-Württemberg kannst du dich an den
          {" "}<a href="https://www.baden-wuerttemberg.datenschutz.de/beschwerde/" rel="noreferrer">Landesbeauftragten für den Datenschutz und die Informationsfreiheit</a> wenden.</p>
      </section>
    </LegalPage>
  );
}
