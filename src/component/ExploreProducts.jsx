"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProductKey, useStore } from "@/component/StoreProvider";


const products = [
  { id: 1, name: "Breed Dry Dog Food", price: 100, rating: 3, reviews: 35, image: "/images/explore1.png" },
  { id: 2, name: "CANON EOS DSLR Camera", price: 360, rating: 4, reviews: 95, image: "/images/explore2.png" },
  { id: 3, name: "ASUS FHD Gaming Laptop", price: 700, rating: 5, reviews: 325, image: "/images/explore3.png" },
  { id: 4, name: "Curology Product Set", price: 500, rating: 4, reviews: 145, image: "/images/explore4.png" },
  { id: 5, name: "Breed Dry Dog Food", price: 100, rating: 3, reviews: 35, image: "/images/explore1.png" },
  { id: 6, name: "CANON EOS DSLR Camera", price: 360, rating: 4, reviews: 95, image: "/images/explore2.png" },
  { id: 7, name: "ASUS FHD Gaming Laptop", price: 700, rating: 5, reviews: 325, image: "/images/explore3.png" },
  { id: 8, name: "Curology Product Set", price: 500, rating: 4, reviews: 145, image: "/images/explore4.png" },
];

const PAGE_SIZE = 8;

/* ----------------------------- Icons ------------------------------ */
const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20.5s-7.5-4.6-9.2-9.3C1.7 8 3.4 4.8 6.7 4.8c2 0 3.5 1.1 5.3 3.2 1.8-2.1 3.3-3.2 5.3-3.2 3.3 0 5 3.2 3.9 6.4-1.7 4.7-9.2 9.3-9.2 9.3Z" />
  </svg>
);

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const ArrowIcon = ({ direction = "right" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={direction === "left" ? "rotate-180" : ""}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

const StarIcon = ({ filled }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className={filled ? "text-[#FFAD33]" : "text-[#BFBFBF]"} fill="currentColor">
    <path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8L12 2.5Z" />
  </svg>
);

/* --------------------------- Product Card ------------------------- */
function ProductCard({ product }) {
  const { name, price, rating, reviews, image } = product;
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useStore();

  return (
    <div className="group">
      {/* Image box */}
      <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        {/* Action icons */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button
            type="button"
            aria-label={`${wishlist.some((item) => item.key === getProductKey(product)) ? "Remove from" : "Add to"} wishlist`}
            aria-pressed={wishlist.some((item) => item.key === getProductKey(product))}
            onClick={() => toggleWishlist(product)}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:bg-[#DB4444] hover:text-white"
          >
            <HeartIcon />
          </button>
          <button type="button" aria-label={`Quick view ${name}`} onClick={() => openQuickView(product)} className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:bg-[#DB4444] hover:text-white">
            <EyeIcon />
          </button>
        </div>

        {/* ===== IMAGE SLOT — ekhane tomar image boshabe ===== */}
        <div className="flex h-[152px] w-[172px] items-center justify-center">
    
          <Image src={image} alt={name} width={172} height={152} className="h-full w-full object-contain" />
         
        </div>
        {/* ================================================== */}

        {/* Add to cart (hover e dekhabe) */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-2 text-base font-medium text-white transition-transform duration-300 group-hover:translate-y-0 focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      {/* Info */}
      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-base font-medium text-black">{name}</h3>
        <div className="flex items-center gap-3">
          <span className="text-base font-medium text-[#DB4444]">${price}</span>
          <div className="flex items-center gap-2">
            <div className="flex" aria-label={`${rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <StarIcon key={n} filled={n <= rating} />
              ))}
            </div>
            <span className="text-sm font-semibold text-black/50">({reviews})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function ExploreProducts() {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const visible = products.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-16">
      {/* Header */}
      <div className="mb-10 flex items-end justify-between">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="h-10 w-5 rounded bg-[#DB4444]" />
            <span className="text-base font-semibold text-[#DB4444]">Our Products</span>
          </div>
          <h2 className="text-3xl font-semibold tracking-[0.04em] text-black md:text-4xl">
            Explore Our Products
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] text-black transition hover:bg-[#DB4444] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#F5F5F5] disabled:hover:text-black"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] text-black transition hover:bg-[#DB4444] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#F5F5F5] disabled:hover:text-black"
          >
            <ArrowIcon />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-x-[30px] gap-y-[60px] sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* View all */}
      <div className="mt-16 flex justify-center">
        <Link
          href="/products"
          className="rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-white transition hover:bg-[#c23a3a]"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}