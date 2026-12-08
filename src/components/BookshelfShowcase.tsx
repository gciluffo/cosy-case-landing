import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const FEATURES = [
  {
    label: "Your Shelf",
    heading: "A book tracker that looks like your bookshelf",
    body: "With the CosyCase virtual bookshelf app, you can see your books lined up by their spines, keep a reading log, and build a to-be-read (TBR) shelf.",
    bullets: [
      "Mark books as currently reading, finished, or want to read",
      "Revisit finished books in your reading history",
      "Arrange books in any order you like",
    ],
    screenshot: "/screenshots/bookshelf.webp",
    alt: "CosyCase virtual bookshelf with real book spines lined up on wooden shelves",
  },
  {
    label: "Spines",
    heading: "Real book spines, not just covers",
    body: "Arrange your books spine-out, like a shelf at home. If you have a favourite edition, use a matching spine so it looks like the copy you actually own.",
    bullets: [
      "Choose from available book spine images",
      "Photograph your own copy and let CosyCase crop the spine",
      "Generate custom spine art with AI if you don't have a photo",
    ],
    screenshot: "/screenshots/create-spine.webp",
    alt: "Custom book spine preview for Project Hail Mary with gold artwork and an astronaut",
  },
  {
    label: "Bulk Import",
    heading: "A bookshelf scanner for your home library",
    body: "Photograph a shelf and CosyCase suggests titles from the visible spines. Add several books to your digital bookshelf at once instead of looking up each title by hand.",
    bullets: [
      "Take a shelf photo or choose one from your camera roll",
      "Review the suggested titles and authors before importing",
      "Choose which books to add and which digital shelf to put them on",
    ],
    screenshot: "/screenshots/bulk-import.webp",
    alt: "Bulk import screen showing matched titles next to the photographed book spines",
  },
  {
    label: "Community",
    heading: "Reading is better together",
    body: "Share your shelf with friends, explore what others are reading, and earn badges for every milestone. Unlock exclusive shelf decorations as your reading life grows.",
    bullets: [
      "Share your shelf and see others' collections",
      "Earn badges for reading milestones",
      "Unlock cozy collectables and shelf decor",
    ],
    screenshot: "/screenshots/sharing.webp",
    alt: "CosyCase sharing and community",
  },
];

const PHOTO_INTERVAL_MS = 3000;

export default function BookshelfShowcase() {
  // photoIndex — drives the phone screenshot, runs on a 3s independent timer
  const [photoIndex, setPhotoIndex] = useState(0);
  // scrollIndex — drives the orange border highlight, updated by scroll position
  const [scrollIndex, setScrollIndex] = useState(0);

  const photoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Independent photo rotation timer — 3s
  const restartPhotoTimer = () => {
    if (photoTimerRef.current) clearInterval(photoTimerRef.current);
    photoTimerRef.current = setInterval(() => {
      setPhotoIndex((i) => (i + 1) % FEATURES.length);
    }, PHOTO_INTERVAL_MS);
  };

  useEffect(() => {
    restartPhotoTimer();
    return () => {
      if (photoTimerRef.current) clearInterval(photoTimerRef.current);
    };
  }, []);

  // Scroll-driven border highlight — whichever block center is closest to viewport center
  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let closestDist = Infinity;
      blockRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = i;
        }
      });
      setScrollIndex(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // set initial value without waiting for a scroll event
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Clicking a block or dot jumps the phone to that screenshot
  const handleBlockClick = (index: number) => {
    setPhotoIndex(index);
    restartPhotoTimer();
  };

  return (
    <section id="bookshelf" className="py-20 md:py-28 bg-[rgb(252_250_246)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest text-[rgb(231_129_40)] uppercase mb-3">
            Visualize Your Library
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[rgb(36_36_33)] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            See what your digital bookshelf can look like.
          </h2>
        </div>

        {/* items-center vertically centers the phone against the left column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — feature blocks, border follows scroll position */}
          <div className="flex flex-col gap-1">
            {FEATURES.map((f, i) => {
              const active = i === scrollIndex;
              const isShelf = i === 0;
              const featureButton = (
                <button
                  onClick={() => handleBlockClick(i)}
                  className={`block w-full cursor-pointer rounded-2xl px-6 pt-5 text-left ${
                    isShelf ? "pb-2" : "pb-5"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tracking-widest uppercase mb-1.5 block transition-colors duration-300 ${
                      active
                        ? "text-[rgb(231_129_40)]"
                        : "text-[rgb(180_178_175)]"
                    }`}
                  >
                    {f.label}
                  </span>
                  <h3
                    className="text-xl font-bold mb-3 text-[rgb(36_36_33)]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {f.heading}
                  </h3>
                  <p className="text-sm text-[rgb(139_138_134)] leading-relaxed mb-4">
                    {f.body}
                  </p>
                  <ul className="space-y-2">
                    {f.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[rgb(255_250_245)] border border-[rgb(255_242_229)] flex items-center justify-center">
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M2 6l3 3 5-5"
                              stroke="rgb(231 129 40)"
                              strokeWidth={1.8}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="text-sm text-[rgb(50_47_42)]">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
              return (
                <div
                  key={f.label}
                  ref={(el) => {
                    blockRefs.current[i] = el;
                  }}
                  className={`rounded-2xl border transition-colors duration-300 ${
                    active
                      ? "border-[rgb(231_129_40)] bg-[rgb(255_250_245)]"
                      : "border-transparent hover:bg-[rgb(244_242_238)]"
                  }`}
                >
                  {featureButton}
                  {isShelf && (
                    <div className="px-6 pb-3">
                      <Link
                        href="/book-tracker-app/"
                        className="inline-block py-2 text-sm font-semibold text-charcoal underline decoration-orange decoration-2 underline-offset-4"
                      >
                        See how to track the books you read
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
            <p className="px-6 pt-4 text-sm text-charcoal">
              Starting with the books you own?{" "}
              <Link
                href="/how-to-make-a-digital-bookshelf/#scan-a-physical-shelf"
                className="font-semibold underline decoration-orange decoration-2 underline-offset-4"
              >
                See how to scan a bookshelf from a photo
              </Link>
              .
            </p>
          </div>

          {/* Right — phone mockup, vertically centered by parent items-center */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Ambient glow */}
              <div
                aria-hidden
                className="absolute inset-0 -m-8 rounded-3xl opacity-10 blur-2xl"
                style={{ background: "rgb(231 129 40)" }}
              />
              {/* Phone shell */}
              <div className="relative w-[260px] sm:w-[280px] aspect-[9/19] rounded-[36px] bg-[rgb(17_16_14)] shadow-2xl ring-1 ring-black/10 overflow-hidden p-[6px]">
                <div className="relative w-full h-full rounded-[30px] overflow-hidden">
                  {FEATURES.map((f, i) => (
                    <div
                      key={f.screenshot}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        i === photoIndex ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Image
                        src={f.screenshot}
                        alt={f.alt}
                        fill
                        className="object-cover object-top"
                        sizes="280px"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress dot indicators — follow photoIndex */}
              <div className="flex justify-center gap-2 mt-6">
                {FEATURES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleBlockClick(i)}
                    aria-label={`View ${FEATURES[i].label}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === photoIndex
                        ? "w-6 bg-[rgb(231_129_40)]"
                        : "w-1.5 bg-[rgb(219_218_215)] hover:bg-[rgb(180_178_175)]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
