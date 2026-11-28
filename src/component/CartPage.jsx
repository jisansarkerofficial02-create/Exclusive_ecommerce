"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Demo data — `image` e tomar image path dao (e.g. "/products/lcd.png") */
/* ------------------------------------------------------------------ */
const SHIPPING = 0; // 0 => "Free"

/* ----------------------------- Icons ------------------------------ */
const ChevronUp = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 15 6-6 6 6" />
  </svg>
);

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* ----------------------- Quantity stepper ------------------------- */
function QuantityStepper({ value, onChange }) {
  return (
    <div className="flex h-11 w-[72px] items-center justify-between rounded border border-black/40 pl-3 pr-1.5">
      <span className="text-base text-black" aria-live="polite">
        {String(value).padStart(2, "0")}
      </span>
      <div className="flex flex-col">
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => onChange(Math.min(99, value + 1))}
          className="text-black transition hover:text-[#DB4444]"
        >
          <ChevronUp />
        </button>
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => onChange(Math.max(1, value - 1))}
          className="text-black transition hover:text-[#DB4444]"
        >
          <ChevronDown />
        </button>
      </div>
    </div>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function CartPage() {
  const [coupon, setCoupon] = useState("");
  const router = useRouter();
  const {
    cart: items,
    coupon: appliedCoupon,
    removeFromCart,
    updateCartQuantity,
    applyCoupon,
    notify,
  } = useStore();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = appliedCoupon ? Math.round((subtotal * appliedCoupon.percent) / 100) : 0;
  const total = subtotal - discount + SHIPPING;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (applyCoupon(coupon)) setCoupon("");
  };

  return (
    <section className="mx-auto mt-20 w-full max-w-[1170px] px-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm text-black/50">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <span className="text-black">Cart</span>
      </nav>

      {/* ------------------------- Mobile cart ------------------------- */}
      <div className="mt-10 space-y-4 md:hidden">
        {items.length > 0 ? (
          items.map((item) => (
            <article
              key={item.key}
              className="rounded px-4 py-5 text-black shadow-[0_1px_13px_rgba(0,0,0,0.08)]"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0">
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-contain" />
                  )}
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.key)}
                    className="absolute -left-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#DB4444] text-white transition hover:bg-[#c23a3a]"
                  >
                    <CloseIcon />
                  </button>
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="break-words text-base font-medium">{item.name}</h2>
                  <p className="mt-1 text-sm text-black/60">Price: ${item.price}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-black/10 pt-4">
                <div>
                  <p className="mb-2 text-sm text-black/60">Quantity</p>
                  <QuantityStepper value={item.qty} onChange={(q) => updateCartQuantity(item.key, q)} />
                </div>
                <div className="text-right">
                  <p className="mb-2 text-sm text-black/60">Subtotal</p>
                  <p className="text-base font-medium">${item.price * item.qty}</p>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="py-12 text-center text-base text-black/60">Tomar cart faka ache.</p>
        )}
      </div>

      {/* ------------------------- Desktop table ------------------------- */}
      <div className="mt-20 hidden overflow-x-auto pb-2 md:block">
        <div className="min-w-[640px]">
          {/* Header */}
          <div className="grid grid-cols-4 items-center rounded px-10 py-6 text-base text-black shadow-[0_1px_13px_rgba(0,0,0,0.08)]">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span className="text-right">Subtotal</span>
          </div>

          {/* Rows */}
          {items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.key}
                className="mt-10 grid grid-cols-4 items-center rounded px-10 py-6 text-base text-black shadow-[0_1px_13px_rgba(0,0,0,0.08)]"
              >
                {/* Product */}
                <div className="flex items-center gap-5">
                  <div className="relative h-[54px] w-[54px] shrink-0">
                    {/* ===== IMAGE SLOT — product image ekhane boshbe ===== */}
                    {item.image && (
                      <Image src={item.image} alt={item.name} fill sizes="54px" className="object-contain" />
                    )}
                    {/* =================================================== */}

                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.key)}
                      className="absolute -left-1.5 -top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#DB4444] text-white transition hover:bg-[#c23a3a]"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                  <span>{item.name}</span>
                </div>

                {/* Price */}
                <span>${item.price}</span>

                {/* Quantity */}
                <QuantityStepper value={item.qty} onChange={(q) => updateCartQuantity(item.key, q)} />

                {/* Subtotal */}
                <span className="text-right">${item.price * item.qty}</span>
              </div>
            ))
          ) : (
            <p className="py-20 text-center text-base text-black/60">Tomar cart faka ache.</p>
          )}
        </div>
      </div>

      {/* ------------------ Return / Update buttons ------------------ */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/products"
          className="flex h-14 items-center justify-center rounded border border-black/50 px-12 text-base font-medium text-black transition hover:bg-black hover:text-white"
        >
          Return To Shop
        </Link>
        <button
          type="button"
          onClick={() => notify("Your cart is up to date.")}
          className="h-14 rounded border border-black/50 px-12 text-base font-medium text-black transition hover:bg-black hover:text-white"
        >
          Update Cart
        </button>
      </div>

      {/* --------------------- Coupon + Cart Total -------------------- */}
      <div className="mt-20 flex flex-col items-start justify-between gap-12 lg:flex-row">
        {/* Coupon */}
        <form onSubmit={handleApplyCoupon} className="flex w-full flex-wrap items-center gap-4 lg:w-auto">
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Coupon Code"
            aria-label="Coupon code"
            className="h-14 w-full rounded border border-black/60 px-6 text-base text-black placeholder:text-black/50 focus:border-black focus:outline-none sm:w-[300px]"
          />
          <button
            type="submit"
            className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-white transition hover:bg-[#c23a3a]"
          >
            Apply Coupon
          </button>
          {appliedCoupon && (
            <p className="w-full text-sm text-green-700">
              {appliedCoupon.code} applied ({appliedCoupon.percent}% off).
            </p>
          )}
        </form>

        {/* Cart Total */}
        <div className="w-full rounded border-[1.5px] border-black px-6 py-8 lg:w-[470px]">
          <h2 className="text-xl font-medium text-black">Cart Total</h2>

          <div className="mt-6 flex flex-col">
            <div className="flex items-center justify-between border-b border-black/40 pb-4 text-base text-black">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex items-center justify-between border-b border-black/40 py-4 text-base text-black">
              <span>Discount:</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-black/40 py-4 text-base text-black">
              <span>Shipping:</span>
              <span>{SHIPPING === 0 ? "Free" : `$${SHIPPING}`}</span>
            </div>
            <div className="flex items-center justify-between pt-4 text-base text-black">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => router.push("/checkout")}
              disabled={items.length === 0}
              className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-white transition hover:bg-[#c23a3a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}