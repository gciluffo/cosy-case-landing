import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PromoBanner, { StoreBadges } from "@/components/PromoBanner";
import readingTracker from "../../public/screenshots/step-4.webp";

const TITLE = "Book Tracker App for iOS & Android | CosyCase";
const DESCRIPTION =
  "Keep track of books you’ve read, build a reading list, and see your reading history on a shelf with real book spines. Get CosyCase for iOS and Android.";
const CANONICAL_URL = "https://cosycases.com/book-tracker-app/";

export default function BookTrackerApp() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={CANONICAL_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="CosyCase" />
        <meta property="og:title" content={TITLE} key="og:title" />
        <meta
          property="og:description"
          content={DESCRIPTION}
          key="og:description"
        />
        <meta property="og:url" content={CANONICAL_URL} />
        <meta
          property="og:image"
          content="https://cosycases.com/og-image.png"
          key="og:image"
        />
      </Head>
      <div
        className="bg-surface-0 text-text-primary"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <Navbar />
        <main className="pt-16">
          <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-12 pb-10 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <h1
                className="max-w-[17ch] text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                A book tracker app that looks like a real bookshelf
              </h1>
              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-charcoal">
                Remember what you’ve read, save what you want to read next, and
                watch your collection grow spine by spine. CosyCase, a{" "}
                <Link
                  href="/"
                  className="font-semibold underline decoration-orange decoration-2 underline-offset-4"
                >
                  digital bookshelf app
                </Link>
                , is free to download on iOS and Android.
              </p>
              <StoreBadges className="mt-6 flex flex-wrap items-center gap-3" />
            </div>
            <figure className="mx-auto w-full max-w-64">
              <Image
                src={readingTracker}
                alt="CosyCase reading tracker showing books marked as reading and finished"
                className="h-auto w-full rounded-2xl"
                sizes="256px"
                preload
              />
              <figcaption className="mt-3 text-center text-sm text-charcoal">
                Your books, from want to read to finished.
              </figcaption>
            </figure>
          </section>
          <section className="bg-surface-50">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
              <h2
                className="text-3xl leading-tight font-bold sm:text-4xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                How to keep track of the books you read
              </h2>
              <ol className="mt-6 max-w-[62ch] list-decimal space-y-4 pl-6 text-base leading-relaxed text-charcoal sm:text-lg">
                <li>
                  <strong>Start a reading list.</strong> Find a book by title or
                  author and mark it as Want to Read. Add it to a shelf for your
                  next reads so it’s easy to find later.
                </li>
                <li>
                  <strong>Update books as you go.</strong> Mark a book as
                  Currently Reading when you start and Finished when you turn
                  the last page. Add a personal note or review while it’s fresh.
                </li>
                <li>
                  <strong>See what you’ve finished.</strong> Revisit your reading
                  history or make a finished-books shelf so you can see your
                  progress in book spines.
                </li>
              </ol>
              <p className="mt-6 max-w-[62ch] leading-relaxed text-charcoal">
                Already have a shelf full of books?{" "}
                <Link
                  href="/how-to-make-a-digital-bookshelf/#scan-a-physical-shelf"
                  className="font-semibold underline! decoration-orange decoration-2 underline-offset-4"
                >
                  Scan your bookshelf with your phone
                </Link>{" "}
                to add several at once.
              </p>
            </div>
          </section>
          <PromoBanner heading="Start tracking your reads." />
        </main>
        <Footer />
      </div>
    </>
  );
}
