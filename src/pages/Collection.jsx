import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Check, ChevronDown, ChevronUp, LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import Photo from "../components/Photo";
import ProductCard from "../components/ProductCard";
import { siteImages } from "../data/assets";
import { categoryPills, products } from "../data/products";

const categoryOptions = [
  ["Apparel", 62],
  ["Bags", 34],
  ["Footwear", 28],
  ["Accessories", 46],
  ["Home & Living", 28],
];
const sizes = ["XS", "S", "M", "L", "XL"];
const colors = [
  { name: "Stone", hex: "#e4e1da" },
  { name: "Black", hex: "#1c1c1c" },
  { name: "Sand", hex: "#d9c3a0" },
  { name: "Clay", hex: "#a8693f" },
  { name: "Sage", hex: "#8fa47d" },
  { name: "Sky", hex: "#a9c0dc" },
];

/* সাইডবারের প্রতিটা বক্স — খোলা/বন্ধ করা যায় */
function FilterBlock({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-line py-4">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-[13px] font-semibold">
        {title}
        {open ? <ChevronUp size={14} className="text-muted" /> : <ChevronDown size={14} className="text-muted" />}
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

/* দুই মাথার প্রাইস স্লাইডার */
function PriceRange({ value, onChange }) {
  const [min, max] = value;
  const MAX = 300;
  return (
    <div>
      <div className="relative mb-5 h-5">
        <div className="absolute left-0 right-0 top-[9px] h-0.5 rounded bg-line" />
        <div
          className="absolute top-[9px] h-0.5 rounded bg-ink"
          style={{ left: `${(min / MAX) * 100}%`, right: `${100 - (max / MAX) * 100}%` }}
        />
        <input type="range" min="0" max={MAX} value={min} className="range-thumb"
          onChange={(e) => onChange([Math.min(+e.target.value, max - 10), max])} />
        <input type="range" min="0" max={MAX} value={max} className="range-thumb"
          onChange={(e) => onChange([min, Math.max(+e.target.value, min + 10)])} />
      </div>
      <div className="flex gap-2">
        {[
          ["$", min, (v) => onChange([Math.min(v, max - 10), max])],
          ["$", max, (v) => onChange([min, Math.max(v, min + 10)])],
        ].map(([sym, val, set], i) => (
          <label key={i} className="flex flex-1 items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-[13px]">
            <span className="text-muted">{sym}</span>
            <input type="number" value={val} onChange={(e) => set(+e.target.value || 0)} className="w-full bg-transparent outline-none" />
          </label>
        ))}
      </div>
    </div>
  );
}

/* লিস্ট ভিউয়ের জন্য এক সারির কার্ড */
function ListRow({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="flex gap-5 rounded-2xl bg-white p-3">
      <div className="h-36 w-36 shrink-0 overflow-hidden rounded-xl" style={{ background: product.bg }}>
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-[15px] font-medium">{product.name}</p>
        <p className="mt-1 text-[12px] text-muted">
          {product.meta} · ★ {product.rating} ({product.reviews})
        </p>
      </div>
      <p className="self-center pr-4 text-[16px] font-semibold">${product.price}</p>
    </Link>
  );
}

export default function Collection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category");
  const urlFilter = searchParams.get("filter");
  const urlQuery = searchParams.get("q") || "";

  const [pill, setPill] = useState(urlCategory || "All");
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [loadedAll, setLoadedAll] = useState(false);

  // সাইডবারের ফিল্টার
  const [cats, setCats] = useState(urlCategory ? [urlCategory] : []);
  const [price, setPrice] = useState([0, 300]);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [inStock, setInStock] = useState(true);

  useEffect(() => {
    setPill(urlCategory || "All");
    setCats(urlCategory ? [urlCategory] : []);
  }, [urlCategory]);

  const selectPill = (c) => {
    setPill(c);
    setCats(c === "All" ? [] : [c]);
    const next = new URLSearchParams(searchParams);
    if (c === "All") next.delete("category");
    else next.set("category", c);
    setSearchParams(next, { replace: true });
  };

  const toggleCat = (c) =>
    setCats((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const clearAll = () => {
    setPill("All");
    setCats([]);
    setPrice([0, 300]);
    setSize(null);
    setColor(null);
    setSearchParams({}, { replace: true });
  };

  // পিল + ক্যাটাগরি + সার্চ + প্রাইস দিয়ে ফিল্টার, তারপর সাজানো
  const list = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();
    let l = products.filter((p) => {
      if (urlFilter === "new" && p.badge !== "New in") return false;
      if (urlFilter === "sale" && !p.oldPrice) return false;
      if (cats.length > 0 && !cats.includes(p.category)) return false;
      if (cats.length === 0 && pill !== "All" && p.category !== pill) return false;
      if (q && !`${p.name} ${p.category} ${p.meta}`.toLowerCase().includes(q)) return false;
      return p.price >= price[0] && p.price <= price[1];
    });
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [pill, cats, price, sort, urlFilter, urlQuery]);

  const chips = [
    ...(urlFilter === "new"
      ? [{ label: "New in", remove: () => { const n = new URLSearchParams(searchParams); n.delete("filter"); setSearchParams(n, { replace: true }); } }]
      : []),
    ...(urlFilter === "sale"
      ? [{ label: "On sale", remove: () => { const n = new URLSearchParams(searchParams); n.delete("filter"); setSearchParams(n, { replace: true }); } }]
      : []),
    ...(urlQuery
      ? [{ label: `Search: "${urlQuery}"`, remove: () => { const n = new URLSearchParams(searchParams); n.delete("q"); setSearchParams(n, { replace: true }); } }]
      : []),
    ...cats.map((c) => ({ label: c, remove: () => toggleCat(c) })),
    ...(price[0] !== 0 || price[1] !== 300 ? [{ label: `$${price[0]} – $${price[1]}`, remove: () => setPrice([0, 300]) }] : []),
    ...(size ? [{ label: `Size ${size}`, remove: () => setSize(null) }] : []),
    ...(color ? [{ label: color, remove: () => setColor(null) }] : []),
  ];

  const heading =
    urlFilter === "new"
      ? "New arrivals"
      : urlFilter === "sale"
      ? "Summer sale"
      : urlQuery
      ? `Results for "${urlQuery}"`
      : pill !== "All"
      ? pill
      : "Women's collection";

  return (
    <div className="container-x pt-6">
      {/* breadcrumb */}
      <p className="text-[11px] text-muted">
        <Link to="/">Home</Link> / <Link to="/collection">Shop</Link> / <span className="text-ink">Women</span>
      </p>

      {/* শিরোনাম + সর্ট */}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">{heading}</h1>
          <p className="mt-3 text-[13px] text-muted">{list.length} curated products · Natural fabrics, made to last</p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 rounded-full border border-line bg-white/60 px-4 py-2 text-[12px]">
            <span className="text-muted">Sort by:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent font-medium outline-none">
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
          <div className="flex gap-1">
            <button onClick={() => setView("grid")} aria-label="Grid" className={`grid h-9 w-9 place-items-center rounded-lg ${view === "grid" ? "bg-ink text-white" : "bg-white"}`}>
              <LayoutGrid size={15} />
            </button>
            <button onClick={() => setView("list")} aria-label="List" className={`grid h-9 w-9 place-items-center rounded-lg ${view === "list" ? "bg-ink text-white" : "bg-white"}`}>
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* ক্যাটাগরি পিল */}
      <div className="mt-7 flex flex-wrap gap-2">
        {categoryPills.map((c) => (
          <button
            key={c}
            onClick={() => selectPill(c)}
            className={`rounded-full px-4 py-2 text-[12px] font-medium transition ${
              pill === c ? "bg-ink text-white" : "bg-white hover:bg-white/60"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[230px_1fr]">
        {/* ---------- বাম সাইডবার ---------- */}
        <aside>
          <div className="mb-3 flex items-center justify-between">
            <p className="flex items-center gap-2 text-[13px] font-semibold">
              <SlidersHorizontal size={14} /> Filters
            </p>
            <button onClick={clearAll} className="text-[11px] text-muted underline">
              Clear all
            </button>
          </div>

          <FilterBlock title="Category">
            <ul className="space-y-3">
              {categoryOptions.map(([name, n]) => (
                <li key={name}>
                  <label className="flex cursor-pointer items-center gap-3 text-[13px]">
                    <span
                      className={`grid h-4 w-4 place-items-center rounded border ${
                        cats.includes(name) ? "border-ink bg-ink text-white" : "border-ink/30 bg-white"
                      }`}
                    >
                      {cats.includes(name) && <Check size={11} />}
                    </span>
                    <input type="checkbox" className="hidden" checked={cats.includes(name)} onChange={() => toggleCat(name)} />
                    {name}
                    <span className="text-muted">({n})</span>
                  </label>
                </li>
              ))}
            </ul>
          </FilterBlock>

          <FilterBlock title="Price">
            <PriceRange value={price} onChange={setPrice} />
          </FilterBlock>

          <FilterBlock title="Size">
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(size === s ? null : s)}
                  className={`h-9 min-w-9 rounded-lg border px-2 text-[12px] font-medium ${
                    size === s ? "border-ink bg-ink text-white" : "border-line bg-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </FilterBlock>

          <FilterBlock title="Color">
            <div className="flex flex-wrap gap-2.5">
              {colors.map((c) => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => setColor(color === c.name ? null : c.name)}
                  className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-cream ${
                    color === c.name ? "ring-2 ring-ink" : "ring-1 ring-black/10"
                  }`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </FilterBlock>

          <FilterBlock title="Rating" defaultOpen={false}>
            <ul className="space-y-2 text-[13px] text-muted">
              <li>4★ & up</li>
              <li>3★ & up</li>
            </ul>
          </FilterBlock>

          <FilterBlock title="Material" defaultOpen={false}>
            <ul className="space-y-2 text-[13px] text-muted">
              <li>Linen</li>
              <li>Leather</li>
              <li>Cotton</li>
            </ul>
          </FilterBlock>

          <div className="flex items-center justify-between border-t border-line pt-4 text-[13px] font-semibold">
            In stock only
            <button
              onClick={() => setInStock(!inStock)}
              aria-label="In stock only"
              className={`relative h-5 w-9 rounded-full transition ${inStock ? "bg-ink" : "bg-line"}`}
            >
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${inStock ? "left-[18px]" : "left-0.5"}`} />
            </button>
          </div>
        </aside>

        {/* ---------- ডান পাশে প্রোডাক্ট ---------- */}
        <div>
          {chips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2 text-[12px]">
              <span className="text-muted">Active:</span>
              {chips.map((c) => (
                <button key={c.label} onClick={c.remove} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-medium">
                  {c.label} <X size={11} />
                </button>
              ))}
            </div>
          )}

          {list.length === 0 ? (
            <p className="rounded-2xl bg-white p-10 text-center text-muted">No products match your filters.</p>
          ) : view === "grid" ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 xl:grid-cols-3">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}

              {/* ৯ নম্বর জায়গায় ম্যাগাজিন কার্ড */}
              {pill === "All" && (
                <Photo src={siteImages.story} tone="stone" alt="The Linen Edit" className="flex aspect-[4/5] flex-col justify-between rounded-2xl p-5">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/10 to-white/80" />
                  <p className="relative text-[10px] font-semibold uppercase tracking-widest text-ink/75">Style guide</p>
                  <div className="relative">
                    <p className="font-serif text-[28px] leading-[1.05]">
                      The Linen Edit: <em>5 ways to wear it</em>
                    </p>
                    <Link to="/journal" className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime py-1.5 pl-4 pr-1.5 text-[12px] font-semibold">
                      Read the story
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white">
                        <ArrowUpRight size={12} />
                      </span>
                    </Link>
                  </div>
                </Photo>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {list.map((p) => (
                <ListRow key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* নিচে "Load more" */}
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="text-[12px] text-muted">Showing {list.length} of {list.length} products</p>
            <div className="h-0.5 w-44 rounded bg-line">
              <div className="h-full w-full rounded bg-ink" />
            </div>
            <button
              type="button"
              onClick={() => setLoadedAll(true)}
              className="mt-2 rounded-full border border-ink/25 bg-white px-6 py-3 text-[13px] font-medium hover:bg-ink hover:text-white"
            >
              {loadedAll ? "All curated products shown" : "Load more products"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
