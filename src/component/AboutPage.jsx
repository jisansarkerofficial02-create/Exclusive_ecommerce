"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Store,
  DollarSign,
  ShoppingBag,
  Coins,
  Truck,
  Headphones,
  ShieldCheck,
} from "lucide-react";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

// Social icons as inline SVG (newer lucide-react versions removed brand icons)
function SvgIcon({ size = 22, children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Twitter = (props) => (
  <SvgIcon {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </SvgIcon>
);

const Instagram = (props) => (
  <SvgIcon {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </SvgIcon>
);

const Linkedin = (props) => (
  <SvgIcon {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </SvgIcon>
);

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

// Leave empty ("") to keep the slot blank.
// Later set it like: "/assets/about-story.png"  (recommended size: ~705 x 609)
const storyImage = "/images/about_banner.png";

const stats = [
  { icon: Store, value: "10.5k", label: "Sellers active our site" },
  { icon: DollarSign, value: "33k", label: "Monthly Product Sale" },
  { icon: ShoppingBag, value: "45.5k", label: "Customer active in our site" },
  { icon: Coins, value: "25k", label: "Annual gross sale in our site" },
];

// `image`: leave "" for a blank slot, or use e.g. "/assets/team-tom.png" (transparent PNG, ~370 x 430)
const team = [
  { id: 1, name: "Tom Cruise", role: "Founder & Chairman", image: "/images/tomcruise.png" },
  { id: 2, name: "Emma Watson", role: "Managing Director", image: "/images/emmawatson.png" },
  { id: 3, name: "Will Smith", role: "Product Designer", image: "/images/willsmith.png" },
  { id: 4, name: "Maria Gomez", role: "Head of Marketing", image: "" },
  { id: 5, name: "David Lee", role: "Lead Developer", image: "" },
  { id: 6, name: "Sophia Khan", role: "Customer Success Lead", image: "" },
  { id: 7, name: "James Carter", role: "Operations Manager", image: "" },
];

const services = [
  {
    icon: Truck,
    title: "FREE AND FAST DELIVERY",
    text: "Free delivery for all orders over $140",
  },
  {
    icon: Headphones,
    title: "24/7 CUSTOMER SERVICE",
    text: "Friendly 24/7 customer support",
  },
  {
    icon: ShieldCheck,
    title: "MONEY BACK GUARANTEE",
    text: "We return money within 30 days",
  },
];

/* ------------------------------------------------------------------ */
/* page                                                                */
/* ------------------------------------------------------------------ */

export default function About() {
  // stats: the highlighted (red) card follows hover / focus / tap
  const [activeStat, setActiveStat] = useState(1);

  // team slider
  const [visible, setVisible] = useState(3);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, team.length - visible);
  const current = Math.min(index, maxIndex);
  const pages = maxIndex + 1;

  const goTo = (i) => setIndex(Math.max(0, Math.min(i, maxIndex)));

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <main className="w-full overflow-x-hidden">
      {/* ---------- breadcrumb ---------- */}
      <div className="mx-auto w-full max-w-[1170px] px-4 pb-8 pt-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm">
          <Link href="/" className="text-black/50 transition hover:text-black">
            Home
          </Link>
          <span className="text-black/50">/</span>
          <span className="text-black">About</span>
        </nav>
      </div>

      {/* ---------- our story ---------- */}
      <section className="relative lg:h-[609px]">
        <div className="mx-auto flex w-full max-w-[1170px] flex-col px-4 lg:h-full lg:justify-center">
          <div className="max-w-[525px] lg:max-w-[calc(50%-40px)] xl:max-w-[525px]">
            <h1
              style={headingFont}
              className="text-4xl font-semibold leading-tight tracking-[0.06em] text-black sm:text-[54px] sm:leading-[64px]"
            >
              Our Story
            </h1>

            <div className="mt-8 flex flex-col gap-6 text-base leading-[26px] text-black lg:mt-10">
              <p>
                Launched in 2015, Exclusive is South Asia’s premier online
                shopping marketplace with an active presence in Bangladesh.
                Supported by wide range of tailored marketing, data and service
                solutions, Exclusive has 10,500 sellers and 300 brands and
                serves 3 million customers across the region.
              </p>
              <p>
                Exclusive has more than 1 Million products to offer, growing at
                a very fast pace. Exclusive offers a diverse assortment in
                categories ranging from consumer.
              </p>
            </div>
          </div>
        </div>

        {/* story image slot: stretches to the right edge of the screen on desktop */}
        <div className="relative mt-10 h-[320px] w-full bg-[#F5F5F5] sm:h-[420px] lg:absolute lg:inset-y-0 lg:left-[calc(50%+15px)] lg:right-0 lg:mt-0 lg:h-auto lg:w-auto">
          {storyImage && (
            <Image
              src={storyImage}
              alt="Our story"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1170px] px-4">
        {/* ---------- stats ---------- */}
        <ul className="mt-20 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:mt-[140px] lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }, i) => {
            const active = i === activeStat;
            return (
              <li
                key={label}
                tabIndex={0}
                onMouseEnter={() => setActiveStat(i)}
                onFocus={() => setActiveStat(i)}
                onClick={() => setActiveStat(i)}
                className={`flex h-[230px] cursor-pointer flex-col items-center justify-center rounded border outline-none transition-colors duration-300 ${
                  active
                    ? "border-[#DB4444] bg-[#DB4444] text-white"
                    : "border-black/30 bg-white text-black"
                }`}
              >
                <span
                  className={`flex h-20 w-20 items-center justify-center rounded-full transition-colors duration-300 ${
                    active ? "bg-white/30" : "bg-black/20"
                  }`}
                >
                  <span
                    className={`flex h-[58px] w-[58px] items-center justify-center rounded-full transition-colors duration-300 ${
                      active ? "bg-white text-black" : "bg-black text-white"
                    }`}
                  >
                    <Icon size={30} strokeWidth={1.75} />
                  </span>
                </span>

                <span
                  style={headingFont}
                  className="mt-6 text-[32px] font-bold leading-[30px] tracking-[0.04em]"
                >
                  {value}
                </span>
                <span className="mt-3 px-4 text-center text-base leading-6">
                  {label}
                </span>
              </li>
            );
          })}
        </ul>

        {/* ---------- team slider ---------- */}
        <div className="mt-20 lg:mt-[140px]">
          <div
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <ul
              className="-mx-[15px] flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${(current * 100) / visible}%)` }}
            >
              {team.map((member, i) => {
                const hidden = i < current || i >= current + visible;
                return (
                  <li
                    key={member.id}
                    aria-hidden={hidden}
                    className="shrink-0 basis-full px-[15px] sm:basis-1/2 lg:basis-1/3"
                  >
                    {/* photo slot */}
                    <div className="relative h-[360px] w-full overflow-hidden rounded bg-[#F5F5F5] sm:h-[430px]">
                      {member.image && (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                          className="object-contain object-bottom px-6 pt-8"
                        />
                      )}
                    </div>

                    <h3
                      style={headingFont}
                      className="mt-8 text-[32px] font-medium leading-[30px] tracking-[0.06em] text-black"
                    >
                      {member.name}
                    </h3>
                    <p className="mt-2 text-base leading-6 text-black">
                      {member.role}
                    </p>

                    <div className="mt-4 flex items-center gap-4 text-black">
                      {[
                        { icon: Twitter, label: "Twitter" },
                        { icon: Instagram, label: "Instagram" },
                        { icon: Linkedin, label: "LinkedIn" },
                      ].map(({ icon: SocialIcon, label }) => (
                        <a
                          key={label}
                          href={
                            label === "Twitter"
                              ? "https://x.com/"
                              : label === "Instagram"
                                ? "https://www.instagram.com/"
                                : "https://www.linkedin.com/"
                          }
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} on ${label}`}
                          tabIndex={hidden ? -1 : 0}
                          className="transition hover:text-[#DB4444]"
                        >
                          <SocialIcon size={22} />
                        </a>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* pagination dots */}
          <div className="mt-12 flex items-center justify-center gap-3">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-[#DB4444] ring-2 ring-[#DB4444]/25 ring-offset-2"
                    : "bg-black/25 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ---------- services ---------- */}
        <div className="mb-10 mt-20 grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-3 sm:gap-x-8 lg:mb-[70px] lg:mt-[140px] lg:gap-x-[88px]">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-black/20">
                <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black text-white">
                  <Icon size={30} strokeWidth={1.75} />
                </span>
              </span>
              <h3 className="mt-6 text-xl font-semibold uppercase leading-7 text-black">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-[21px] text-black">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}