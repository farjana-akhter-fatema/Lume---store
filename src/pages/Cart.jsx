import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, CircleCheck, Gift, Heart, Lock, Minus, Plus, Tag, Trash2 } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { getProduct } from "../data/products";
import { money } from "../utils/format";

// কার্টের প্রতিটা প্রোডাক্টের কার্ড
function CartItem({ line }) {
  const { setQty, removeItem, isWishlisted, toggleWishlist } = useCart();
  const { product, qty, color, size } = line;
  const saved = isWishlisted(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const sub = [color && `Color: ${color}`, size && `Size: ${size}`].filter(Boolean).join(" · ");

  return (
    <div className="flex gap-5 rounded-2xl bg-white p-4 sm:p-5">
      <Link to={`/product/${product.id}`} className="h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-32" style={{ background: product.bg }}>
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-semibold">{product.name}</p>
            <p className="mt-1 text-[12px] text-muted">{sub}</p>
            {discount > 0 && (
              <span className="mt-2 inline-block rounded-full bg-[#f9c5c5] px-2 py-0.5 text-[10px] font-semibold text-[#b42318]">
                Sale -{discount}%
              </span>
            )}
          </div>
          <p className="text-[16px] font-semibold">{money(product.price * qty)}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-center rounded-full border border-line">
            <button onClick={() => setQty(product.id, qty - 1)} className="grid h-8 w-8 place-items-center" aria-label="Less"><Minus size={12} /></button>
            <span className="w-5 text-center text-[13px] font-medium">{qty}</span>
            <button onClick={() => setQty(product.id, qty + 1)} className="grid h-8 w-8 place-items-center" aria-label="More"><Plus size={12} /></button>
          </div>
          <div className="flex gap-4 text-[11.5px] text-muted">
            <button
              type="button"
              onClick={() => {
                if (!saved) toggleWishlist(product.id);
                removeItem(product.id);
              }}
              className="flex items-center gap-1.5 hover:text-ink"
            >
              <Heart size={13} className={saved ? "fill-sale text-sale" : ""} /> Save for later
            </button>
            <button type="button" onClick={() => removeItem(product.id)} className="flex items-center gap-1.5 hover:text-sale"><Trash2 size={13} /> Remove</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Summary() {
  const { lines, count, subtotal, shipping, tax, discount, total, gift, promoApplied, applyPromo, removePromo } = useCart();
  const navigate = useNavigate();
  const [code, setCode] = useState("LUMÉ15");
  const [error, setError] = useState(false);

  const apply = () => setError(!applyPromo(code));

  return (
    <aside className="self-start rounded-2xl bg-white p-6 lg:sticky lg:top-24">
      <h2 className="text-[16px] font-semibold">Order summary</h2>

      <dl className="mt-5 space-y-3 text-[13px]">
        <div className="flex justify-between"><dt className="text-muted">Subtotal ({count} items)</dt><dd className="font-medium">{money(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd className="font-medium text-green-700">{shipping === 0 ? "Free" : money(shipping)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted">Estimated tax</dt><dd className="font-medium">{money(tax)}</dd></div>
        {gift > 0 && <div className="flex justify-between"><dt className="text-muted">Gift wrapping</dt><dd className="font-medium">{money(gift)}</dd></div>}
        {promoApplied && (
          <div className="flex justify-between"><dt className="text-muted">Discount (LUMÉ15)</dt><dd className="font-medium text-green-700">-{money(discount)}</dd></div>
        )}
      </dl>

      {/* প্রোমো কোড */}
      <div className="mt-5 flex gap-2">
        <label className="flex flex-1 items-center gap-2 rounded-xl bg-cream px-3 py-2.5">
          <Tag size={13} className="text-muted" />
          <input
            value={code}
            onChange={(e) => { setCode(e.target.value); setError(false); }}
            placeholder="Promo code"
            className="w-full bg-transparent text-[12px] font-medium outline-none"
          />
        </label>
        <button
          onClick={promoApplied ? removePromo : apply}
          className="rounded-xl border border-ink/30 px-4 text-[12px] font-semibold"
        >
          {promoApplied ? "Applied" : "Apply"}
        </button>
      </div>
      {error && <p className="mt-2 text-[11px] text-sale">That code isn't valid. Try LUMÉ15.</p>}

      <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
        <div>
          <p className="text-[13px] font-semibold">Total</p>
          <p className="text-[10.5px] text-muted">Including VAT</p>
        </div>
        <p className="font-serif text-[40px] leading-none">{money(total)}</p>
      </div>

      <Link
        to="/checkout"
        className={`mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-semibold text-white ${lines.length === 0 ? "pointer-events-none opacity-40" : ""}`}
      >
        <Lock size={14} /> Secure checkout
      </Link>

      <div className="mt-3 grid grid-cols-3 gap-2 text-[12px] font-semibold">
        <button
          type="button"
          disabled={lines.length === 0}
          onClick={() => navigate("/checkout?method=Card")}
          className="h-10 rounded-full bg-ink text-white disabled:opacity-40"
        >
          Apple Pay
        </button>
        <button
          type="button"
          disabled={lines.length === 0}
          onClick={() => navigate("/checkout?method=Card")}
          className="h-10 rounded-full border border-line disabled:opacity-40"
        >
          G Pay
        </button>
        <button
          type="button"
          disabled={lines.length === 0}
          onClick={() => navigate("/checkout?method=PayPal")}
          className="h-10 rounded-full border border-line disabled:opacity-40"
        >
          PayPal
        </button>
      </div>

      <p className="mt-4 text-center text-[11px] text-muted">or 4 interest-free payments of {money(total / 4)}</p>

      <div className="mt-4 flex justify-center gap-4 text-[10.5px] text-muted">
        {["SSL secure", "30-day returns", "2-year warranty"].map((t) => (
          <span key={t} className="flex items-center gap-1"><Check size={11} className="text-green-700" /> {t}</span>
        ))}
      </div>
    </aside>
  );
}

export default function Cart() {
  const { lines, count, subtotal, giftWrap, setGiftWrap } = useCart();
  const completeLook = ["isla-linen-shirt", "riva-cat-eye-shades", "solo-classic-36", "terra-speckled-vase"].map(getProduct);
  const unlocked = subtotal >= 75;

  return (
    <div className="container-x pt-6">
      <Link to="/collection" className="inline-flex items-center gap-2 text-[12px] text-muted hover:text-ink">
        <ArrowLeft size={13} /> Continue shopping
      </Link>

      <h1 className="mt-5 font-serif text-5xl tracking-tight md:text-6xl">Your bag ({count})</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="space-y-3">
          {/* ফ্রি শিপিং ব্যানার */}
          <div className="rounded-2xl bg-white p-4">
            <p className="flex items-center gap-2.5 text-[13px] font-medium">
              <CircleCheck size={17} className="text-green-700" />
              {unlocked ? "You've unlocked free express shipping!" : `Add ${money(75 - subtotal)} more for free shipping`}
            </p>
            <div className="mt-3 h-1.5 rounded-full bg-cream">
              <div className="h-full rounded-full bg-lime transition-all" style={{ width: `${Math.min(100, (subtotal / 75) * 100)}%` }} />
            </div>
          </div>

          {lines.length === 0 ? (
            <div className="rounded-2xl bg-white p-14 text-center">
              <p className="font-serif text-3xl">Your bag is empty</p>
              <Link to="/collection" className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-[13px] text-white">Start shopping</Link>
            </div>
          ) : (
            lines.map((l) => <CartItem key={l.id} line={l} />)
          )}

          {/* গিফট র‍্যাপ */}
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5">
            <div className="flex items-center gap-4">
              <Gift size={20} />
              <div>
                <p className="text-[13px] font-semibold">Add gift wrapping + handwritten note</p>
                <p className="text-[11px] text-muted">Recycled paper ribbon · $6.00</p>
              </div>
            </div>
            <button
              onClick={() => setGiftWrap(!giftWrap)}
              aria-label="Gift wrap"
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${giftWrap ? "bg-ink" : "bg-line"}`}
            >
              <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${giftWrap ? "left-6" : "left-1"}`} />
            </button>
          </div>
        </div>

        <Summary />
      </div>

      {/* Complete the look */}
      <section className="pt-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="h-section">
            Complete the <em>look</em>
          </h2>
          <Link to="/collection" className="flex items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 text-[12px] font-medium">
            View all
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white"><ArrowUpRight size={12} /></span>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {completeLook.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
