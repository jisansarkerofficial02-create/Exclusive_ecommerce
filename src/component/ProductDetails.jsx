"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Eye, Star, Minus, Plus, Truck, RefreshCw } from "lucide-react";
import { getProductKey, useStore } from "@/component/StoreProvider";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

// `images`: leave "" for a blank slot, or use e.g. "/assets/gamepad-1.png"
// (first one is the big image by default, all 4 are thumbnails)
const product = {
  name: "Havic HV G-92 Gamepad",
  category: { label: "Gaming", href: "/products?category=Gaming" },
  rating: 4,
  reviews: 150,
  inStock: true,
  price: 192,
  description:
    "PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.",
  images: ["/images/productdetailsbig.png", "/images/productdetails2.png", "/images/productdetails3.png", "/images/productdetails4.png"],
  colours: [
    { name: "Blue", hex: "#A0BCE0" },
    { name: "Red", hex: "#E07575" },
  ],
  sizes: ["XS", "S", "M", "L", "XL"],
  defaultSize: "M",
  maxQty: 10,
};

// `image`: leave "" for a blank slot, or use e.g. "/assets/related-1.png"
const relatedItems = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", image: "/images/flashsale1.png", discount: 40, price: 120, oldPrice: 160, rating: 5, reviews: 88 },
  { id: 2, name: "AK-900 Wired Keyboard", image: "/images/flashsale2.png", discount: 35, price: 960, oldPrice: 1160, rating: 4, reviews: 75 },
  { id: 3, name: "IPS LCD Gaming Monitor", image: "/images/flashsale3.png", discount: 30, price: 370, oldPrice: 400, rating: 5, reviews: 99 },
  { id: 4, name: "RGB liquid CPU Cooler", image: "/images/product3.png", price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
];

/* ------------------------------------------------------------------ */
/* small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function Stars({ rating, size = 20 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative block" style={{ width: size, height: size }}>
            <Star
              size={size}
              strokeWidth={0}
              className="absolute left-0 top-0 fill-[#BFBFBF]"
            />
            <span
              className="absolute left-0 top-0 block overflow-hidden"
              style={{ width: `${fill * 100}%`, height: size }}
            >
              <Star size={size} strokeWidth={0} className="fill-[#FFAD33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function RoundIconButton({ label, active, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white transition hover:scale-110"
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* page                                                                */
/* ------------------------------------------------------------------ */

