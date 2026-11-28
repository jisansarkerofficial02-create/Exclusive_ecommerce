"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

/* ----------------------------- Icons ------------------------------ */
const SearchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.500-3.500" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* --------------------------- Search box --------------------------- */
function SearchBox({ className = "" }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/products?search=${encodeURIComponent(q)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`flex h-[38px] items-center rounded bg-[#F5F5F5] pl-5 pr-3 ${className}`}
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="What are you looking for?"
        className="w-full bg-transparent text-xs text-black placeholder:text-black/50 focus:outline-none"
      />
      <button type="submit" aria-label="Search" className="ml-2 text-black">
        <SearchIcon />
      </button>
    </form>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function AuthNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="w-full border-b border-black/30 bg-white">
      <div className="mx-auto flex h-[62px] max-w-[1170px] items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-[0.03em] text-black">
          Exclusive
        </Link>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden items-center gap-12 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`text-base text-black underline-offset-[6px] transition hover:underline ${
                isActive(l.href) ? "underline decoration-black/50" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop search */}
        <SearchBox className="hidden w-[243px] md:flex" />

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="md:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-5 border-t border-black/10 px-4 pb-6 pt-5 md:hidden">
          <SearchBox className="w-full" />
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`w-fit text-base text-black underline-offset-[6px] ${
                  isActive(l.href) ? "underline decoration-black/50" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}