import { email } from "./footer";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  const imprint = title === "Impressum";
  const name = process.env.OPERATOR_NAME?.trim() || "Mike Bauer";
  const street = process.env.OPERATOR_STREET?.trim();
  const city = process.env.OPERATOR_POSTCODE_CITY?.trim();
  const phone = process.env.OPERATOR_PHONE?.trim();
  const vatId = process.env.OPERATOR_VAT_ID?.trim();
  const businessId = process.env.OPERATOR_W_ID?.trim();
  const draft = !street || !city || !phone;
  return (
    <main className="px-5 py-14 sm:py-20">
      <article className="mx-auto max-w-3xl [overflow-wrap:anywhere]">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#874327]">Wachstumsfeuer</p>
        <h1 className="display mt-4 text-4xl font-bold sm:text-6xl">{title}</h1>
        {imprint && draft && <p className="mt-7 border-l-4 border-[#d8613b] bg-[#eee8dc] p-5 leading-6">
          Entwurf · Diese Angaben sind noch unvollständig.
        </p>}
        <div className="mt-10 space-y-9 leading-7 text-black/75 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#15201c] [&_a]:underline [&_a]:underline-offset-4 [&_p+p]:mt-3">
          <section>
            <h2>{imprint ? "Anbieter und Kontakt gemäß § 5 DDG" : "Verantwortlich für die Datenverarbeitung"}</h2>
            <address className="not-italic">
              <strong>{name}<br /></strong>
              {imprint && street && city && <>{street}<br />{city}<br />Deutschland<br /></>}
              {imprint && phone && <>Telefon {phone}<br /></>}
              <a href={`mailto:${email}`}>{email}</a>
            </address>
            {imprint && (!street || !city) && <p className="mt-3 text-sm">Die Geschäftsanschrift steht noch aus.</p>}
            {imprint && !phone && <p className="mt-3 text-sm">Eine weitere direkte Kontaktmöglichkeit wird ergänzt.</p>}
            {imprint && vatId && <p>Umsatzsteuer-Identifikationsnummer {vatId}</p>}
            {imprint && businessId && <p>Wirtschafts-Identifikationsnummer {businessId}</p>}
          </section>
          {children}
        </div>
      </article>
    </main>
  );
}
