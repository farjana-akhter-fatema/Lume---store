import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Headset, RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import Photo from "../components/Photo";
import ProductCard from "../components/ProductCard";
import { siteImages } from "../data/assets";
import { getProduct, products } from "../data/products";

/* ---------- ছোট সহায়ক কম্পোনেন্ট ---------- */

// কালো গোল বাটনের ভেতর তীর
function ArrowDot({ className = "" }) {
  return (
    <span className={`grid h-7 w-7 place-items-center rounded-full bg-ink text-white ${className}`}>
      <ArrowUpRight size={14} />
    </span>
  );
}

// ক্যাটাগরি টাইলের নিচের সাদা লেবেল
function TileLabel({ title, sub }) {
  return (
    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-white/95 py-2.5 pl-4 pr-2.5">
      <div>
        <p className="text-[13px] font-semibold leading-tight">{title}</p>
        <p className="text-[11px] text-muted">{sub}</p>
      </div>
      <ArrowDot />
    </div>
  );
}

// কাউন্টডাউন: ২ দিন ১৪ ঘণ্টা ৩৬ মিনিট ৯ সেকেন্ড পরে শেষ
function useCountdown() {
  const [end] = useState(() => Date.now() + ((2 * 24 + 14) * 60 + 36) * 60 * 1000 + 9000);
  const [left, setLeft] = useState(end - Date.now());

  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, end - Date.now())), 1000);
    return () => clearInterval(t);
  }, [end]);

  const s = Math.floor(left / 1000);
  return [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Mins", Math.floor((s % 3600) / 60)],
    ["Secs", s % 60],
  ];
}

/* ---------- সেকশন ১: Hero ---------- */
function Hero() {
  const featured = getProduct("mara-leather-tote");

  return (
    <section className="container-x pt-4">
      <div className="grid gap-4 lg:grid-cols-[0.93fr_1.07fr]">
        {/* বামে সাদা কার্ড */}
        <div className="flex min-h-[520px] flex-col justify-between rounded-[28px] bg-white p-8 md:p-12 lg:min-h-[640px]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[11px]">
              <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-semibold">NEW</span>
              Spring / Summer '26 Collection
            </span>

            <h1 className="mt-8 font-serif text-[56px] leading-[0.95] tracking-tight md:text-[78px]">
              Quiet luxury,
              <br />
              <em>everyday wear.</em>
            </h1>

            <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-muted">
              Thoughtfully made essentials in natural fabrics — designed to last, priced to live in. Free returns for 30 days.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <Link to="/collection" className="flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-medium text-white">
                Shop the collection
                <span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-ink">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
              <a href="#categories" className="rounded-full px-4 py-3 text-sm font-medium hover:bg-black/5">
                Explore lookbook
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {["#d8b79a", "#b9a58c", "#8d7a66"].map((c) => (
                <span key={c} className="h-9 w-9 rounded-full border-2 border-white" style={{ background: c }} />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[12px] font-semibold">
                <span className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={12} className="fill-ink text-ink" />
                  ))}
                </span>
                4.9/5
              </div>
              <p className="text-[11px] text-muted">Loved by 20,000+ customers</p>
            </div>
          </div>
        </div>

        {/* ডানে বড় ছবি */}
        <Photo src={siteImages.hero} tone="sand" alt="Spring collection" className="min-h-[420px] rounded-[28px] lg:min-h-[640px]" imgClassName="object-cover object-top">
          <div className="absolute right-5 top-5 rounded-2xl bg-lime px-4 py-3 text-center">
            <p className="font-serif text-4xl leading-none">-30%</p>
            <p className="mt-1 text-[10px] font-medium">on new essentials</p>
          </div>

          <Link
            to={`/product/${featured.id}`}
            className="absolute bottom-5 right-5 flex w-[280px] items-center gap-3 rounded-2xl bg-white p-2.5 pr-3 shadow-sm"
          >
            <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl" style={{ background: featured.bg }}>
              <img src={featured.image} alt={featured.name} className="h-full w-full object-cover" />
            </span>
            <span className="flex-1">
              <span className="block text-[9px] font-medium uppercase tracking-widest text-muted">Featured</span>
              <span className="block text-[13px] font-semibold leading-tight">{featured.name}</span>
              <span className="block text-[12px] text-muted">$189.00</span>
            </span>
            <ArrowDot />
          </Link>
        </Photo>
      </div>
    </section>
  );
}

