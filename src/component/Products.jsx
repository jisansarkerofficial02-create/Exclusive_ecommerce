"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, Star } from "lucide-react";
import { getProductKey, useStore } from "@/component/StoreProvider";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

// Leave `image` empty ("") to keep the slot blank.
// Later set it like: image: "/assets/coat.png"
const products = [
  {
    id: 1,
    name: "The north coat",
    image: "/images/product1.png",
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
  },
  {
    id: 2,
    name: "Gucci duffle bag",
    image: "/images/product2.png",
    price: 960,
    oldPrice: 1160,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 3,
    name: "RGB liquid CPU Cooler",
    image: "/images/product3.png",
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 4,
    name: "Small BookSelf",
    image: "/images/product4.png",
    price: 360,
    rating: 5,
    reviews: 65,
  },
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

export default function Products() {
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useStore();

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4">
      <div className="pb-[70px] pt-[70px]">
        {/* ---------- header ---------- */}
        <div className="flex items-center gap-4">
          <span className="block h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold leading-5 text-[#DB4444]">
            This Month
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-6">
          <h2
            style={headingFont}
            className="text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black"
          >
            Best Selling Products
          </h2>

          <Link
            href="/products"
            className="flex h-14 w-[159px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white"
          >
            View All
          </Link>
        </div>

        {/* ---------- product cards ---------- */}
        <div className="mt-[60px] grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div key={p.id} className="group">
              {/* image box */}
              <div className="relative h-[250px] w-full overflow-hidden rounded bg-[#F5F5F5]">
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
                  {p.oldPrice && (
                    <span className="text-black/50 line-through">
                      ${p.oldPrice}
                    </span>
                  )}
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
      </div>
    </section>
  );
}