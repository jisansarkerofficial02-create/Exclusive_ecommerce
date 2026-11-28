"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import AccountDropdown from "@/component/AccountDropdown";
import { useStore } from "@/component/StoreProvider";

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h7.78a2 2 0 0 0 1.95-1.57L20.1 7H5.12" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return open ? (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  ) : (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/* Icon + lal badge (count 0 hole badge lukano thakbe) */
function IconLink({ href, label, count = 0, children }) {
  return (
    <Link href={href} aria-label={label} className="relative flex items-center text-black">
      {children}
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DB4444] px-1 text-[10px] leading-none text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

const links = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

/*
  Props (optional):
  - wishlistCount : heart icon er lal badge e number
  - cartCount     : cart icon er lal badge e number
*/
export default function Navbar({ wishlistCount = 0, cartCount = 0 }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, cart, wishlist, logout } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  /* ------------------------------------------------------------------ */
  /* LOGIN STATE                                                         */
  /* Ekhon manually true/false dao. Pore real auth system (next-auth,    */
  /* Firebase, context etc.) er value diye replace korbe.                */
  /*   false => "Sign Up" link dekhabe, dropdown dekhabe na              */
  /*   true  => "Sign Up" lukabe, account dropdown dekhabe               */
  /* ------------------------------------------------------------------ */
  const isLoggedIn = Boolean(user);
  const visibleLinks = isLoggedIn
    ? [...links.filter((link) => link.href !== "/signup"), { label: "My Account", href: "/account" }]
    : links;

  // Je page e acho shetar niche underline dekhabe
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="w-full border-b border-black/20 bg-white">
      <div className="mx-auto flex max-w-292.5 items-center justify-between gap-6 px-4 py-6">
        {/* logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide text-black">
          Exclusive
        </Link>

        {/* nav links */}
        <nav className="hidden items-center gap-12 lg:flex">
          {visibleLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-base text-black ${
                isActive(link.href) ? "border-b border-black/50 pb-1" : "pb-1"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* search + icons */}
        <div className="flex items-center gap-6">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              const search = query.trim();
              if (search) router.push(`/products?search=${encodeURIComponent(search)}`);
            }}
            className="hidden items-center rounded bg-[#F5F5F5] py-2 pl-5 pr-3 sm:flex"
          >
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What are you looking for?"
              className="w-48 bg-transparent text-xs text-black outline-none placeholder:text-black/50"
            />
            <button type="submit" aria-label="Search products" className="text-black">
              <SearchIcon />
            </button>
          </form>

          {/* Wishlist -> /wishlist page */}
          <IconLink href="/wishlist" label="Wishlist" count={wishlist.length || wishlistCount}>
            <HeartIcon />
          </IconLink>

          {/* Cart -> /cart page */}
          <IconLink href="/cart" label="Cart" count={cart.reduce((sum, item) => sum + item.qty, 0) || cartCount}>
            <CartIcon />
          </IconLink>

          {/* Account dropdown — shudhu login korle dekhabe */}
          {isLoggedIn && <AccountDropdown onLogout={logout} />}

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center justify-center text-black lg:hidden"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`${menuOpen ? "block" : "hidden"} border-t border-black/10 px-4 py-4 lg:hidden`}
      >
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            const search = query.trim();
            if (search) {
              setMenuOpen(false);
              router.push(`/products?search=${encodeURIComponent(search)}`);
            }
          }}
          className="mb-4 flex items-center rounded bg-[#F5F5F5] py-2 pl-4 pr-3 sm:hidden"
        >
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="w-full bg-transparent text-sm outline-none"
          />
          <button type="submit" aria-label="Search products" className="text-black">
            <SearchIcon />
          </button>
        </form>
        <ul className="mx-auto flex max-w-292.5 flex-col gap-4">
          {visibleLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`block py-1 text-base text-black ${
                  isActive(link.href) ? "font-semibold" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}