/* ---------- সেকশন ২: লাইম রঙের চলমান স্ট্রিপ ---------- */
function Marquee() {
  const items = [
    "Free shipping over $75",
    "30-day easy returns",
    "Carbon-neutral delivery",
    "Ethically made",
    "Pay in 4 interest-free",
  ];
  // দুইবার লিখলে লুপ মসৃণ হয়
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className="mt-6 overflow-hidden bg-lime py-3.5">
      <div className="animate-marquee flex w-max items-center">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center text-[13px] font-medium">
            <span className="px-8">{t}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- সেকশন ৩: Shop by category ---------- */
function Categories() {
  return (
    <section id="categories" className="container-x pt-16">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="eyebrow">Browse</p>
          <h2 className="h-section">
            Shop by <em>category</em>
          </h2>
        </div>
        <Link to="/collection" className="flex items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 text-[12px] font-medium">
          View all categories <ArrowDot className="h-6 w-6" />
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-4 md:grid-rows-[320px_264px] lg:grid-cols-[2fr_1fr_1fr_2fr]">
        <Link to="/collection?category=Apparel" className="block md:row-span-2">
          <Photo src={siteImages.catApparel} tone="warm" alt="Apparel" className="h-full min-h-[300px] rounded-3xl">
            <TileLabel title="Apparel" sub="340+ products" />
          </Photo>
        </Link>

        <Link to="/collection?category=Accessories" className="block md:col-span-2">
          <Photo src={siteImages.catAccessories} tone="dusk" alt="Accessories" className="h-full min-h-[240px] rounded-3xl">
            <TileLabel title="Accessories" sub="80+ products" />
          </Photo>
        </Link>

        <Link to="/collection?category=Home+%26+Living" className="block md:row-span-2">
          <Photo src={siteImages.catHome} tone="sand" alt="Home & Living" className="h-full min-h-[300px] rounded-3xl">
            <TileLabel title="Home & Living" sub="65+ products" />
          </Photo>
        </Link>

        <Link to="/collection?filter=new" className="flex min-h-[200px] flex-col justify-between rounded-3xl bg-lime p-5">
          <p className="text-[9px] font-semibold uppercase tracking-widest">Just landed</p>
          <div>
            <p className="font-serif text-3xl leading-none">New arrivals</p>
            <p className="mt-3 flex items-center justify-between text-[11px] font-medium">
              120 new styles <ArrowDot />
            </p>
          </div>
        </Link>

        <Link to="/help#gift-cards" className="flex min-h-[200px] flex-col justify-between rounded-3xl bg-ink p-5 text-white">
          <p className="text-[9px] font-semibold uppercase tracking-widest text-white/60">The perfect gift</p>
          <div>
            <p className="font-serif text-3xl leading-none">Gift cards</p>
            <p className="mt-3 flex items-center justify-between text-[11px] font-medium">
              From $25 <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink"><ArrowUpRight size={14} /></span>
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
}

/* ---------- সেকশন ৪: Best sellers ---------- */
function BestSellers() {
  const tabs = ["All", "Footwear", "Bags", "Audio", "Watches"];
  const [tab, setTab] = useState("All");

  const stepTab = (dir) => {
    const idx = tabs.indexOf(tab);
    const next = (idx + dir + tabs.length) % tabs.length;
    setTab(tabs[next]);
  };

  const list = (tab === "All" ? products : products.filter((p) => p.category === tab)).slice(0, 4);
  // "All" এ ডিজাইনের ক্রমে ৪টা দেখাই
  const order = ["cloud-runner-sneaker", "mara-leather-tote", "halo-anc-headphones", "solo-classic-36"];
  const shown = tab === "All" ? order.map(getProduct) : list;

  return (
    <section id="best-sellers" className="container-x pt-20">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Curated for you</p>
          <h2 className="h-section">
            Best sellers <em>this week</em>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-[12px] font-medium transition ${
                tab === t ? "bg-ink text-white" : "bg-white hover:bg-white/60"
              }`}
            >
              {t}
            </button>
          ))}
          <button
            type="button"
            onClick={() => stepTab(-1)}
            className="ml-2 grid h-9 w-9 place-items-center rounded-full bg-white hover:bg-white/70"
            aria-label="Previous"
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => stepTab(1)}
            className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white hover:bg-ink/90"
            aria-label="Next"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {shown.length === 0 && <p className="py-10 text-center text-muted">No products in this category yet.</p>}
    </section>
  );
}

/* ---------- সেকশন ৫: Summer Sale ব্যানার ---------- */
function SaleBanner() {
  const time = useCountdown();

  return (
    <section id="sale" className="container-x pt-20">
      <div className="grid overflow-hidden rounded-[28px] bg-ink text-white md:grid-cols-[1fr_1.15fr]">
        <div className="p-8 md:p-12">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-lime">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Limited time offer
          </p>
          <h2 className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
            Summer Sale —
            <br />
            <em>up to 40% off</em>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
            Our biggest markdowns of the season on accessories, bags and linen essentials. While stocks last.
          </p>

          <div className="mt-7 flex gap-3">
            {time.map(([label, value]) => (
              <div key={label} className="w-[62px] rounded-xl border border-white/15 py-2.5 text-center">
                <p className="font-serif text-2xl leading-none">{String(value).padStart(2, "0")}</p>
                <p className="mt-1 text-[9px] text-white/50">{label}</p>
              </div>
            ))}
          </div>

          <Link to="/collection?filter=sale" className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime py-2 pl-5 pr-2 text-[13px] font-semibold text-ink">
            Shop the sale <ArrowDot />
          </Link>
        </div>

        <Photo src={siteImages.sale} tone="sand" alt="Summer sale" className="min-h-[300px]" />
      </div>
    </section>
  );
}

/* ---------- সেকশন ৬: ৪টি সুবিধা ---------- */
function Perks() {
  const perks = [
    { icon: Truck, title: "Free & fast shipping", text: "Complimentary delivery on orders over $75. 2–4 business days." },
    { icon: RotateCcw, title: "30-day easy returns", text: "Changed your mind? Send it back free — no questions asked." },
    { icon: ShieldCheck, title: "Secure checkout", text: "Apple Pay, Google Pay, cards & pay-in-4 — fully encrypted." },
    { icon: Headset, title: "Real human support", text: "Chat with our stylists 7 days a week, 8am–10pm." },
  ];

  return (
    <section className="container-x pt-14">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl bg-white p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime">
              <Icon size={17} />
            </span>
            <p className="mt-4 text-[14px] font-semibold">{title}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <BestSellers />
      <SaleBanner />
      <Perks />
    </>
  );
}
