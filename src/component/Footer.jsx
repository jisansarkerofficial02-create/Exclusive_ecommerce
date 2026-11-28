"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Image paths — ekhane tomar image er path boshao (public folder er    */
/* bhitor). Faka ("") rakhle slot faka thakbe.                         */
/* ------------------------------------------------------------------ */
const IMAGES = {
  qr: "/images/QrCode.png",
  googlePlay: "/images/GooglePlay.png",
  appStore: "/images/AppStore.png",
};

/* ----------------------------- Icons ------------------------------ */
const SendIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 3 10 14" />
    <path d="M21 3 14.5 21l-4.5-7-7-4.5L21 3Z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V8.5a.5.5 0 0 1 .5-.5Z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 5.9c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.7-2.3.9a3.6 3.6 0 0 0-6.2 3.3A10.2 10.2 0 0 1 3.5 4.9a3.6 3.6 0 0 0 1.1 4.8c-.6 0-1.2-.2-1.6-.4 0 1.8 1.2 3.3 2.9 3.6-.5.1-1.1.2-1.6.1.5 1.4 1.8 2.5 3.4 2.5A7.3 7.3 0 0 1 2 17.1 10.2 10.2 0 0 0 7.5 18.7c6.6 0 10.3-5.5 10.3-10.3v-.5c.7-.5 1.2-1.1 1.7-1.9Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.5 9.5v8M6.5 6.2v.1M10.5 17.5v-8M10.5 12.5a3 3 0 0 1 6 0v5" />
  </svg>
);

const CopyrightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M14.8 9.5a3.5 3.5 0 1 0 0 5" />
  </svg>
);

/* ------------------------------ Data ------------------------------ */
const accountLinks = [
  { label: "My Account", href: "/account" },
  { label: "Login / Register", href: "/login" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shop", href: "/products" },
];

const quickLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms Of Use", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: <FacebookIcon /> },
  { label: "Twitter", href: "https://x.com/", icon: <TwitterIcon /> },
  { label: "Instagram", href: "https://www.instagram.com/", icon: <InstagramIcon /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: <LinkedinIcon /> },
];

/* ------------------------ Small helper pieces --------------------- */
function FooterLinks({ title, links }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-xl font-medium">{title}</h3>
      <ul className="mt-2 flex flex-col gap-4 text-base">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="opacity-90 transition hover:opacity-100 hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ImageSlot({ src, alt, width, height, className = "" }) {
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width, height }}>
      {src && <Image src={src} alt={alt} fill sizes={`${width}px`} className="object-contain" />}
    </div>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function Footer() {
  const { saveSubscriber } = useStore();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (event) => {
    event.preventDefault();
    try {
      saveSubscriber(email);
      setEmail("");
      setMessage("Thanks for subscribing.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <footer className="mt-[140px] w-full bg-black text-white">
      {/* Top */}
      <div className="mx-auto grid max-w-[1170px] grid-cols-1 gap-12 px-4 pb-16 pt-20 sm:grid-cols-2 xl:grid-cols-[217px_175px_150px_150px_1fr] xl:gap-x-8 xl:gap-y-10">
        {/* Exclusive / Subscribe */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold tracking-[0.03em]">Exclusive</h2>
          <h3 className="mt-2 text-xl font-medium">Subscribe</h3>
          <p className="text-base">Get 10% off your first order</p>

          <form
            onSubmit={handleSubscribe}
            className="mt-2 flex h-12 w-full items-center rounded border border-white/80 pl-4 pr-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              placeholder="Enter your email"
              className="w-full bg-transparent text-base text-white placeholder:text-white/40 focus:outline-none"
            />
            <button type="submit" aria-label="Subscribe" className="text-white transition hover:text-[#DB4444]">
              <SendIcon />
            </button>
          </form>
          {message && <p role="status" className="text-sm text-white/80">{message}</p>}
        </div>

        {/* Support */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Support</h3>
          <div className="mt-2 flex flex-col gap-4 text-base">
            <p className="max-w-[175px] leading-6">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <a href="mailto:exclusive@gmail.com" className="hover:underline">exclusive@gmail.com</a>
            <a href="tel:+88015888889999" className="hover:underline">+88015-88888-9999</a>
          </div>
        </div>

        {/* Account */}
        <FooterLinks title="Account" links={accountLinks} />

        {/* Quick Link */}
        <FooterLinks title="Quick Link" links={quickLinks} />

        {/* Download App */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Download App</h3>
          <p className="mt-2 text-xs font-medium text-white/70">Save $3 with App New User Only</p>

          <div className="flex items-center gap-2">
            {/* ===== QR CODE SLOT ===== */}
            <ImageSlot src={IMAGES.qr} alt="QR code" width={80} height={80} />
            {/* ======================== */}

            <div className="flex flex-col gap-1">
              {/* ===== GOOGLE PLAY SLOT ===== */}
              <ImageSlot src={IMAGES.googlePlay} alt="Get it on Google Play" width={104} height={40} />
              {/* ============================ */}

              {/* ===== APP STORE SLOT ===== */}
              <ImageSlot src={IMAGES.appStore} alt="Download on the App Store" width={104} height={40} />
              {/* ========================== */}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-6">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="transition hover:text-[#DB4444]">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="border-t border-white/20">
        <div className="mx-auto flex max-w-[1170px] items-center justify-center gap-2 px-4 py-4 text-base text-white/40">
          <CopyrightIcon />
          <span>Copyright Rimel 2022. All right reserved</span>
        </div>
      </div>
    </footer>
  );
}