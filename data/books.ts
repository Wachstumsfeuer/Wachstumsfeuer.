export type Category = "Persönlichkeit" | "Finanzen";
export type Book = {
  slug: string;
  title: string;
  author: string;
  category: Category;
  description: string;
  focus: string;
  questions: string[];
  audience: string;
  accent: string;
  publisher: string;
  publisherUrl: string;
};

export const categories: { name: Category; description: string; color: string }[] = [
  { name: "Persönlichkeit", description: "Wie gelingt ein Neuanfang? Was hilft dabei, dranzubleiben?", color: "#ead4b4" },
  { name: "Finanzen", description: "Wie möchtest du deine Zeit und dein Geld einsetzen?", color: "#c7e76c" },
];

// Nur vollständig gelesene oder gehörte Bücher aufnehmen.
export const books: Book[] = [
  {
    slug: "unzerstoerbar",
    title: "Unzerstörbar",
    author: "Jürgen Höller",
    category: "Persönlichkeit",
    description: "Wie fängt man wieder an, wenn das eigene Unternehmen scheitert? Jürgen Höller erzählt von seinem Aufstieg, seiner Insolvenz und dem Weg zurück in die Selbstständigkeit.",
    focus: "Höller blickt auf Entscheidungen zurück, die sein Leben verändert haben. Wann lohnt es sich, an einem Ziel festzuhalten, und wann muss sich der Weg dorthin ändern?",
    audience: "Für alle, die nach einem Rückschlag wieder Fuß fassen möchten und dafür eine persönliche Geschichte suchen.",
    questions: [
      "Welche Fähigkeit ist dir nach einem Rückschlag geblieben?",
      "Welche Entscheidung würdest du mit deinem heutigen Wissen anders treffen?",
      "Wen könntest du um Hilfe beim nächsten Schritt bitten?"
    ],
    accent: "#ead4b4",
    publisher: "Next Level Verlag",
    publisherUrl: "https://www.next-level-verlag.de/products/unzerstorbar-die-kunst-niemals-aufzugeben-mentale-starke-disziplin-comeback-mindset-fur-sieger"
  },
  {
    slug: "lebe-ein-reiches-leben-statt-reich-zu-sterben",
    title: "Lebe ein reiches Leben, statt reich zu sterben",
    author: "Bill Perkins",
    category: "Finanzen",
    description: "Eine Reise mit Freunden, ein Jahr in Teilzeit, mehr Zeit für die Familie – wann ist der richtige Moment dafür? Bill Perkins betrachtet Geld zusammen mit der Zeit und der Energie, die uns in verschiedenen Lebensphasen zur Verfügung stehen.",
    focus: "Eine Bergtour kannst du dir vielleicht in zwanzig Jahren leichter leisten. Ob deine Freunde dann mitkommen können und du selbst noch fit genug bist, ist eine andere Frage. Perkins regt dazu an, solche Zeitfenster beim Sparen mitzudenken.",
    audience: "Für alle, die gern vorsorgen und sich fragen, welche Erlebnisse sie schon heute bewusst einplanen wollen.",
    questions: [
      "Welche Erinnerung ist dir das Geld, das du damals ausgegeben hast, heute noch wert?",
      "Für welches Erlebnis könnte das Zeitfenster kleiner sein, als du denkst?",
      "Was könntest du dieses Jahr mit einem Menschen unternehmen, der dir wichtig ist?"
    ],
    accent: "#c7e76c",
    publisher: "FinanzBuch Verlag",
    publisherUrl: "https://www.m-vg.de/finanzbuchverlag/shop/article/17899-lebe-ein-reiches-leben-statt-reich-zu-sterben/"
  },
  {
    slug: "die-gesetze-der-gewinner",
    title: "Die Gesetze der Gewinner",
    author: "Bodo Schäfer",
    category: "Persönlichkeit",
    description: "Bodo Schäfer hat 30 Strategien für persönliche und berufliche Ziele zu einem Monatsprogramm zusammengestellt. Jedes Kapitel verbindet einen Grundgedanken mit einer Übung für den Alltag.",
    focus: "Das Buch lässt sich über einen Monat hinweg als Arbeitsbuch lesen. Wer täglich eine Aufgabe ausprobiert und kurz festhält, was dabei passiert, kann am Ende vergleichen, welche Übungen im eigenen Alltag funktionieren.",
    audience: "Für alle, die ein konkretes Vorhaben haben und gern mit kurzen, regelmäßigen Aufgaben arbeiten.",
    questions: [
      "Woran würdest du in 30 Tagen merken, dass du deinem Ziel näher bist?",
      "Welche Aufgabe schiebst du immer wieder auf, obwohl sie nur wenige Minuten dauert?",
      "Welche Übung möchtest du nach dem ersten Monat beibehalten?"
    ],
    accent: "#c5d8d1",
    publisher: "dtv",
    publisherUrl: "https://www.dtv.de/buch/die-gesetze-der-gewinner"
  }
];

export function getBook(slug: string) {
  return books.find(book => book.slug === slug);
}
