import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Book Tracker App", href: "/book-tracker-app/" },
  { label: "How to Make a Digital Bookshelf", href: "/how-to-make-a-digital-bookshelf/" },
  { label: "Featured Bookshelves", href: "/featured-bookshelves/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[rgb(17_16_14)] text-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 pb-5"
        >
          {FOOTER_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-xs text-text-inverse underline decoration-orange underline-offset-4"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[rgb(139_138_134)]">
            © {year} CosyCase. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[rgb(139_138_134)]">
            <span>Made with</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[rgb(231_129_40)]"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>by a very cosy rat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
