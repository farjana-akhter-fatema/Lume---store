import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Check, Heart, Minus, Plus, RotateCcw, Share2, Star, Truck, X, ZoomIn } from "lucide-react";
import Photo from "../components/Photo";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";
import { useCart } from "../context/CartContext";
import { siteImages } from "../data/assets";
import { getProduct, ratingBars, reviews as initialReviews } from "../data/products";
import { money } from "../utils/format";

const colorOptions = [
  { name: "Caramel", hex: "#b5651d" },
  { name: "Black", hex: "#1c1c1c" },
  { name: "Sand", hex: "#d9cdb4" },
  { name: "Brown", hex: "#6b3a1a" },
];
const sizeOptions = [
  { name: "Mini", dim: "24 × 18 cm", ok: true },
  { name: "Standard", dim: "38 × 30 cm", ok: true },
  { name: "Large", dim: "44 × 34 cm", ok: false },
];
// গ্যালারির ছোট ছবিগুলোর পেছনের রঙ
const thumbBgs = ["#c9a27f", "#d9b896", "#e4d3bb", "#b68d68"];

const accordions = [
  {
    key: "details",
    title: "Details & materials",
    items: [
      "Full-grain Italian pebbled leather, vegetable tanned",
      'Fits a 16" laptop · Magnetic snap closure',
      "Inner zip pocket + 2 slip pockets",
      "Ethically made in Portugal",
    ],
  },
  { key: "shipping", title: "Shipping & returns", text: "Free standard delivery over $75. Free 30-day returns — drop off in store or request a home pickup." },
  { key: "care", title: "Care guide", text: "Wipe with a soft damp cloth. Condition twice a year and keep away from direct heat." },
];

