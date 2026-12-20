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
  // Optional je Buch: nur den öffentlichen Partnerlink eintragen, keine Zugangsdaten.
  affiliate?: { shop: string; url: string };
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
  },
  {
    slug: "disziplin-die-macht-der-selbstkontrolle",
    title: "Disziplin – die Macht der Selbstkontrolle",
    author: "Ryan Holiday",
    category: "Persönlichkeit",
    description: "Wann braucht es mehr Einsatz und wann ist es Zeit, aufzuhören? Ryan Holiday erzählt aus dem Leben von Sportlern, Künstlerinnen und Staatsmännern, wie sie sich in Selbstbeherrschung geübt haben.",
    focus: "Wer früh zum Training will, trifft eine wichtige Entscheidung oft schon am Vorabend. Holiday betrachtet solche alltäglichen Entscheidungen aus der Sicht der Stoiker. Dabei geht es auch darum, die eigenen Grenzen zu erkennen und Maß zu halten.",
    audience: "Für alle, die sich für stoische Philosophie interessieren und einer guten Gewohnheit einen festen Platz im Alltag geben wollen.",
    questions: [
      "Welche Entscheidung am Abend würde dir den nächsten Morgen leichter machen?",
      "Wann hast du zuletzt aus Ehrgeiz weitergemacht, obwohl du eine Pause gebraucht hättest?",
      "Wozu könntest du heute Nein sagen, um Zeit für etwas Wichtiges zu haben?"
    ],
    accent: "#edb19e",
    publisher: "FinanzBuch Verlag",
    publisherUrl: "https://www.m-vg.de/finanzbuchverlag/shop/article/22971-disziplin-die-macht-der-selbstkontrolle-die-vier/"
  },
  {
    slug: "dein-hindernis-ist-dein-weg",
    title: "Dein Hindernis ist Dein Weg",
    author: "Ryan Holiday",
    category: "Persönlichkeit",
    description: "Eine Absage kann einen ganzen Plan durcheinanderbringen. Ryan Holiday geht der Frage nach, wie sich ausgerechnet an so einem Hindernis eine Fähigkeit trainieren lässt, die uns bisher gefehlt hat.",
    focus: "Holiday unterscheidet drei Dinge, die wir üben können. Wie deuten wir eine schwierige Lage? Was können wir konkret tun? Und wie gehen wir damit um, wenn sich die Lage trotz aller Anstrengung vorerst nicht ändert?",
    audience: "Für alle, die mit einem Vorhaben feststecken und anhand historischer Beispiele neue Handlungsmöglichkeiten entdecken möchten.",
    questions: [
      "Wie würdest du dein Hindernis beschreiben, wenn du nur die Fakten aufzählst?",
      "Welchen Teil des Problems kannst du selbst beeinflussen?",
      "Was könntest du in der Wartezeit lernen, wenn du auf eine Zusage angewiesen bist?"
    ],
    accent: "#bfd6e5",
    publisher: "FinanzBuch Verlag",
    publisherUrl: "https://www.m-vg.de/finanzbuchverlag/shop/article/15317-dein-hindernis-ist-dein-weg/"
  },
  {
    slug: "denke-nach-und-werde-reich",
    title: "Denke nach und werde reich",
    author: "Napoleon Hill",
    category: "Finanzen",
    description: "Aus dem Wunsch, mehr Geld zu verdienen, wird bei Napoleon Hill ein konkretes Vorhaben. In 13 Prinzipien beschreibt er, welche Rolle klare Ziele, Fachwissen und die Zusammenarbeit mit anderen dabei spielen.",
    focus: "Wie genau sieht das Ziel aus? Hill regt dazu an, einen Betrag, einen Zeitpunkt und die eigene Gegenleistung aufzuschreiben. Damit lässt sich prüfen, welche Annahmen hinter dem Plan stecken. Eine Garantie für finanziellen Erfolg gibt es dabei nicht.",
    audience: "Für alle, die einen Klassiker der Erfolgsliteratur lesen und ein eigenes berufliches oder finanzielles Ziel genauer formulieren möchten.",
    questions: [
      "Was möchtest du dir mit dem Geld ermöglichen?",
      "Für welche deiner Fähigkeiten würde jemand heute schon bezahlen?",
      "Wen würdest du bitten, deinen Plan auf Schwachstellen zu prüfen?"
    ],
    accent: "#e9c66e",
    publisher: "Penguin",
    publisherUrl: "https://www.penguin.de/buecher/napoleon-hill-denke-nach-und-werde-reich/buch/9783424202571"
  },
  {
    slug: "wie-der-mensch-denkt-so-lebt-er",
    title: "Wie der Mensch denkt, so lebt er",
    author: "James Allen",
    category: "Persönlichkeit",
    description: "James Allen vergleicht den eigenen Geist mit einem Garten. Was dort wächst, hängt auch davon ab, welchen Gedanken wir immer wieder Aufmerksamkeit schenken. Sein kurzer Essay erschien erstmals 1903.",
    focus: "Wer vor einer schwierigen Aufgabe denkt „Das kann ich sowieso nicht“, fängt vielleicht gar nicht erst an. An solchen Momenten lässt sich Allens Idee untersuchen, dass wiederkehrende Gedanken mit der Zeit unser Handeln prägen.",
    audience: "Für alle, die gern kurze philosophische Texte lesen und ihrem inneren Dialog genauer zuhören möchten.",
    questions: [
      "Welcher Satz geht dir durch den Kopf, wenn dir ein Fehler passiert?",
      "Wie würdest du in derselben Situation mit einem guten Freund sprechen?",
      "Was würdest du anders machen, wenn du dir selbst so antwortest?"
    ],
    accent: "#d0dbaa",
    publisher: "mvg Verlag",
    publisherUrl: "https://www.m-vg.de/mvg/shop/article/13431-wie-der-mensch-denkt-so-lebt-er/"
  },
  {
    slug: "the-secret",
    title: "The Secret – Das Geheimnis",
    author: "Rhonda Byrne",
    category: "Persönlichkeit",
    description: "Rhonda Byrne stellt das sogenannte Gesetz der Anziehung vor. Sie vertritt die spirituelle Vorstellung, dass Menschen durch ihre Gedanken bestimmte Ereignisse in ihr Leben ziehen können.",
    focus: "Byrne schlägt vor, sich einen Wunsch möglichst anschaulich vorzustellen und aufzuschreiben, wofür man dankbar ist. Wer das ausprobiert, kann beobachten, ob sich die eigene Aufmerksamkeit verändert. Dass Gedanken allein äußere Ereignisse bewirken, ist wissenschaftlich nicht belegt.",
    audience: "Für alle, die sich für spirituelle Sichtweisen auf Wünsche und Dankbarkeit interessieren und Byrnes Ideen kritisch erkunden möchten.",
    questions: [
      "Wie würde ein gewöhnlicher Dienstag aussehen, wenn dein Wunsch in Erfüllung ginge?",
      "Was ist heute gut gelaufen, das du sonst leicht übersehen hättest?",
      "Welche konkrete Handlung könnte dich deinem Wunsch näherbringen?"
    ],
    accent: "#e3c2d2",
    publisher: "Penguin",
    publisherUrl: "https://www.penguin.de/buecher/rhonda-byrne-the-secret-das-geheimnis/buch/9783442337903"
  },
  {
    slug: "jeden-tag-einen-schritt",
    title: "Jeden Tag einen Schritt",
    author: "Philip Hopf und Kiarash Hossainpour",
    category: "Persönlichkeit",
    description: "Philip Hopf und Kiarash Hossainpour, bekannt als Hoss & Hopf, haben kurze Gedanken für ein ganzes Jahr gesammelt. Die Themen reichen von Selbstdisziplin bis zum Umgang mit Geld.",
    focus: "Das Buch lässt sich gut in kleinen Portionen lesen. Greif morgens einen Gedanken heraus und überlege, bei welcher Gelegenheit du ihn heute ausprobieren kannst. Abends kannst du festhalten, was daraus geworden ist.",
    audience: "Für alle, die morgens ein paar Minuten Zeit haben und lieber jeden Tag eine Idee ausprobieren als ein langes Kapitel am Stück lesen.",
    questions: [
      "Welcher Gedanke aus der heutigen Lektüre hat dich überrascht?",
      "Bei welcher Entscheidung könntest du ihn heute ausprobieren?",
      "Welche Idee der letzten sieben Tage möchtest du auch nächste Woche verfolgen?"
    ],
    accent: "#a9d8c4",
    publisher: "Next Level Verlag",
    publisherUrl: "https://www.next-level-verlag.de/products/jeden-tag-einen-schritt"
  }
];

export function getBook(slug: string) {
  return books.find(book => book.slug === slug);
}
