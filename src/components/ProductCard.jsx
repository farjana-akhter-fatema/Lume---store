import { Link } from "react-router-dom";
import { Heart, Plus, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

// প্রতিটা ব্যাজের রঙ
function Badge({ text }) {
  const isSale = text.startsWith("-");
  return (
    <span
      className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
        isSale ? "bg-[#f9c5c5] text-[#b42318]" : "bg-lime text-ink"
      }`}
    >
      {text}
    </span>
  );
}

// সব জায়গায় ব্যবহার হওয়া প্রোডাক্ট কার্ড (Home, Collection, Product, Cart)
export default function ProductCard({ product }) {
  const { addItem, isWishlisted, toggleWishlist } = useCart();
  const liked = isWishlisted(product.id);

  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const badge = discount ? `-${discount}%` : product.badge;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl" style={{ background: product.bg }}>
        {badge && <Badge text={badge} />}

        <Link to={`/product/${product.id}`} className="absolute inset-0 block">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Save"
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 transition hover:bg-white"
        >
          <Heart size={15} className={liked ? "fill-sale text-sale" : ""} />
        </button>

        {/* মাউস নিলে "Quick add" বাটন আসবে */}
        <button
          onClick={() => addItem(product.id)}
          className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 translate-y-2 items-center gap-1 rounded-full bg-ink px-3.5 py-2 text-[11px] font-medium text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Plus size={12} /> Quick add
        </button>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <Link to={`/product/${product.id}`} className="text-[14px] font-medium leading-tight hover:underline">
          {product.name}
        </Link>
        <span className="text-[14px] font-semibold">${product.price}</span>
      </div>

      <div className="mt-1 flex items-center justify-between text-[12px] text-muted">
        <span>{product.meta}</span>
        <span className="flex items-center gap-1">
          <Star size={10} className="fill-ink text-ink" />
          {product.rating} ({product.reviews})
        </span>
      </div>

      <div className="mt-2.5 flex gap-1.5">
        {product.colors.map((c) => (
          <span key={c} className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ background: c }} />
        ))}
      </div>
    </article>
  );
}
