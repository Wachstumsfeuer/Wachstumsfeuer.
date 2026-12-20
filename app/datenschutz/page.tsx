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
        Bei Fragen zum Datenschutz kannst du mir direkt an die oben genannte Adresse schreiben.</p>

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
        <p>Im aktuellen Tarif kann ich einzelne Anfragen der letzten 24 Stunden einsehen.
          Das ist keine Löschfrist für sämtliche Daten bei Netlify. Für interne Protokolle
          richtet sich die Löschung nach den Aufbewahrungszyklen des jeweiligen Protokolls,
          für Sicherungskopien nach dem turnusmäßigen Überschreiben der Sicherungen.
          Diese Ausnahmen gelten auch nach Vertragsende. Abschnitt 12 des
          {" "}<a href="https://www.netlify.com/pdf/netlify-dpa.pdf" rel="noreferrer">Vertrags zur Auftragsverarbeitung</a>
          {" "}nennt dafür keine feste Tageszahl. Gesetzliche Aufbewahrungspflichten bleiben unberührt.</p>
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
        <h2>Cookies und geschützter Zugang</h2>
        <p>Auf den Bücher- und Shopseiten setze ich keine eigenen Werbe-Cookies oder
          Tracking-Pixel ein. Die Büchersuche filtert direkt in deinem Browser. Deine
          Suchbegriffe werden dabei nicht an einen Suchdienst gesendet. Der Shop zeigt
          eine Vorschau. Der Testwarenkorb speichert Artikel, Größe und Menge im
          Sitzungsspeicher deines Browser-Tabs. Du kannst die Artikel jederzeit entfernen.
          Beim Start einer Stripe-Testzahlung werden diese Angaben zur Berechnung
          an den Server und die Artikeldaten mit Preisen und Versand an Stripe übermittelt.
          Bitte verwende dort nur Testdaten. Es werden keine echten Bestellungen aufgegeben.</p>
        <p>Solange der Zugang geschützt ist, kann Netlify dich vor dem Aufruf zu seiner
          eigenen Anmeldung auf app.netlify.com weiterleiten. Dort können Cookies und
          Browserspeicher zum Einsatz kommen und externe Dienste wie Google reCAPTCHA
          geladen werden. Informationen zu dieser Anmeldung, den beteiligten Diensten
          und deinen Einstellungen findest du in den
          {" "}<a href="https://www.netlify.com/privacy/" rel="noreferrer">Datenschutzhinweisen von Netlify</a>.</p>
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
        <h2>Verarbeitung außerhalb Europas</h2>
        <p>Netlify und Microsoft können weitere Dienstleister einsetzen und Daten außerhalb
          des Europäischen Wirtschaftsraums verarbeiten, insbesondere in den USA.
          Für Übermittlungen an Netlify in den USA sieht Abschnitt 14 des oben verlinkten
          Vertrags vorrangig den Angemessenheitsbeschluss der Europäischen Kommission zum
          EU-US Data Privacy Framework vor. Greift dieser Rahmen nicht, sieht der Vertrag
          EU-Standardvertragsklauseln vor.</p>
        <p>Microsoft nennt für internationale Übermittlungen unter anderem
          Angemessenheitsbeschlüsse, das EU-US Data Privacy Framework für erfasste
          US-Empfänger und EU-Standardvertragsklauseln. Einzelheiten stehen in den oben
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
