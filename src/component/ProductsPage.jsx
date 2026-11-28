"use client";

import { startTransition, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { getProductKey, useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Demo data — `image` e tomar image path dao (e.g. "/products/kb.png") */
/* discount / oldPrice optional                                        */
/* ------------------------------------------------------------------ */
const baseProducts = [
  { name: "AK-900 Wired Keyboard", price: 960, oldPrice: 1160, discount: 35, rating: 3.5, reviews: 75, image: "/images/productpage1.png", category: "Gaming", color: "Color 1" },
  { name: "IPS LCD Gaming Monitor", price: 370, oldPrice: 400, discount: 30, rating: 5, reviews: 99, image: "/images/productpage2.png", category: "Computers", color: "Color 2" },
  { name: "RGB liquid CPU Cooler", price: 160, oldPrice: 170, rating: 4.5, reviews: 65, image: "/images/productpage3.png", category: "Electronics", color: "Color 3" },
];

// Demo-r jonno 18 ta product (real project e API / database theke ashbe)
const products = Array.from({ length: 18 }, (_, i) => ({
  ...baseProducts[i % 3],
  id: i + 1,
}));

const categories = [
  "Phones",
  "Computers",
  "SmartWatch",
  "Camera",
  "HeadPhones",
  "Gaming",
  "Women’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const colors = [
  { name: "Color 1", hex: "#000000" },
  { name: "Color 2", hex: "#FF0000" },
  { name: "Color 3", hex: "#00FF66" },
];

/* ----------------------------- Icons ------------------------------ */
const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20.5s-7.500-4.600-9.200-9.300C1.700 8 3.400 4.800 6.700 4.800c2 0 3.500 1.100 5.300 3.200 1.800-2.100 3.300-3.200 5.300-3.200 3.300 0 5 3.200 3.900 6.400-1.700 4.700-9.200 9.300-9.200 9.300Z" />
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const starPath = "M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8L12 2.5Z";

/* Star — half star support (rating 4.5 etc.) */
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
function ProductCard({ product }) {
  const { name, price, oldPrice, discount, rating, reviews, image } = product;
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useStore();
  const wished = wishlist.some((item) => item.key === getProductKey(product));

  return (
    <div className="group">
      <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        {/* Discount badge */}
        {discount && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
            -{discount}%
          </span>
        )}

        {/* Action icons */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button type="button" aria-label={`${wished ? "Remove from" : "Add to"} wishlist`} aria-pressed={wished} onClick={() => toggleWishlist(product)} className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:bg-[#DB4444] hover:text-white">
            <span className={wished ? "text-[#DB4444]" : "text-black"}><HeartIcon /></span>
          </button>
          <button type="button" aria-label={`Quick view ${name}`} onClick={() => openQuickView(product)} className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition hover:bg-[#DB4444] hover:text-white">
            <EyeIcon />
          </button>
        </div>

        {/* ===== IMAGE SLOT — product image ekhane boshbe ===== */}
        <div className="relative h-[152px] w-[190px]">
          {image && <Image src={image} alt={name} fill sizes="190px" className="object-contain" />}
        </div>
        {/* =================================================== */}

        {/* Add to cart (hover e dekhabe) */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-2 text-base font-medium text-white transition-transform duration-300 group-hover:translate-y-0 focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-base font-medium text-black">{name}</h3>
        <div className="flex items-center gap-3">
          <span className="text-base font-medium text-[#DB4444]">${price}</span>
          {oldPrice && <span className="text-base font-medium text-black/50 line-through">${oldPrice}</span>}
        </div>
        <div className="flex items-center gap-2">
          <Stars rating={rating} />
          <span className="text-sm font-semibold text-black/50">({reviews})</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- Main Component ------------------------- */
export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeColor, setActiveColor] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const query = searchParams.get("search") || "";
  const categoryFromUrl = searchParams.get("category") || "";

  useEffect(() => {
    startTransition(() => {
      setActiveCategory(null);
      setPage(1);
    });
  }, [searchParams]);

  const selectedCategory = activeCategory || categoryFromUrl;
  const filteredProducts = products.filter((product) => {
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesColor = !activeColor || product.color === activeColor;
    return matchesSearch && matchesCategory && matchesColor;
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return a.id - b.id;
  });
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / perPage));
  const visible = sortedProducts.slice((page - 1) * perPage, page * perPage);

  const handlePerPage = (e) => {
    const value = parseInt(e.target.value, 10);
    setPerPage(Number.isNaN(value) || value < 1 ? 1 : value);
    setPage(1);
  };

  return (
    <section className="mx-auto mt-20 w-full max-w-[1170px] px-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm text-black/50">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <span className="text-black">Shop</span>
      </nav>

      <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:gap-[30px]">
        {/* ----------------------- Sidebar ----------------------- */}
        <aside className="w-full shrink-0 lg:w-[217px]">
          <h2 className="text-base font-semibold">Shop by Category</h2>
          <ul className="mt-5 flex flex-col gap-4">
            {categories.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory(activeCategory === c ? null : c);
                    setPage(1);
                  }}
                  className={`text-left text-sm transition hover:text-[#DB4444] ${
                    activeCategory === c ? "font-semibold text-[#DB4444]" : "text-black"
                  }`}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-base font-semibold">Shop by Color</h2>
          <ul className="mt-5 flex flex-col gap-4">
            {colors.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveColor(activeColor === c.name ? null : c.name);
                    setPage(1);
                  }}
                  className={`flex items-center gap-3 text-sm transition hover:text-black ${
                    activeColor === c.name ? "font-semibold text-black" : "text-black/60"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${activeColor === c.name ? "ring-2 ring-offset-2 ring-black/30" : ""}`}
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* ------------------------ Content ----------------------- */}
        <div className="flex-1">
          {/* Show */}
          <div className="mb-6 flex flex-wrap items-center justify-end gap-4 text-sm">
            <label htmlFor="sort-products" className="text-black">Sort:</label>
            <select id="sort-products" value={sortBy} onChange={(event) => { setSortBy(event.target.value); setPage(1); }} className="h-9 rounded border border-black/30 px-2">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name</option>
            </select>
            <label htmlFor="show" className="text-black">Show:</label>
            <input
              id="show"
              type="number"
              min={1}
              max={18}
              value={perPage}
              onChange={handlePerPage}
              className="h-9 w-[72px] rounded-sm border border-black/30 px-3 text-center text-sm focus:border-black focus:outline-none"
            />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-x-[30px] gap-y-[50px] sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-base text-black/60">No products match your search or filters.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory(null);
                  setActiveColor(null);
                  setPage(1);
                  setSortBy("featured");
                  router.replace("/products");
                }}
                className="mt-4 text-sm font-medium text-[#DB4444] underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={page === n ? "page" : undefined}
                className={`h-6 w-[46px] text-xs font-medium transition ${
                  page === n ? "bg-black text-white" : "bg-[#F5F5F5] text-black hover:bg-black hover:text-white"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}