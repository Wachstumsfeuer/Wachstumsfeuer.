# Wachstumsfeuer im Testbetrieb

Die private statische Vorschau rechnet lokal. Der Serverstand unterstützt ausschließlich PayPal Sandbox. Er enthält keine Freigabe zur Produktion.

## Einrichtung für den Server

1. Im Printful-Store die drei Sync-Produkte mit Muster, Motiv und Artikel abgleichen. PRINTFUL_HOODIE_ID, PRINTFUL_SHIRT_ID und PRINTFUL_TANK_ID sind unterschiedliche numerische Sync-Produkt-IDs, keine Katalognummern. Schwarze Größen müssen eindeutig zugeordnet und verfügbar sein.
2. PRINTFUL_TOKEN mit Leserechten für die Store-Produkte und bei Bedarf PRINTFUL_STORE_ID als serverseitige Variablen hinterlegen. PAYPAL_SANDBOX_CLIENT_ID und PAYPAL_SANDBOX_CLIENT_SECRET aus derselben Sandbox-App verwenden. Keine Zugangsdaten ins Repository oder in öffentliche Variablen schreiben.
3. Mit installierten Abhängigkeiten prüft `node scripts/shop-test.cjs` den Ablauf offline. `node scripts/check-shop.cjs` liest mit gesetzten Variablen Produktdaten und meldet fehlende Einstellungen. Die Gültigkeit der PayPal-Daten lässt sich erst im Sandbox-Durchlauf bestätigen.
4. Erst auf dem geschützten Server unter wachstumsfeuer.de testen. Die Rückkehr von PayPal erwartet diese Domain und das dort gesetzte Cookie. Ein deutsches Sandbox-Käuferkonto mit fiktiver Lieferadresse verwenden. Abbruch und Rückkehr sowie jede Größe prüfen. Ein Exemplar je Artikel ergibt 114,70 €. Ein einzelner Hoodie ergibt mit Versand 59,80 €.
5. Standardmäßig bleibt die Übergabe simuliert. Nur mit gesonderter Freigabe für einen Entwurf im echten Printful-Konto die Bestellrechte ergänzen, PAYPAL_ALLOWED_TEST_BUYER auf die Sandbox-Käufer-ID setzen und PRINTFUL_SANDBOX_DRAFTS auf enabled stellen. Entwurf im Dashboard kontrollieren, nie bestätigen, anschließend Entwurfstest deaktivieren. Bei unklarem Status zuerst die externe Referenz wf-t- plus PayPal-Bestellnummer prüfen.

## Vor dem Verkauf

OPERATOR_STREET, OPERATOR_POSTCODE_CITY und OPERATOR_PHONE ergänzen. Impressum, Datenschutz, Widerruf, Rücksendungen, Steuerangaben und Produktinformationen prüfen. Live-Zahlungen, dauerhafte Bestellverwaltung, Abgleich bei abgebrochener Rückkehr, Bestellbestätigung und Produktionsfreigabe sind separat umzusetzen und zu testen.

## Bestellbestätigung und PayPal

Für eine geschützte Netlify-Vorschau WF_TEST_ORIGIN auf die genaue HTTPS-Adresse des Projekts ohne Schrägstrich am Ende setzen. Ohne Angabe ist wachstumsfeuer.de eingestellt. Unter PayPal Developer → Apps & Credentials → Sandbox die REST-App des gewünschten Sandbox-Geschäftskontos auswählen. Mit PAYPAL_SANDBOX_MERCHANT_ID kann die Empfänger-ID zusätzlich vor der Zahlung geprüft werden. Dafür die Händler-ID des Sandbox-Kontos verwenden, keine Client-ID. Keine Live-Schlüssel verwenden.

Der Mailtest ist standardmäßig aus. Für das private Outlook.de-Postfach eine eigene Microsoft-App für persönliche Konten mit öffentlichen Clientflows und ausschließlich delegiertem Microsoft Graph Mail.Send sowie offline_access registrieren. Keine Leseberechtigung erteilen.

1. Auf dem eigenen Computer mit Node 20 oder neuer `node scripts/outlook-setup.mjs APP-ID` ausführen und nur mit kontakt.wachstumsfeuer@outlook.de autorisieren. Anmeldecode und lokale Datei niemals weitergeben.
2. OUTLOOK_CLIENT_ID und OUTLOOK_REFRESH_TOKEN aus der lokalen Datei als vertrauliche serverseitige Variablen in Netlify eintragen und die Datei löschen. Bei abgelaufener oder widerrufener Freigabe neu autorisieren.
3. PAYPAL_ALLOWED_TEST_BUYER als Käufer-ID des persönlichen Sandbox-Kontos eintragen, WF_TEST_MAIL auf enabled setzen. Test nur auf der geschützten Serverversion durchführen.

Erst nach geprüfter Sandbox-Zahlung bei der Rückkehr in den Shop erfolgt ein Versandversuch an kontakt.wachstumsfeuer@outlook.de. Bei unklarem Status den Ordner Gesendet prüfen. Keine automatische Wiederholung bei Zeitüberschreitung. Es gibt noch keine Hintergrundwarteschlange, dauerhafte Duplikatsperre für parallele Anfragen oder Live-Mails an Kunden.
