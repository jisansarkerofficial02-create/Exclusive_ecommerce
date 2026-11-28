"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

export default function NotFound() {
  // small fade-up entrance animation
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const reveal = (delay) => ({
    transitionDelay: `${delay}ms`,
  });

  const revealClass = `transition-all duration-700 ease-out ${
    mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  }`;

  return (
    <main className="mx-auto w-full max-w-[1170px] px-4 pb-16 pt-6 lg:pb-[100px]">
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm">
        <Link href="/" className="text-black/50 transition hover:text-black">
          Home
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">404 Error</span>
      </nav>

      <section className="mt-20 flex flex-col items-center text-center lg:mt-[100px]">
        <h1
          style={{ ...headingFont, ...reveal(0) }}
          className={`text-5xl font-medium leading-tight tracking-[0.03em] text-black sm:text-7xl lg:text-[110px] lg:leading-[115px] ${revealClass}`}
        >
          404 Not Found
        </h1>

        <p
          style={reveal(120)}
          className={`mt-8 text-base leading-6 text-black lg:mt-10 ${revealClass}`}
        >
          Your visited page not found. You may go home page.
        </p>

        <div style={reveal(240)} className={`mt-14 w-full lg:mt-20 ${revealClass}`}>
          <Link
            href="/"
            className="mx-auto flex h-14 w-full max-w-[254px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white transition duration-200 hover:bg-[#c33d3d] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB4444] focus-visible:ring-offset-2"
          >
            Back to home page
          </Link>
        </div>
      </section>
    </main>
  );
}