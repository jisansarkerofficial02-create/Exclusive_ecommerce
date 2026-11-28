"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, Eye, Star } from "lucide-react";
import { getProductKey, useStore } from "@/component/StoreProvider";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

// Leave `image` empty ("") to keep the slot blank.
// Later set it like: image: "/assets/gamepad.png"
const products = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: "/images/flashsale1.png",
    discount: 40,
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: "/images/flashsale2.png",
    discount: 35,
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: "/images/flashsale3.png",
    discount: 30,
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    image: "/images/flashsale4.png",
    discount: 25,
    price: 375,
    oldPrice: 400,
    rating: 4.5,
    reviews: 99,
  },
];

const countdown = [
  { label: "Days", value: "03" },
  { label: "Hours", value: "23" },
  { label: "Minutes", value: "19" },
  { label: "Seconds", value: "56" },
];

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative block h-5 w-5">
            <Star
              size={20}
              strokeWidth={0}
              className="absolute left-0 top-0 fill-[#BFBFBF]"
            />
            <span
              className="absolute left-0 top-0 block h-5 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star size={20} strokeWidth={0} className="fill-[#FFAD33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function FlashSale() {
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useStore();
  const [startIndex, setStartIndex] = useState(0);
  const visibleProducts = [...products.slice(startIndex), ...products.slice(0, startIndex)];

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4">
      <div className="border-b border-black/30 pb-[60px] pt-[70px]">
        {/* ---------- header ---------- */}
        <div className="flex items-center gap-4">
          <span className="block h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold leading-5 text-[#DB4444]">
            Today’s
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-6">
          <div className="flex flex-wrap items-end gap-x-[87px] gap-y-6">
            <h2
              style={headingFont}
              className="text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black"
            >
              Flash Sales
            </h2>

            {/* countdown */}
            <div className="flex items-end gap-[17px]">
              {countdown.map((item, index) => (
                <div key={item.label} className="flex items-end gap-[17px]">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-medium leading-[18px] text-black">
                      {item.label}
                    </span>
                    <span
                      style={headingFont}
                      className="text-[32px] font-bold leading-[30px] tracking-[0.04em] text-black"
                    >
                      {item.value}
                    </span>
                  </div>
                  {index < countdown.length - 1 && (
                    <div className="mb-[6px] flex flex-col gap-2">
                      <span className="block h-1 w-1 rounded-full bg-[#DB4444]/60" />
                      <span className="block h-1 w-1 rounded-full bg-[#DB4444]/60" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* slider arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setStartIndex((index) => (index - 1 + products.length) % products.length)}
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]"
            >
              <ArrowLeft size={24} className="text-black" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setStartIndex((index) => (index + 1) % products.length)}
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]"
            >
              <ArrowRight size={24} className="text-black" />
            </button>
          </div>
        </div>

        {/* ---------- product cards ---------- */}
        <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((p) => (
            <div key={p.id} className="group">
              {/* image box */}
              <div className="relative h-[250px] w-full overflow-hidden rounded bg-[#F5F5F5]">
                {/* discount badge */}
                <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs leading-[18px] text-white">
                  -{p.discount}%
                </span>

                {/* wishlist + quick view */}
                <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
                  <button
                    type="button"
                    aria-label={`${wishlist.some((item) => item.key === getProductKey(p)) ? "Remove from" : "Add to"} wishlist`}
                    aria-pressed={wishlist.some((item) => item.key === getProductKey(p))}
                    onClick={() => toggleWishlist(p)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                  >
                    <Heart
                      size={18}
                      className={wishlist.some((item) => item.key === getProductKey(p)) ? "fill-[#DB4444] text-[#DB4444]" : "text-black"}
                    />
                  </button>
                  <button
                    type="button"
                    aria-label="Quick view"
                    onClick={() => openQuickView(p)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                  >
                    <Eye size={18} className="text-black" />
                  </button>
                </div>

                {/* image slot (empty until you add an image path) */}
                <div className="absolute inset-x-10 inset-y-[35px]">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="190px"
                      className="object-contain"
                    />
                  )}
                </div>

                {/* add to cart: slides up on hover */}
                <button
                  type="button"
                  onClick={() => addToCart(p)}
                  className="absolute inset-x-0 bottom-0 z-10 h-[41px] translate-y-full bg-black text-base font-medium text-white transition-transform duration-200 group-hover:translate-y-0 focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0"
                >
                  Add To Cart
                </button>
              </div>

              {/* info */}
              <div className="mt-4 flex flex-col gap-2">
                <h3 className="text-base font-medium leading-6 text-black">
                  {p.name}
                </h3>
                <div className="flex gap-3 text-base font-medium leading-6">
                  <span className="text-[#DB4444]">${p.price}</span>
                  <span className="text-black/50 line-through">${p.oldPrice}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stars rating={p.rating} />
                  <span className="text-sm font-semibold leading-[21px] text-black/50">
                    ({p.reviews})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ---------- view all ---------- */}
        <div className="mt-[60px] flex justify-center">
          <Link
            href="/products"
            className="flex h-14 w-[234px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}