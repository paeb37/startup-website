import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="flex items-center justify-between px-3 sm:px-6 lg:px-8 py-4 text-navy">
        <Link href="/" className="font-heading text-2xl sm:text-3xl">Dexter</Link>
        <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium">
          <Link href="/security" className="hover:underline">Security</Link>
          <a href="https://github.com/paeb37/dexter" className="hover:underline">GitHub</a>
          <a
            href="https://youtu.be/A9oasNHnGSg"
            className="rounded-lg bg-navy hover:bg-navy-hover px-3 sm:px-4 py-2 font-semibold text-white shadow-md"
          >
            Watch demo
          </a>
        </div>
      </nav>
    </header>
  );
}
