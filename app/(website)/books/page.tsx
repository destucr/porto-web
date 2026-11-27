import { PageIntro } from "@/components/page-intro"
import { getBooks } from "@/lib/content"
import { BookShelf } from "@/components/book-shelf"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reading",
  description: "The books on Destu Cikal's shelf right now.",
}

export default async function BooksPage() {
  const books = await getBooks()

  return (
    <div className="pb-28">
      <PageIntro label="Reading" title="The books on my shelf right now." />

      <section aria-label="Books">
        <BookShelf books={books} />
      </section>
    </div>
  )
}
