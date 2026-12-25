"use client";

import { useState } from "react";
import covers from "@/data/covers.json";
import type { Book } from "@/data/books";

type CoverProps = Pick<Book, "slug" | "title" | "accent" | "publisher"> & { detail?: boolean };

export function BookCover({ slug, title, accent, publisher, detail }: CoverProps) {
  const [failed, setFailed] = useState(false);
  const isbn = covers[slug as keyof typeof covers]?.isbn;
  const showImage = isbn && !failed;

  return (
    <div
      className={`book-display grain ${detail ? "book-display-large" : ""}`}
      style={{ backgroundColor: accent }}
    >
      {showImage ? (
        <>
          <img
            className="book-jacket"
            src={`/covers/${isbn}.webp`}
            alt={detail ? `Buchcover von „${title}“` : ""}
            loading={detail ? "eager" : "lazy"}
            onError={() => setFailed(true)}
          />
          <span className="book-credit">Cover · {publisher}</span>
        </>
      ) : (
        <span aria-hidden="true" className="display px-6 text-center text-3xl font-bold">{title}</span>
      )}
    </div>
  );
}
