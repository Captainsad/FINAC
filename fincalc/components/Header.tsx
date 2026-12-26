import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-brand">
          <span className="text-xl" aria-hidden>
            {"\u{1F9EE}"}
          </span>
          <span className="text-lg">FinCalc</span>
        </Link>
        <nav className="flex gap-5 text-sm font-medium text-slate-600">
          <Link href="/mortgage-calculator" className="hover:text-brand">
            Mortgage
          </Link>
          <Link href="/#calculators" className="hover:text-brand">
            All calculators
          </Link>
          <Link href="/about" className="hidden hover:text-brand sm:inline">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