export default function ProductDetails() {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useStore();
  const mainProduct = { ...product, key: "havic-hv-g92", image: product.images[0] };
  const mainWished = wishlist.some((item) => item.key === getProductKey(mainProduct));

  // gallery
  const [activeImg, setActiveImg] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  // options
  const [colour, setColour] = useState(0);
  const [size, setSize] = useState(product.defaultSize);
  const [qty, setQty] = useState(1);

  // postal code check
  const [postalOpen, setPostalOpen] = useState(false);
  const [postal, setPostal] = useState("");
  const [postalResult, setPostalResult] = useState(null);

  const handleZoomMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const handleBuyNow = () => {
    addToCart(mainProduct, qty, { color: product.colours[colour].name, size });
    router.push("/checkout");
  };

  const handlePostalSubmit = (e) => {
    e.preventDefault();
    if (/^\d{4,6}$/.test(postal.trim())) {
      setPostalResult({ ok: true, text: `Delivery is available to ${postal.trim()}` });
    } else {
      setPostalResult({ ok: false, text: "Enter a valid postal code" });
    }
  };

  const mainImage = product.images[activeImg];

  return (
    <main className="mx-auto w-full max-w-[1170px] px-4 pb-10 pt-6">
      {/* breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
      >
        <Link href="/account" className="text-black/50 transition hover:text-black">
          Account
        </Link>
        <span className="text-black/50">/</span>
        <Link
          href={product.category.href}
          className="text-black/50 transition hover:text-black"
        >
          {product.category.label}
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      {/* ---------- product ---------- */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:mt-[74px] lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-10 xl:gap-[70px]">
        {/* gallery */}
        <div className="flex min-w-0 flex-col-reverse gap-4 lg:flex-row lg:gap-5 xl:gap-[30px]">
          {/* thumbnails */}
          <div className="flex gap-3 overflow-x-auto lg:w-[120px] lg:shrink-0 lg:flex-col lg:gap-4 lg:overflow-visible xl:w-[170px]">
            {product.images.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImg(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={activeImg === i}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded bg-[#F5F5F5] transition sm:h-[100px] sm:w-[100px] lg:h-[118px] lg:w-full xl:h-[138px] ${
                  activeImg === i
                    ? "ring-2 ring-[#DB4444]"
                    : "ring-0 hover:ring-2 hover:ring-black/20"
                }`}
              >
                {src && (
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="170px"
                    className="object-contain p-3"
                  />
                )}
              </button>
            ))}
          </div>

          {/* main image (hover to zoom) */}
          <div
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
            onMouseMove={handleZoomMove}
            className={`relative h-[320px] w-full overflow-hidden rounded bg-[#F5F5F5] sm:h-[460px] lg:h-[520px] lg:flex-1 xl:h-[600px] ${
              mainImage ? "cursor-zoom-in" : ""
            }`}
          >
            {mainImage && (
              <Image
                src={mainImage}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1280px) 500px, 100vw"
                style={{ transformOrigin: origin }}
                className={`object-contain p-8 transition-transform duration-200 ${
                  zoom ? "scale-150" : "scale-100"
                }`}
              />
            )}
          </div>
        </div>

        {/* info */}
        <div className="min-w-0">
          <h1
            style={headingFont}
            className="text-2xl font-semibold leading-6 tracking-[0.03em] text-black"
          >
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-2">
              <Stars rating={product.rating} />
              <span className="text-sm leading-[21px] text-black/50">
                ({product.reviews} Reviews)
              </span>
            </div>
            <span className="hidden h-4 w-px bg-black/50 sm:block" />
            <span
              className={`text-sm leading-[21px] ${
                product.inStock ? "text-[#00FF66]" : "text-[#DB4444]"
              }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <p
            style={headingFont}
            className="mt-4 text-2xl leading-6 tracking-[0.03em] text-black"
          >
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-6 text-sm leading-[21px] text-black">
            {product.description}
          </p>

          <hr className="mt-6 border-black/50" />

          {/* colours */}
          <div className="mt-6 flex items-center gap-6">
            <span style={headingFont} className="text-xl leading-5 tracking-[0.03em] text-black">
              Colours:
            </span>
            <div className="flex items-center gap-4" role="radiogroup" aria-label="Colour">
              {product.colours.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  role="radio"
                  aria-checked={colour === i}
                  aria-label={c.name}
                  onClick={() => setColour(i)}
                  style={{ backgroundColor: c.hex }}
                  className={`h-5 w-5 rounded-full transition ${
                    colour === i
                      ? "ring-2 ring-black ring-offset-2"
                      : "hover:ring-2 hover:ring-black/30 hover:ring-offset-2"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* sizes */}
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <span style={headingFont} className="text-xl leading-5 tracking-[0.03em] text-black">
              Size:
            </span>
            <div className="flex flex-wrap items-center gap-4" role="radiogroup" aria-label="Size">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => setSize(s)}
                  className={`flex h-8 w-8 items-center justify-center rounded border text-sm font-medium transition ${
                    size === s
                      ? "border-[#DB4444] bg-[#DB4444] text-white"
                      : "border-black/50 text-black hover:border-[#DB4444]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* quantity + buy + wishlist */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex h-11 w-[159px] items-stretch overflow-hidden rounded border border-black/50">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex w-10 items-center justify-center border-r border-black/50 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus size={20} />
              </button>
              <span
                aria-live="polite"
                className="flex flex-1 items-center justify-center text-xl font-medium"
              >
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty >= product.maxQty}
                onClick={() => setQty((q) => Math.min(product.maxQty, q + 1))}
                className="flex w-10 items-center justify-center bg-[#DB4444] text-white transition hover:bg-[#c33d3d] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={20} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="h-11 w-[165px] rounded bg-[#DB4444] text-base font-medium text-white transition hover:bg-[#c33d3d] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Buy Now
            </button>

            <button
              type="button"
              aria-label="Add to wishlist"
              aria-pressed={mainWished}
              onClick={() => toggleWishlist(mainProduct)}
              className="flex h-10 w-10 items-center justify-center rounded border border-black/50 transition hover:border-[#DB4444]"
            >
              <Heart
                size={22}
                className={
                  mainWished
                    ? "fill-[#DB4444] text-[#DB4444]"
                    : "text-black"
                }
              />
            </button>
          </div>

          {/* delivery box */}
          <div className="mt-8 rounded border border-black/50 lg:mt-10">
            <div className="flex items-start gap-4 p-4">
              <Truck size={36} strokeWidth={1.5} className="mt-1 shrink-0 text-black" />
              <div className="min-w-0 flex-1">
                <p className="text-base font-medium leading-6 text-black">Free Delivery</p>
                <button
                  type="button"
                  onClick={() => setPostalOpen((o) => !o)}
                  aria-expanded={postalOpen}
                  className="mt-2 text-left text-xs font-medium leading-[18px] text-black underline underline-offset-2 transition hover:text-[#DB4444]"
                >
                  Enter your postal code for Delivery Availability
                </button>

                {postalOpen && (
                  <form onSubmit={handlePostalSubmit} className="mt-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={postal}
                        onChange={(e) => {
                          setPostal(e.target.value);
                          setPostalResult(null);
                        }}
                        placeholder="Postal code"
                        aria-label="Postal code"
                        className="h-9 min-w-0 flex-1 rounded bg-[#F5F5F5] px-3 text-sm outline-none focus:ring-2 focus:ring-[#DB4444]/40"
                      />
                      <button
                        type="submit"
                        className="h-9 rounded bg-black px-4 text-sm font-medium text-white transition hover:bg-black/80"
                      >
                        Check
                      </button>
                    </div>
                    {postalResult && (
                      <p
                        role="status"
                        className={`mt-2 text-xs ${
                          postalResult.ok ? "text-green-600" : "text-[#DB4444]"
                        }`}
                      >
                        {postalResult.text}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-black/50 p-4">
              <RefreshCw size={36} strokeWidth={1.5} className="mt-1 shrink-0 text-black" />
              <div>
                <p className="text-base font-medium leading-6 text-black">Return Delivery</p>
                <p className="mt-2 text-xs font-medium leading-[18px] text-black">
                  Free 30 Days Delivery Returns.{" "}
                  <Link
                    href="/return-policy"
                    className="underline underline-offset-2 transition hover:text-[#DB4444]"
                  >
                    Details
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- related items ---------- */}
      <section className="mt-16 lg:mt-[100px]">
        <div className="flex items-center gap-4">
          <span className="block h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold leading-5 text-[#DB4444]">
            Related Item
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-4">
          {relatedItems.map((p) => {
            const wished = wishlist.some((item) => item.key === getProductKey(p));
            return (
              <div key={p.id} className="group">
                <div className="relative h-[250px] w-full overflow-hidden rounded bg-[#F5F5F5]">
                  {p.discount && (
                    <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs leading-[18px] text-white">
                      -{p.discount}%
                    </span>
                  )}

                  <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
                    <RoundIconButton
                      label="Add to wishlist"
                      active={wished}
                      onClick={() => toggleWishlist(p)}
                    >
                      <Heart
                        size={18}
                        className={wished ? "fill-[#DB4444] text-[#DB4444]" : "text-black"}
                      />
                    </RoundIconButton>
                    <RoundIconButton
                      label="Quick view"
                      onClick={() => openQuickView(p)}
                    >
                      <Eye size={18} className="text-black" />
                    </RoundIconButton>
                  </div>

                  {/* image slot */}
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

                  <button
                    type="button"
                    onClick={() => addToCart(p)}
                    className="absolute inset-x-0 bottom-0 z-10 h-[41px] translate-y-full bg-black text-base font-medium text-white transition-transform duration-200 focus-visible:translate-y-0 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0"
                  >
                    Add To Cart
                  </button>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <h3 className="text-base font-medium leading-6 text-black">{p.name}</h3>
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
            );
          })}
        </div>
      </section>

    </main>
  );
}