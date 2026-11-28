"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/component/StoreProvider";

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function TopBanner() {
  const { language, setLanguage } = useStore();
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  return (
    <div className="w-full bg-black text-white">
      <div className="mx-auto flex max-w-292.5 items-center justify-between px-4 py-3 text-sm">
        {/* left spacer to keep the message centered */}
        <div className="hidden w-24 md:block" />

        {/* announcement */}
        <p className="flex-1 text-center text-xs sm:text-sm">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <Link href="/products" className="font-semibold underline underline-offset-2">
            ShopNow
          </Link>
        </p>

        {/* language selector */}
        <div className="relative w-24">
          <button
            type="button"
            aria-expanded={languageMenuOpen}
            aria-haspopup="menu"
            onClick={() => setLanguageMenuOpen((open) => !open)}
            className="flex w-full items-center justify-end gap-1 text-xs sm:text-sm"
          >
            {language}
            <ChevronDownIcon />
          </button>
          {languageMenuOpen && (
            <div role="menu" className="absolute right-0 top-full z-50 mt-2 min-w-36 rounded bg-white py-2 text-black shadow-lg">
              {["English", "বাংলা"].map((option) => (
                <button
                  key={option}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLanguage(option);
                    setLanguageMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-black/5"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}