"use client";

import Link from "next/link";
import Image from "next/image";

/* ----------------------------- Icons ------------------------------ */
const TruckIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 6.5A1.5 1.5 0 0 1 3.5 5H14v11H2V6.5Z" />
    <path d="M14 9h4l3 3.5V16h-7V9Z" />
    <circle cx="6.5" cy="17.5" r="1.8" fill="#000" />
    <circle cx="17.5" cy="17.5" r="1.8" fill="#000" />
    <path d="M5 9h5M6 12h4" />
  </svg>
);

const HeadsetIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="1.5" />
    <rect x="17" y="13" width="4" height="6" rx="1.5" />
    <path d="M19 19c0 1.7-1.8 2.5-4 2.5h-2" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2.5 4.5 5.5v6c0 4.6 3.1 8.2 7.5 10 4.4-1.8 7.5-5.4 7.5-10v-6L12 2.5Z" />
    <path d="m8.8 12 2.4 2.4 4.2-4.6" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20V5M6 11l6-6 6 6" />
  </svg>
);

/* ------------------------------ Data ------------------------------ */
const services = [
  { id: 1, icon: <TruckIcon />, title: "FREE AND FAST DELIVERY", text: "Free delivery for all orders over $140" },
  { id: 2, icon: <HeadsetIcon />, title: "24/7 CUSTOMER SERVICE", text: "Friendly 24/7 customer support" },
  { id: 3, icon: <ShieldCheckIcon />, title: "MONEY BACK GUARANTEE", text: "We return money within 30 days" },
];

/* --------------------------- Promo Card --------------------------- */
function PromoCard({
  title,
  text,
  href,
  image, // image path, e.g. "/featured/ps5.png"
  imageFit = "object-cover", // "object-cover" ba "object-contain"
  className = "",
  titleClass = "text-2xl",
  imageSlotClass = "",
  contentClass = "",
}) {
  return (
    <div className={`relative overflow-hidden rounded bg-black text-white ${className}`}>
      {/* ===== IMAGE SLOT ===== */}
      <div className={`absolute ${imageSlotClass}`}>
        {image && (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={imageFit}
          />
        )}
      </div>
      {/* ====================== */}

      <div className={`absolute z-10 flex flex-col gap-4 ${contentClass}`}>
        <h3 className={`font-semibold tracking-[0.03em] ${titleClass}`}>{title}</h3>
        <p className="max-w-[242px] text-sm leading-[21px]">{text}</p>
        <Link
          href={href}
          className="w-fit border-b border-white/50 pb-0.5 text-base font-medium leading-6 transition hover:border-white"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function Featured() {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4">
      {/* Label */}
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <span className="text-base font-semibold text-[#DB4444]">Featured</span>
      </div>

      {/* Bento grid */}
      <div className="mt-[60px] grid grid-cols-1 gap-[30px] md:grid-cols-4 md:grid-rows-2">
        {/* PlayStation 5 */}
        <PromoCard
          title="PlayStation 5"
          image="/images/featured1.png"
          text="Black and White version of the PS5 coming out on sale."
          href="/products"
          className="h-[500px] md:col-span-2 md:row-span-2 md:h-[600px]"
          imageSlotClass="inset-0"
          contentClass="bottom-8 left-8"
        />

        {/* Women's Collections */}
        <PromoCard
          title="Women’s Collections"
          image="/images/featured2.png"
          text="Featured woman collections that give you another vibe."
          href="/products"
          className="h-[284px] md:col-span-2"
          imageSlotClass="bottom-0 right-0 top-0 w-1/2"
          contentClass="bottom-8 left-8"
        />

        {/* Speakers */}
        <PromoCard
          title="Speakers"
          image="/images/featured3.png"
          text="Amazon wireless speakers"
          href="/products"
          className="h-[284px] md:col-span-1"
          imageSlotClass="inset-0"
          contentClass="bottom-8 left-6"
        />

        {/* Perfume */}
        <PromoCard
          title="Perfume"
          image="/images/featured4.png"
          text="GUCCI INTENSE OUD EDP"
          href="/products"
          className="h-[284px] md:col-span-1"
          imageSlotClass="inset-0"
          contentClass="bottom-8 left-6"
        />
      </div>

      {/* Services */}
      <div className="mt-[140px] grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-[88px]">
        {services.map((s) => (
          <div key={s.id} className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/30">
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black text-white">
                <div className="scale-[0.8]">{s.icon}</div>
              </div>
            </div>
            <h4 className="mt-6 text-xl font-semibold uppercase leading-7">{s.title}</h4>
            <p className="mt-2 text-sm">{s.text}</p>
          </div>
        ))}
      </div>

      {/* Scroll to top */}
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] text-black shadow transition hover:bg-[#DB4444] hover:text-white"
      >
        <ArrowUpIcon />
      </button>
    </section>
  );
}