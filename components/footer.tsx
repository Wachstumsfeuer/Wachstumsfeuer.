import Link from "next/link";

export const email = "kontakt.wachstumsfeuer@outlook.de";

export function Footer() {
  return (
    <footer className="bg-[#15201c] px-5 py-12 text-[#f8f6f0]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
        <div>
          <p className="text-xl font-bold tracking-[-.07em]">wachstums<span className="text-[#c7e76c]">feuer</span></p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">Bücher, die neue Gedanken entzünden und dich wirklich weiterbringen.</p>
          <a className="mt-4 inline-block text-sm text-[#c7e76c] underline underline-offset-4 [overflow-wrap:anywhere]" href={`mailto:${email}`}>{email}</a>
        </div>
        <nav aria-label="Informationen" className="flex flex-wrap content-start gap-6 text-sm text-white/80">
          <Link href="/ueber">Über Wachstumsfeuer</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}
