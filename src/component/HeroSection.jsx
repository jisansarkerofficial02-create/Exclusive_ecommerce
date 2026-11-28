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
      <div className="flex w-full flex-col lg:flex-row">
        {/* category sidebar */}
        <aside className="hidden w-[250px] shrink-0 border-r border-black/20 pr-4 pt-10 lg:block">
          <ul className="flex flex-col gap-4">
            {categories.map((cat) => (
              <li key={cat.label}>
                <Link
                  href={`/products?category=${encodeURIComponent(cat.label)}`}
                  className="flex items-center justify-between text-base text-black"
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
              className="object-cover"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}