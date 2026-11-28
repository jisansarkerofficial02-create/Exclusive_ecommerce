"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
} from "lucide-react";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

// `active: true` shows the red highlighted card (Camera in the design)
const categories = [
  { id: 1, name: "Phones", href: "/category/phones", icon: Smartphone },
  { id: 2, name: "Computers", href: "/category/computers", icon: Monitor },
  { id: 3, name: "SmartWatch", href: "/category/smartwatch", icon: Watch },
  { id: 4, name: "Camera", href: "/category/camera", icon: Camera, active: true },
  { id: 5, name: "HeadPhones", href: "/category/headphones", icon: Headphones },
  { id: 6, name: "Gaming", href: "/category/gaming", icon: Gamepad2 },
];

export default function Category() {
  const [startIndex, setStartIndex] = useState(0);
  const orderedCategories = [...categories.slice(startIndex), ...categories.slice(0, startIndex)];

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4">
      <div className="border-b border-black/30 pb-[70px] pt-[70px]">
        {/* label */}
        <div className="flex items-center gap-4">
          <span className="block h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold leading-5 text-[#DB4444]">
            Categories
          </span>
        </div>

        {/* title + arrows */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2
            style={headingFont}
            className="text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black"
          >
            Browse By Category
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setStartIndex((index) => (index - 1 + categories.length) % categories.length)}
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]"
            >
              <ArrowLeft size={24} className="text-black" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setStartIndex((index) => (index + 1) % categories.length)}
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]"
            >
              <ArrowRight size={24} className="text-black" />
            </button>
          </div>
        </div>

        {/* category cards */}
        <div className="mt-[60px] grid grid-cols-2 gap-[30px] sm:grid-cols-3 lg:grid-cols-6">
          {orderedCategories.map(({ id, name, icon: Icon, active }) => (
            <Link
              key={id}
              href={`/products?category=${encodeURIComponent(name)}`}
              className={`flex h-[145px] flex-col items-center justify-center gap-4 rounded border transition-colors duration-200 ${
                active
                  ? "border-[#DB4444] bg-[#DB4444] text-white"
                  : "border-black/30 bg-white text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white"
              }`}
            >
              <Icon size={56} strokeWidth={1.25} />
              <span className="text-base leading-6">{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}