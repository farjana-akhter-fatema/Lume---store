import { createContext, useContext, useState } from "react";
import { getProduct } from "../data/products";

// Cart-এর তথ্য সব পেজে পাঠানোর জন্য Context ব্যবহার করা হয়েছে
const CartContext = createContext(null);

// ডিজাইনে যে ৩টা প্রোডাক্ট আছে, শুরুতে সেগুলোই কার্টে থাকবে
const initialItems = [
  { id: "mara-leather-tote", qty: 1, color: "Caramel", size: "Standard" },
  { id: "cloud-runner-sneaker", qty: 1, color: "Chalk", size: "EU 38" },
  { id: "halo-anc-headphones", qty: 1, color: "Oat", size: null },
];

const TAX_RATE = 0.08; // ৮% ট্যাক্স
const PROMO_CODE = "LUME15"; // ১৫% ডিসকাউন্ট

// "LUMÉ15" বা "lume15" দুটোই চলবে
const clean = (s) =>
  s
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export function CartProvider({ children }) {
  const [items, setItems] = useState(initialItems);
  const [wishlist, setWishlist] = useState(["isla-linen-shirt"]);
  const [promoApplied, setPromoApplied] = useState(true);
  const [giftWrap, setGiftWrap] = useState(false);

  const toggleWishlist = (id) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const isWishlisted = (id) => wishlist.includes(id);

  const addItem = (id, extra = {}, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id, qty, color: extra.color || null, size: extra.size || null }];
    });
  };

  const setQty = (id, qty) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setItems([]);

  const applyPromo = (code) => {
    const ok = clean(code) === PROMO_CODE;
    setPromoApplied(ok);
    return ok;
  };

  // প্রতিটা লাইনের সাথে প্রোডাক্টের পুরো তথ্য জুড়ে দিই
  const lines = items.map((i) => ({ ...i, product: getProduct(i.id) }));

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const discount = promoApplied ? +(subtotal * 0.15).toFixed(2) : 0;
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6;
  const tax = +(subtotal * TAX_RATE).toFixed(2);
  const gift = giftWrap ? 6 : 0;
  const total = +(subtotal + shipping + tax - discount + gift).toFixed(2);

  const value = {
    items,
    lines,
    count,
    subtotal,
    discount,
    shipping,
    tax,
    gift,
    total,
    promoApplied,
    giftWrap,
    wishlist,
    toggleWishlist,
    isWishlisted,
    setGiftWrap,
    addItem,
    setQty,
    removeItem,
    clearCart,
    applyPromo,
    removePromo: () => setPromoApplied(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