function Accordion() {
  const [open, setOpen] = useState("details");
  return (
    <div className="mt-6 border-t border-line">
      {accordions.map((a) => (
        <div key={a.key} className="border-b border-line py-4">
          <button onClick={() => setOpen(open === a.key ? null : a.key)} className="flex w-full items-center justify-between text-[13px] font-semibold">
            {a.title}
            {open === a.key ? <Minus size={14} /> : <Plus size={14} />}
          </button>
          {open === a.key && (
            <div className="mt-4 text-[12.5px] text-muted">
              {a.items ? (
                <ul className="space-y-2.5">
                  {a.items.map((i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check size={13} className="mt-0.5 shrink-0 text-ink" /> {i}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="leading-relaxed">{a.text}</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Product() {
  const { id } = useParams();
  const product = getProduct(id);
  const navigate = useNavigate();
  const { addItem, isWishlisted, toggleWishlist } = useCart();

  const [thumb, setThumb] = useState(0);
  const [color, setColor] = useState("Caramel");
  const [size, setSize] = useState("Standard");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reviewList, setReviewList] = useState(initialReviews);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewText, setReviewText] = useState("");

  const liked = product ? isWishlisted(product.id) : false;

  if (!product) {
    return (
      <div className="container-x py-32 text-center">
        <p className="font-serif text-4xl">Product not found</p>
        <Link to="/collection" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm text-white">
          Back to shop
        </Link>
      </div>
    );
  }

  const save = product.oldPrice ? product.oldPrice - product.price : 0;
  const discount = product.oldPrice ? Math.round((save / product.oldPrice) * 100) : 0;
  const delivery = new Date(Date.now() + 4 * 86400000).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const youMayLike = ["riva-cat-eye-shades", "solo-classic-36", "fjord-chunky-knit", "cloud-runner-sneaker"].map(getProduct);
  const gallery = [product.image, siteImages.pdpDetail, siteImages.pdpLifestyle, product.image];

  const handleAdd = () => {
    addItem(product.id, { color, size }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  const buyNow = () => {
    addItem(product.id, { color, size }, qty);
    navigate("/checkout");
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewText.trim()) return;
    setReviewList((prev) => [
      {
        id: Date.now(),
        title: reviewTitle.trim(),
        time: "Just now",
        text: reviewText.trim(),
        name: "You",
        meta: `Verified buyer · ${color}, ${size}`,
        initial: "Y",
        photos: false,
      },
      ...prev,
    ]);
    setReviewTitle("");
    setReviewText("");
    setReviewOpen(false);
  };

  return (
    <div className="container-x pt-6">
      <p className="text-[11px] text-muted">
        <Link to="/" className="hover:text-ink">Home</Link> / <Link to="/collection" className="hover:text-ink">Shop</Link> /{" "}
        <Link to={`/collection?category=${encodeURIComponent(product.category)}`} className="hover:text-ink">{product.category}</Link> /{" "}
        <span className="text-ink">{product.name}</span>
      </p>

      {/* ---------- গ্যালারি + তথ্য ---------- */}
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex gap-4">
          {/* ছোট ছবির লাইন */}
          <div className="hidden flex-col gap-3 sm:flex">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setThumb(i)}
                className={`h-[88px] w-[72px] overflow-hidden rounded-xl ${thumb === i ? "ring-2 ring-ink ring-offset-2 ring-offset-cream" : ""}`}
                style={{ background: i === 0 ? product.bg : thumbBgs[i] }}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          {/* বড় ছবি */}
          <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-[640px]" style={{ background: thumb === 0 ? product.bg : thumbBgs[thumb] }}>
            {discount > 0 && (
              <span className="absolute left-4 top-4 z-10 rounded-full bg-[#f9c5c5] px-3 py-1.5 text-[11px] font-semibold text-[#b42318]">-{discount}% Sale</span>
            )}
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 hover:bg-white"
              aria-label="Zoom"
            >
              <ZoomIn size={15} />
            </button>
            <img src={gallery[thumb]} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {gallery.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full bg-ink ${i === thumb ? "w-6" : "w-1.5 opacity-25"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* ডান পাশের তথ্য */}
        <div>
          <p className="flex items-center gap-2 text-[12px]">
            <Stars size={13} />
            <span className="font-semibold">{product.rating}</span>
            <a href="#reviews" className="text-muted underline">{product.reviews} reviews</a>
          </p>

          <div className="mt-3 flex items-start justify-between gap-4">
            <h1 className="font-serif text-[44px] leading-[1.02] tracking-tight md:text-5xl">{product.name}</h1>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-white"
                aria-label="Share"
                title={copied ? "Link copied!" : "Copy link"}
              >
                {copied ? <Check size={15} /> : <Share2 size={15} />}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-white"
                aria-label="Save"
              >
                <Heart size={15} className={liked ? "fill-sale text-sale" : ""} />
              </button>
            </div>
          </div>

          <p className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold">{money(product.price)}</span>
            {product.oldPrice && <span className="text-sm text-muted line-through">{money(product.oldPrice)}</span>}
            {save > 0 && <span className="rounded-full bg-lime px-2.5 py-1 text-[11px] font-semibold">You save ${save}</span>}
          </p>

          <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-muted">
            A roomy everyday piece made from full-grain pebbled leather that softens beautifully with time. Unlined interior, magnetic closure and an inner zip pocket for the essentials.
          </p>

          {/* রঙ */}
          <p className="mt-6 text-[12px]">
            <span className="text-muted">Color:</span> <span className="font-semibold">{color}</span>
          </p>
          <div className="mt-3 flex gap-3">
            {colorOptions.map((c) => (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                className={`h-8 w-8 rounded-full ring-offset-2 ring-offset-cream ${color === c.name ? "ring-2 ring-ink" : "ring-1 ring-black/10"}`}
                style={{ background: c.hex }}
              />
            ))}
          </div>

          {/* সাইজ */}
          <div className="mt-6 flex items-center justify-between text-[12px]">
            <p><span className="text-muted">Size:</span> <span className="font-semibold">{size}</span></p>
            <Link to="/help#size-guide" className="text-muted underline hover:text-ink">Size guide</Link>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {sizeOptions.map((s) => (
              <button
                key={s.name}
                disabled={!s.ok}
                onClick={() => setSize(s.name)}
                className={`rounded-xl border px-3 py-2.5 text-center ${
                  size === s.name ? "border-ink bg-ink text-white" : "border-line bg-white"
                } ${!s.ok ? "cursor-not-allowed opacity-40" : ""}`}
              >
                <span className="block text-[12px] font-semibold">{s.name}</span>
                <span className={`block text-[10px] ${size === s.name ? "text-white/60" : "text-muted"}`}>{s.dim}</span>
              </button>
            ))}
          </div>

          {/* পরিমাণ + বাটন */}
          <div className="mt-6 flex gap-3">
            <div className="flex items-center rounded-full border border-line bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-12 w-10 place-items-center" aria-label="Less"><Minus size={14} /></button>
              <span className="w-6 text-center text-sm font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="grid h-12 w-10 place-items-center" aria-label="More"><Plus size={14} /></button>
            </div>
            <button onClick={handleAdd} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-semibold text-white">
              {added ? <><Check size={15} /> Added to bag</> : <>Add to bag — {money(product.price * qty)}</>}
            </button>
          </div>
          <button onClick={buyNow} className="mt-3 h-12 w-full rounded-full bg-lime text-[13px] font-semibold">
            Buy now with Apple Pay
          </button>

          <p className="mt-4 flex items-center gap-2 text-[11.5px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-green-600" /> Only 6 left in {color} — order for delivery {delivery}
          </p>

          <div className="mt-5 space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-cream"><Truck size={16} /></span>
              <div>
                <p className="text-[12.5px] font-semibold">Free delivery by {delivery}</p>
                <p className="text-[11px] text-muted">On orders over $75 · Express available</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-cream"><RotateCcw size={16} /></span>
              <div>
                <p className="text-[12.5px] font-semibold">Free 30-day returns</p>
                <p className="text-[11px] text-muted">Easy drop-off or home pickup</p>
              </div>
            </div>
          </div>

          <Accordion />
        </div>
      </div>

      {/* ---------- Designed for real life ---------- */}
      <section className="pt-20">
        <p className="eyebrow">Designed for real life</p>
        <h2 className="h-section">
          Made to be carried <em>everywhere</em>
        </h2>
        <div className="mt-8 grid gap-3 md:grid-cols-3 md:grid-rows-[260px_270px] lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <Photo src={siteImages.pdpLifestyle} tone="warm" alt="Carried everywhere lifestyle" className="min-h-[320px] rounded-3xl md:row-span-2" imgClassName="object-cover object-top" />
          <Photo src={siteImages.pdpDetail} tone="leather" alt="Full-grain leather detail" className="min-h-[200px] rounded-3xl md:col-span-2 lg:col-span-3" />
          <div className="flex min-h-[200px] flex-col justify-end rounded-3xl bg-lime p-5">
            <p className="font-serif text-5xl leading-none">1.2kg</p>
            <p className="mt-2 text-[12px] font-medium">Featherlight full-grain leather</p>
          </div>
          <div className="flex min-h-[200px] flex-col justify-end rounded-3xl bg-ink p-5 text-white">
            <p className="font-serif text-5xl leading-none">16"</p>
            <p className="mt-2 text-[12px] font-medium">Fits your laptop & more</p>
          </div>
          <div className="flex min-h-[200px] flex-col justify-end rounded-3xl bg-white p-5">
            <p className="font-serif text-6xl leading-none">∞</p>
            <p className="mt-2 text-[12px] font-medium text-muted">Lifetime repair warranty</p>
          </div>
        </div>
      </section>

      {/* ---------- রিভিউ ---------- */}
      <section id="reviews" className="pt-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="h-section">
            What customers <em>say</em>
          </h2>
          <button
            type="button"
            onClick={() => setReviewOpen((prev) => !prev)}
            className="rounded-full bg-white px-4 py-2 text-[12px] font-medium hover:bg-ink hover:text-white"
          >
            {reviewOpen ? "Cancel" : "Write a review"}
          </button>
        </div>

        {reviewOpen && (
          <form onSubmit={submitReview} className="mb-6 rounded-2xl bg-white p-6">
            <p className="text-[13px] font-semibold">Share your thoughts on {product.name}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Review headline"
                className="field"
              />
              <input
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="How does it fit and feel?"
                className="field"
              />
            </div>
            <button type="submit" className="mt-4 rounded-full bg-ink px-5 py-2.5 text-[12px] font-semibold text-white">
              Submit review
            </button>
          </form>
        )}

        <div className="grid gap-4 lg:grid-cols-[280px_1fr_1fr]">
          <div className="rounded-2xl bg-white p-6">
            <p className="font-serif text-7xl leading-none">{product.rating}</p>
            <Stars size={14} className="mt-3" />
            <p className="mt-2 text-[11px] text-muted">Based on {product.reviews} verified reviews</p>
            <div className="mt-5 space-y-2">
              {ratingBars.map((r) => (
                <div key={r.star} className="flex items-center gap-2 text-[11px]">
                  <span className="flex w-6 items-center gap-0.5">{r.star}<Star size={9} className="fill-ink text-ink" /></span>
                  <div className="h-1.5 flex-1 rounded-full bg-cream">
                    <div className="h-full rounded-full bg-ink" style={{ width: `${r.pct}%` }} />
                  </div>
                  <span className="w-8 text-right text-muted">{r.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {reviewList.map((r) => (
            <article key={r.id} className="flex flex-col rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between">
                <Stars size={12} />
                <span className="text-[11px] text-muted">{r.time}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl">"{r.title}"</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{r.text}</p>
              {r.photos && (
                <div className="mt-4 flex gap-2">
                  <img src={siteImages.pdpDetail} alt="Customer review detail" className="h-14 w-14 rounded-lg object-cover" />
                  <img src={siteImages.pdpLifestyle} alt="Customer review lifestyle" className="h-14 w-14 rounded-lg object-cover" />
                </div>
              )}
              <div className="mt-auto flex items-center gap-3 pt-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-[12px] font-semibold">{r.initial}</span>
                <div>
                  <p className="text-[12px] font-semibold">{r.name}</p>
                  <p className="text-[10.5px] text-muted">{r.meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- You may also like ---------- */}
      <section className="pt-20">
        <h2 className="h-section mb-8">
          You may <em>also like</em>
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {youMayLike.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-6 backdrop-blur-sm"
          onClick={() => setZoomed(false)}
        >
          <div className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-3xl bg-cream" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close zoom"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white"
            >
              <X size={16} />
            </button>
            <img src={gallery[thumb]} alt={product.name} className="max-h-[85vh] w-full object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
