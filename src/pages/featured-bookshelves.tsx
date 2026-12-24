import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { join } from "node:path";
import Navbar from "@/components/Navbar";
import PromoBanner from "@/components/PromoBanner";
import {
  listFeaturedShelves,
  type FeaturedShelf,
} from "@/utils/featuredShelves";
import type { GetStaticProps, InferGetStaticPropsType } from "next";

const SITE_URL = "https://cosycases.com";
const CANONICAL_URL = `${SITE_URL}/featured-bookshelves/`;
const SEO_TITLE = "Digital Bookshelf Ideas: Real Examples | CosyCase";
const SEO_DESCRIPTION =
  "Explore digital bookshelf ideas from CosyCase readers, from stacked fantasy series to floating shelves filled with real book spines and playful decorations.";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: SEO_TITLE,
  description: SEO_DESCRIPTION,
  url: CANONICAL_URL,
  isPartOf: {
    "@type": "WebSite",
    name: "CosyCase",
    url: SITE_URL,
  },
};

export const getStaticProps = (async () => {
  const shelves = await listFeaturedShelves(
    join(process.cwd(), "public", "featured-bookshelves"),
  );
  return { props: { shelves } };
}) satisfies GetStaticProps<{ shelves: FeaturedShelf[] }>;

function EmptyState() {
  return (
    <div className="max-w-md mx-auto text-center bg-surface-50 border border-surface-100 rounded-3xl px-8 py-14">
      <div className="mb-6 flex justify-center">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgb(231 129 40)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M2 20h20" />
            <path d="M4 20V8l8-5 8 5v12" />
            <path d="M9 20v-7h6v7" />
          </svg>
        </div>
      </div>
      <h2
        className="text-xl font-bold text-text-primary mb-3"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        No bookshelves yet
      </h2>
      <p className="text-sm text-text-secondary leading-relaxed">
        We&rsquo;re still gathering shelves to feature. Check back soon to see
        what the CosyCase community has been reading.
      </p>
    </div>
  );
}

export default function FeaturedBookshelves({
  shelves,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const [firstShelf] = shelves;
  const primaryImageOfPage = firstShelf
    ? `${SITE_URL}/featured-bookshelves/${encodeURIComponent(firstShelf.file)}`
    : undefined;

  return (
    <>
      <Head>
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESCRIPTION} />
        <meta name="robots" content="max-image-preview:large" />
        <link rel="canonical" href={CANONICAL_URL} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="CosyCase" />
        <meta property="og:title" content={SEO_TITLE} key="og:title" />
        <meta
          property="og:description"
          content={SEO_DESCRIPTION}
          key="og:description"
        />
        <meta property="og:url" content={CANONICAL_URL} />
        <meta property="og:image" content={OG_IMAGE} key="og:image" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta
          property="og:image:alt"
          content="CosyCase digital bookshelf and book tracker app"
        />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              ...collectionPageSchema,
              primaryImageOfPage,
            }),
          }}
        />
      </Head>
      <div
        className="bg-surface-0 min-h-screen"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <Navbar />
        <main className="pt-16">
          <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 sm:pb-12 text-center">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Digital Bookshelf Ideas from CosyCase Readers
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-text-secondary leading-relaxed">
              Get digital bookshelf ideas from CosyCase readers. Try stacking a
              favourite series, lining up real spines on floating shelves, or
              tucking a little decoration at the end of a row. Want your own?{" "}
              <Link
                href="/how-to-make-a-digital-bookshelf/"
                className="font-semibold underline decoration-orange decoration-2 underline-offset-4"
              >
                Learn how to make a digital bookshelf
              </Link>
              .
            </p>
          </header>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
            {shelves.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
                {shelves.map((shelf) => (
                  <div
                    key={shelf.file}
                    className="mb-4 sm:mb-6 break-inside-avoid"
                  >
                    <Image
                      src={`/featured-bookshelves/${shelf.file}`}
                      alt="A featured bookshelf built in CosyCase"
                      width={shelf.width}
                      height={shelf.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                      className="w-full h-auto rounded-xl sm:rounded-2xl border border-surface-100"
                    />
                  </div>
                ))}
              </div>
            )}
            <p className="mt-8 text-center">
              <Link
                href="/how-to-make-a-digital-bookshelf/"
                className="inline-flex items-center gap-1.5 font-semibold text-charcoal transition-colors"
                style={{ cursor: "pointer" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "rgb(231 129 40)";
                  e.currentTarget.style.cursor = "pointer";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "";
                }}
              >
                Learn how to make a digital bookshelf
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  style={{ cursor: "pointer", pointerEvents: "none" }}
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </p>
          </div>
          <PromoBanner heading="Make a shelf like these." />
        </main>
      </div>
    </>
  );
}
