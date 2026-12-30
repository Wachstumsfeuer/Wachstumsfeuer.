import { Secret } from "@/components/secret";
import Image from "next/image";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { EmberScene } from "@/components/ember-scene";
import { books, categories } from "@/data/books";
import "./wachstumsfeuer-home.css";

export default function Home() {
  const selection = books.slice(0, 3);

  return (
    <main className="wf-home">
      <EmberScene />
      <section id="themen" className="wf-section wf-light">
        <div className="wf-container">
          <div className="wf-intro" id="mike">
            <h2 className="display">Was bewegt<br />dich gerade?</h2>
            <p>Ich bin Mike Bauer. Jedes Buch hier habe ich selbst gelesen oder zu Ende gehört. Zu jedem stelle ich dir drei Fragen, die du mit in deinen Alltag nehmen kannst.</p>
          </div>
          <div className="wf-categories">
            {categories.map(category => (
              <Link key={category.name} href={`/buecher?kategorie=${encodeURIComponent(category.name)}`} className="wf-category">
                <span className="wf-category-color" style={{ background: category.color }} />
                <h3 className="display">{category.name}</h3>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <Link className="wf-text-link" href="/buecher">Alle Bücher <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="wf-chapter wf-leaf"><div className="wf-chapter-inner">
        <p className="wf-kicker">Ein Blatt im Wind</p>
        <h2 className="display">Was gibst du <em>weiter?</em></h2>
        <p>Ein Freund erzählt dir, was ihn gerade beschäftigt. Auf einmal weißt du, wem du dieses Buch schenken möchtest.</p>
      </div></section>
      <section id="regal" className="wf-section wf-books">
        <div className="wf-container">
          <div className="wf-section-heading">
            <div><p className="wf-kicker">Selbst gelesen</p><h2 className="display">Aus meinem Bücherregal.</h2></div>
            <Link className="wf-text-link" href="/buecher">Alle Bücher <span aria-hidden="true">→</span></Link>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {selection.map(book => <BookCard key={book.slug} book={book} />)}
          </div>
        </div>
      </section>

      <section className="wf-collection">
        <div className="wf-collection-photo">
          <Image src="/mockups/hoodie-lifestyle.webp" alt="Schwarzer Hoodie aus der Wachstumsfeuer-Kollektion; digitale Produktvorschau" fill sizes="(max-width: 760px) 100vw, 55vw" className="object-cover" />
        </div>
        <div className="wf-collection-copy">
          <p className="wf-kicker">Streetwear · Kollektion 01</p>
          <h2 className="display">Trag, wofür<br />du stehst.</h2>
          <p>Schwarz. Klar. Mit einer Botschaft, die dich im Alltag begleitet.</p>
          <p className="wf-note">Vorschau · Noch nicht erhältlich</p>
          <Link className="wf-button" href="/shop">Kollektion entdecken <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="wf-closing">
        <div className="wf-container">
          <p className="wf-kicker">Ein neuer Samen</p>
          <h2 className="display">Wachse nicht nur für dich selbst.<br /><em>Wachse, um ein Geschenk für andere zu werden.</em></h2>
          <div className="wf-actions">
            <Link className="wf-button" href="/buecher">Bücher entdecken <span aria-hidden="true">→</span></Link>
            <a className="wf-outline" href="#anfang">Von vorn erleben ↑</a>
          </div>
          <Secret index={2}/>
        </div>
      </section>
    </main>
  );
}
