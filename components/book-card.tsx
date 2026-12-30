"use client";
import {useRouter} from "next/navigation";
import Link from "next/link";
import type { Book } from "@/data/books";
import { BookCover } from "@/components/book-cover";

export function BookCard({ book }: { book: Book }) {
  const router=useRouter();
  return (
    <article className="min-w-0 group">
      <Link onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||matchMedia("(prefers-reduced-motion: reduce)").matches)return;e.preventDefault();e.currentTarget.classList.add("opening");setTimeout(()=>router.push("/buecher/"+book.slug),420)}} href={`/buecher/${book.slug}`} className="block">
        <BookCover slug={book.slug} title={book.title} accent={book.accent} publisher={book.publisher} />
        <div className="pt-5">
          <p className="text-sm font-bold text-[#244d3e]">{book.category}</p>
          <h3 className="mt-1 text-xl font-bold">{book.title}</h3>
          <p className="mt-1 text-sm text-black/62">{book.author}</p>
        </div>
      </Link>
    </article>
  );
}
