import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, getBook, type Book } from "@/data/books";

type BookPageProps = { params: Promise<{ slug: string }> };

function getAffiliateLink({ affiliate }: Book) {
  const shop = affiliate?.shop.trim();
  const url = affiliate?.url.trim();
  if (!shop || !url || !url.startsWith("https://")) return;
  try {
    const target = new URL(url);
    if (target.username || target.password) return;
    return { shop, url };
  } catch {
    return;
  }
}

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata(
  { params }: BookPageProps,
): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);

  return book
    ? {
        title: `${book.title} von ${book.author}`,
        description: book.description,
        openGraph: {
          title: `${book.title} – Wachstumsfeuer`,
          description: book.description,
        },
      }
    : {};
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = getBook(slug);

  if (!book) notFound();

  const affiliate = getAffiliateLink(book);

  return (
    <main>
      <section className="px-5 py-12 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] md:items-center">
          <div
            className="cover book-shadow grain flex min-w-0 flex-col justify-between p-8 sm:p-10"
            style={{ backgroundColor: book.accent }}
          >
            <span className="text-xs font-bold uppercase tracking-[.18em] text-black/55">
              {book.category}
            </span>
            <h1 className="display my-6 text-balance text-[clamp(1.6rem,4vw,2.25rem)] font-bold leading-[1.05] [overflow-wrap:anywhere]">
              {book.title}
            </h1>
            <p className="font-bold">{book.author}</p>
          </div>

          <div>
            <Link className="text-sm font-semibold text-[#244d3e] underline" href="/buecher">
              ← Zurück zur Übersicht
            </Link>
            <p className="mt-9 text-xs font-bold uppercase tracking-[.18em] text-[#d8613b]">
              {book.category}
            </p>
            <h2 className="display mt-3 text-balance text-4xl font-bold leading-none [overflow-wrap:anywhere] lg:text-5xl">
              {book.title}
            </h2>
            <p className="mt-3 text-lg font-semibold">von {book.author}</p>
            <p className="mt-7 text-lg leading-8 text-black/65">{book.description}</p>

            <div className="mt-8">
              {affiliate && (
                <p id="affiliate-info" className="mb-3 max-w-md text-sm leading-6 text-[#244d3e]">
                  <strong>Werbung · Affiliate-Link</strong><br />
                  Wenn du über diesen Link kaufst, kann ich eine Provision erhalten.
                </p>
              )}
              <a
                href={affiliate?.url ?? book.publisherUrl}
                rel={affiliate ? "sponsored" : undefined}
                aria-describedby={affiliate ? "affiliate-info" : undefined}
                className="inline-block rounded-full bg-[#244d3e] px-6 py-3 font-bold text-white hover:bg-[#183a2d]"
              >
                Buch bei {affiliate?.shop ?? book.publisher} ansehen <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#eee8dc] px-5 py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <article>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#d8613b]">
              Einordnung
            </p>
            <h2 className="display mt-3 text-3xl font-bold">Worum geht es?</h2>
            <p className="mt-5 leading-8 text-black/68">{book.focus}</p>
          </article>

          <article>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#d8613b]">
              Lesetipp
            </p>
            <h2 className="display mt-3 text-3xl font-bold">Für wen ist das Buch?</h2>
            <p className="mt-5 leading-8 text-black/68">{book.audience}</p>
          </article>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#d8613b]">
            Zum Weiterdenken
          </p>
          <h2 className="display mt-3 text-4xl font-bold">Drei Fragen für dich</h2>

          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {book.questions.map((insight, index) => (
              <li key={insight} className="border-t-2 border-[#c7e76c] pt-4">
                <span className="text-sm font-bold text-[#d8613b]">
                  0{index + 1}
                </span>
                <p className="mt-3 font-semibold leading-7">{insight}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
