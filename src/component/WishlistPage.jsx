"use client";

import Link from "next/link";
import Image from "next/image";
import { getProductKey, useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Demo data — `image` e tomar image path dao (e.g. "/products/bag.png") */
/* ------------------------------------------------------------------ */
const justForYou = [
  { id: 11, name: "ASUS FHD Gaming Laptop", price: 960, oldPrice: 1160, discount: 35, rating: 5, reviews: 65, image: "/images/explore3.png" },
  { id: 12, name: "IPS LCD Gaming Monitor", price: 1160, rating: 5, reviews: 65, image: "/images/flashsale3.png" },
  { id: 13, name: "HAVIT HV-G92 Gamepad", price: 560, isNew: true, rating: 5, reviews: 65, image: "/images/flashsale1.png" },
  { id: 14, name: "AK-900 Wired Keyboard", price: 200, rating: 5, reviews: 65, image: "/images/flashsale2.png" },
];

/* ----------------------------- Icons ------------------------------ */
const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M10 11v6M14 11v6" />
    <path d="M6 7l1 13h10l1-13" />
    <path d="M9 7V4h6v3" />
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const CartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="18" cy="20" r="1.4" />
    <path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L21 7H6" />
  </svg>
);

const starPath = "M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8L12 2.5Z";

function Star({ fill }) {
  return (
    <span className="relative inline-block h-5 w-5">
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full text-[#BFBFBF]" fill="currentColor" aria-hidden="true">
        <path d={starPath} />
      </svg>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#FFAD33]" fill="currentColor" aria-hidden="true">
          <path d={starPath} />
        </svg>
      </span>
    </span>
  );
}

function Stars({ rating }) {
  return (
    <div className="flex" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} fill={Math.max(0, Math.min(1, rating - (n - 1)))} />
      ))}
    </div>
  );
}

/* --------------------------- Product Card ------------------------- */
/*
  variant="wishlist"  => dane upore trash icon
  variant="suggested" => dane upore eye icon, rating dekhabe
*/
function ProductCard({ product, variant = "wishlist", onRemove, onAddToCart, onQuickView }) {
  const { name, price, oldPrice, discount, isNew, rating, reviews, image } = product;

  return (
    <div>
      <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        {/* Badge */}
        {discount && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
            -{discount}%
          </span>
        )}
        {isNew && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#00FF66] px-3 py-1 text-xs text-black">
            NEW
          </span>
        )}

        {/* Top right icon */}
        <div className="absolute right-3 top-3 z-10">
          {variant === "wishlist" ? (
            <button
              type="button"
              aria-label={`Remove ${name} from wishlist`}
              onClick={() => onRemove?.(product.key || getProductKey(product))}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:bg-[#DB4444] hover:text-white"
            >
              <TrashIcon />
            </button>
          ) : (
            <button
              type="button"
              aria-label={`Quick view ${name}`}
              onClick={() => onQuickView?.(product)}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:bg-[#DB4444] hover:text-white"
            >
              <EyeIcon />
            </button>
          )}
        </div>

        {/* ===== IMAGE SLOT — product image ekhane boshbe ===== */}
        <div className="relative mb-8 h-[152px] w-[190px]">
          {image && <Image src={image} alt={name} fill sizes="190px" className="object-contain" />}
        </div>
        {/* =================================================== */}

        {/* Add to cart bar (shobsomoy dekha jabe) */}
        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          className="absolute bottom-0 left-0 flex w-full items-center justify-center gap-2 bg-black py-2.5 text-base font-medium text-white transition hover:bg-black/80"
        >
          <CartIcon />
          Add To Cart
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-base font-medium text-black">{name}</h3>
        <div className="flex items-center gap-3">
          <span className="text-base font-medium text-[#DB4444]">${price}</span>
          {oldPrice && <span className="text-base font-medium text-black/50 line-through">${oldPrice}</span>}
        </div>
        {rating !== undefined && (
          <div className="flex items-center gap-2">
            <Stars rating={rating} />
            <span className="text-sm font-semibold text-black/50">({reviews})</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart, moveWishlistToCart, openQuickView } = useStore();

  return (
    <section className="mx-auto mt-20 w-full max-w-[1170px] px-4">
      {/* ------------------------ Wishlist ------------------------ */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl text-black">Wishlist ({wishlist.length})</h1>
        <button
          type="button"
          onClick={moveWishlistToCart}
          disabled={wishlist.length === 0}
          className="h-14 w-[223px] rounded border border-black/50 text-base font-medium text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-black"
        >
          Move All To Bag
        </button>
      </div>

      {wishlist.length > 0 ? (
        <div className="mt-[60px] grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard
              key={product.key}
              product={product}
              variant="wishlist"
              onRemove={removeFromWishlist}
              onAddToCart={addToCart}
              onQuickView={openQuickView}
            />
          ))}
        </div>
      ) : (
        <p className="mt-[60px] py-16 text-center text-base text-black/60">
          Tomar wishlist faka ache.
        </p>
      )}

      {/* ----------------------- Just For You ---------------------- */}
      <div className="mt-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#DB4444]" />
          <h2 className="text-xl text-black">Just For You</h2>
        </div>
        <Link
          href="/products"
          className="flex h-14 w-[159px] items-center justify-center rounded border border-black/50 text-base font-medium text-black transition hover:bg-black hover:text-white"
        >
          See All
        </Link>
      </div>

      <div className="mt-[60px] grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {justForYou.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            variant="suggested"
            onAddToCart={addToCart}
            onQuickView={openQuickView}
          />
        ))}
      </div>
    </section>
  );
}