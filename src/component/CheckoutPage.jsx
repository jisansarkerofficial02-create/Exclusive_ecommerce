"use client";

import { startTransition, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Demo order data — `image` e tomar image path dao                    */
/* ------------------------------------------------------------------ */
const SHIPPING = 0; // 0 => "Free"

/* ------------------------------------------------------------------ */
/* Payment logo — Bank option er dane 4 ta logo. `src` e path dao      */
/* (e.g. "/payments/visa.png"). Faka rakhle slot faka thakbe.          */
/* ------------------------------------------------------------------ */
const paymentLogos = [
  { name: "bKash", src: "", width: 28, height: 20 },
  { name: "Visa", src: "", width: 40, height: 20 },
  { name: "Mastercard", src: "", width: 32, height: 20 },
  { name: "Nagad", src: "", width: 32, height: 20 },
];

/* ----------------------- Breadcrumb data -------------------------- */
const breadcrumb = [
  { label: "Account", href: "/account" },
  { label: "My Account", href: "/account" },
  { label: "Product", href: "/products" },
  { label: "View Cart", href: "/cart" },
];

/* ------------------------ Input field ----------------------------- */
function Field({ id, label, required = false, type = "text", value, onChange, autoComplete }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-base text-black/40">
        {label}
        {required && <span className="text-[#DB4444]">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        className="h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base text-black focus:outline-none focus:ring-1 focus:ring-black/40"
      />
    </div>
  );
}

/* ------------------------- Radio option --------------------------- */
function PaymentOption({ id, value, label, checked, onChange, children }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-4">
      <span className="flex items-center gap-4">
        <input
          id={id}
          type="radio"
          name="payment"
          value={value}
          checked={checked}
          onChange={onChange}
          className="h-6 w-6 shrink-0 cursor-pointer appearance-none rounded-full border border-black bg-white checked:bg-black checked:shadow-[inset_0_0_0_4px_white]"
        />
        <span className="text-base text-black">{label}</span>
      </span>
      {children}
    </label>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function CheckoutPage() {
  const { cart: orderItems, coupon: appliedCoupon, user, applyCoupon, placeOrder, updateProfile } = useStore();
  const [confirmation, setConfirmation] = useState(null);
  const [form, setForm] = useState({
    firstName: "",
    company: "",
    street: "",
    apartment: "",
    city: "",
    phone: "",
    email: "",
  });
  const [saveInfo, setSaveInfo] = useState(true);
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");

  useEffect(() => {
    if (!user) return;
    startTransition(() =>
      setForm((current) => ({
        ...current,
        firstName: current.firstName || user.firstName || user.name || "",
        street: current.street || user.address || "",
        city: current.city || user.city || "",
        phone: current.phone || user.phone || "",
        email: current.email || (user.email?.includes("@") ? user.email : ""),
      }))
    );
  }, [user]);

  const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = appliedCoupon ? Math.round((subtotal * appliedCoupon.percent) / 100) : 0;
  const total = subtotal - discount + SHIPPING;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleApplyCoupon = () => {
    if (applyCoupon(coupon)) setCoupon("");
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const order = placeOrder({
      customer: form,
      payment,
      items: orderItems.map(({ key, name, price, qty, image, options }) => ({
        key,
        name,
        price,
        qty,
        image,
        options,
      })),
      subtotal,
      discount,
      shipping: SHIPPING,
      total,
    });
    if (!order) return;
    if (saveInfo && user) {
      updateProfile({
        firstName: form.firstName,
        address: form.street,
        city: form.city,
        phone: form.phone,
        email: form.email,
      });
    }
    setConfirmation(order);
  };

  return (
    <section className="mx-auto mt-20 w-full max-w-[1170px] px-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 text-sm text-black/50">
        {breadcrumb.map((b) => (
          <span key={b.label} className="flex items-center gap-3">
            <Link href={b.href} className="hover:text-black">{b.label}</Link>
            <span>/</span>
          </span>
        ))}
        <span className="text-black">CheckOut</span>
      </nav>

      {confirmation ? (
        <div className="mt-16 rounded border border-green-200 bg-green-50 p-8 text-center">
          <h1 className="text-2xl font-semibold text-green-800">Order confirmed</h1>
          <p className="mt-3 text-base text-green-900">Order number: {confirmation.id}</p>
          <p className="mt-2 text-sm text-green-800">
            Demo order saved in this browser. No payment was processed.
          </p>
          <Link href="/products" className="mt-6 inline-flex h-12 items-center rounded bg-[#DB4444] px-8 font-medium text-white">
            Continue shopping
          </Link>
        </div>
      ) : orderItems.length === 0 ? (
        <div className="mt-16 rounded border border-black/10 p-8 text-center">
          <h1 className="text-2xl font-semibold">Your cart is empty</h1>
          <Link href="/products" className="mt-6 inline-flex h-12 items-center rounded bg-[#DB4444] px-8 font-medium text-white">
            Browse products
          </Link>
        </div>
      ) : (
      <form
        onSubmit={handlePlaceOrder}
        className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-[470px_minmax(0,527px)] lg:justify-between"
      >
        {/* ------------------- Billing details ------------------- */}
        <div>
          <h1 className="text-4xl font-medium tracking-[0.04em] text-black">Billing Details</h1>

          <div className="mt-12 flex flex-col gap-8">
            <Field id="firstName" label="First Name" required value={form.firstName} onChange={handleChange} autoComplete="given-name" />
            <Field id="company" label="Company Name" value={form.company} onChange={handleChange} autoComplete="organization" />
            <Field id="street" label="Street Address" required value={form.street} onChange={handleChange} autoComplete="address-line1" />
            <Field id="apartment" label="Apartment, floor, etc. (optional)" value={form.apartment} onChange={handleChange} autoComplete="address-line2" />
            <Field id="city" label="Town/City" required value={form.city} onChange={handleChange} autoComplete="address-level2" />
            <Field id="phone" label="Phone Number" required type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" />
            <Field id="email" label="Email Address" required type="email" value={form.email} onChange={handleChange} autoComplete="email" />
          </div>

          <label htmlFor="saveInfo" className="mt-8 flex cursor-pointer items-center gap-4 text-base text-black">
            <input
              id="saveInfo"
              type="checkbox"
              checked={saveInfo}
              onChange={(e) => setSaveInfo(e.target.checked)}
              className="h-6 w-6 cursor-pointer rounded accent-[#DB4444]"
            />
            Save this information for faster check-out next time
          </label>
        </div>

        {/* --------------------- Order summary -------------------- */}
        <div className="lg:pt-[104px]">
          {/* Items */}
          <ul className="flex flex-col gap-8">
            {orderItems.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-4 text-base text-black">
                <div className="flex items-center gap-6">
                  {/* ===== IMAGE SLOT — product image ekhane boshbe ===== */}
                  <div className="relative h-[54px] w-[54px] shrink-0">
                    {item.image && (
                      <Image src={item.image} alt={item.name} fill sizes="54px" className="object-contain" />
                    )}
                  </div>
                  {/* =================================================== */}
                  <span>{item.name}</span>
                </div>
                <span>${item.price * item.qty}</span>
              </li>
            ))}
          </ul>

          {/* Totals */}
          <div className="mt-8 flex flex-col text-base text-black">
            <div className="flex items-center justify-between border-b border-black/40 pb-4">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex items-center justify-between border-b border-black/40 py-4">
              <span>Discount:</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-black/40 py-4">
              <span>Shipping:</span>
              <span>{SHIPPING === 0 ? "Free" : `$${SHIPPING}`}</span>
            </div>
            <div className="flex items-center justify-between pt-4">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          {/* Payment */}
          <div className="mt-8 flex flex-col gap-6">
            <PaymentOption
              id="bank"
              value="bank"
              label="Bank"
              checked={payment === "bank"}
              onChange={() => setPayment("bank")}
            >
              <span className="flex flex-wrap items-center gap-2 text-xs text-black/60">
                {paymentLogos.map((logo) => (
                  <span
                    key={logo.name}
                    className="rounded border border-black/10 px-2 py-1"
                  >
                    {logo.name}
                  </span>
                ))}
              </span>
            </PaymentOption>

            <PaymentOption
              id="cod"
              value="cod"
              label="Cash on delivery"
              checked={payment === "cod"}
              onChange={() => setPayment("cod")}
            />
          </div>

          {/* Coupon */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon Code"
              aria-label="Coupon code"
              className="h-14 w-full rounded border border-black/60 px-6 text-base text-black placeholder:text-black/50 focus:border-black focus:outline-none sm:w-[300px]"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-white transition hover:bg-[#c23a3a]"
            >
              Apply Coupon
            </button>
            {appliedCoupon && <p className="w-full text-sm text-green-700">{appliedCoupon.code} applied.</p>}
          </div>

          {/* Place order */}
          <button
            type="submit"
            className="mt-8 h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-white transition hover:bg-[#c23a3a]"
          >
            Place Order
          </button>
        </div>
      </form>
      )}
    </section>
  );
}