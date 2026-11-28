import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const categories = [
  { label: "Woman’s Fashion", hasSub: true },
  { label: "Men’s Fashion", hasSub: true },
  { label: "Electronics" },
  { label: "Home & Lifestyle" },
  { label: "Medicine" },
  { label: "Sports & Outdoor" },
  { label: "Baby’s & Toys" },
  { label: "Groceries & Pets" },
  { label: "Health & Beauty" },
];

export default function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4">
      <div className="flex w-full flex-col-reverse lg:flex-row">
        {/* category sidebar */}
        <aside className="w-full shrink-0 border-t border-black/20 pb-2 pt-5 lg:w-[250px] lg:border-r lg:border-t-0 lg:pb-0 lg:pr-4 lg:pt-10">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-4">
            {categories.map((cat) => (
              <li key={cat.label}>
                <Link
                  href={`/products?category=${encodeURIComponent(cat.label)}`}
                  className="flex items-center justify-between gap-2 text-sm text-black sm:text-base"
                >
                  {cat.label}
                  {cat.hasSub && <ChevronRight size={18} />}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* banner: whole area is one image */}
        <div className="min-w-0 flex-1 pt-6 lg:pl-11 lg:pt-10">
          <Link
            href="/productdetails"
            aria-label="View product details"
            className="relative block h-[200px] w-full overflow-hidden bg-black sm:h-[280px] lg:h-[344px]"
          >
            <Image
              src="/images/hero-banner.png"
              alt="Hero banner"
              fill
              priority
              sizes="(min-width: 1024px) 850px, 100vw"
              className="object-contain lg:object-cover"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}