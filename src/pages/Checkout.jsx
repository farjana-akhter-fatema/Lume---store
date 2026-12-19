import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Zap, Check, CreditCard, Info, Leaf, Lock, Tag, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { money } from "../utils/format";

// নম্বর লেখা সুন্দর বক্স (১, ২, ৩, ৪)
function Section({ id, n, title, action, onAction, children }) {
  return (
    <section id={id} className="rounded-2xl bg-white p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-3 text-[15px] font-semibold">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[11px] text-white">{n}</span>
          {title}
        </h2>
        {action && (
          <button type="button" onClick={onAction} className="text-[12px] text-muted underline hover:text-ink">
            {action}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

export default function Checkout() {
  const { lines, subtotal, shipping, tax, discount, total, promoApplied, removePromo, clearCart } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [ship, setShip] = useState("express");
  const [method, setMethod] = useState(searchParams.get("method") || "Card");
  const [sameBilling, setSameBilling] = useState(true);
  const [placed, setPlaced] = useState(false);
  const [editContact, setEditContact] = useState(false);
  const [email, setEmail] = useState("sofia.morgan@email.com");
  const [phone, setPhone] = useState("+1 (555) 201-4482");

  const delivery = new Date(Date.now() + 4 * 86400000).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  const pay = (e) => {
    e.preventDefault();
    setPlaced(true);
  };
  const finish = () => {
    clearCart();
    navigate("/");
  };

  return (
    <div className="container-x pt-10">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* ---------- বাম: ফর্ম ---------- */}
        <form onSubmit={pay} className="space-y-4">
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
            Almost there — <em>let's get it to you.</em>
          </h1>

          {/* এক্সপ্রেস পেমেন্ট */}
          <div className="grid grid-cols-3 gap-3 pt-3">
            <button
              type="button"
              onClick={() => {
                setMethod("Card");
                document.getElementById("payment")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 rounded-full bg-ink text-[13px] font-semibold text-white"
            >
              Apple Pay
            </button>
            <button
              type="button"
              onClick={() => {
                setMethod("Card");
                document.getElementById("payment")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 rounded-full border border-line bg-white text-[13px] font-semibold"
            >
              G Pay
            </button>
            <button
              type="button"
              onClick={() => {
                setMethod("PayPal");
                document.getElementById("payment")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="h-12 rounded-full bg-lime text-[13px] font-semibold"
            >
              PayPal
            </button>
          </div>
          <p className="text-center text-[11px] text-muted">or pay with card</p>

          {/* ১. Contact */}
          <Section
            n="1"
            title="Contact"
            action={editContact ? "Done" : "Edit"}
            onAction={() => setEditContact((prev) => !prev)}
          >
            {editContact ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Email">
                  <input className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <Field label="Phone">
                  <input className="field" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </Field>
              </div>
            ) : (
              <p className="text-[13px] text-muted">
                {email} · {phone}
              </p>
            )}
          </Section>

          {/* ২. Delivery address */}
          <Section n="2" title="Delivery address" action="Edit">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Country / region" className="sm:col-span-2">
                <select className="field" defaultValue="United States">
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>Bangladesh</option>
                </select>
              </Field>
              <Field label="First name"><input className="field" defaultValue="Sofia" /></Field>
              <Field label="Last name"><input className="field" defaultValue="Morgan" /></Field>
              <Field label="Address" className="sm:col-span-2"><input className="field" defaultValue="248 Mercer Street" /></Field>
              <Field label="Apartment, suite (optional)" className="sm:col-span-2"><input className="field" defaultValue="Apt 4B" /></Field>
              <div className="grid gap-4 sm:col-span-2 sm:grid-cols-3">
                <Field label="City"><input className="field" defaultValue="New York" /></Field>
                <Field label="State">
                  <select className="field" defaultValue="NY">
                    <option>NY</option><option>CA</option><option>TX</option><option>WA</option>
                  </select>
                </Field>
                <Field label="ZIP code"><input className="field" defaultValue="10012" /></Field>
              </div>
            </div>
          </Section>

          {/* ৩. Shipping method */}
          <Section n="3" title="Shipping method">
            <div className="space-y-3">
              {[
                { id: "express", icon: Zap, title: "Express delivery", sub: `Arrives ${delivery} · tracked` },
                { id: "standard", icon: Truck, title: "Standard delivery", sub: "3–5 business days · carbon neutral" },
              ].map((o) => (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 ${ship === o.id ? "border-ink" : "border-line"}`}
                >
                  <span className={`grid h-5 w-5 place-items-center rounded-full border ${ship === o.id ? "border-ink bg-ink" : "border-ink/30"}`}>
                    {ship === o.id && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                  <input type="radio" name="ship" className="hidden" checked={ship === o.id} onChange={() => setShip(o.id)} />
                  <o.icon size={16} className="text-muted" />
                  <span className="flex-1">
                    <span className="block text-[13px] font-semibold">{o.title}</span>
                    <span className="block text-[11px] text-muted">{o.sub}</span>
                  </span>
                  <span className="text-[13px] font-semibold">Free</span>
                </label>
              ))}
            </div>
          </Section>

          {/* ৪. Payment */}
          <Section id="payment" n="4" title="Payment">
            <div className="mb-5 grid grid-cols-3 gap-2">
              {["Card", "Klarna · Pay in 4", "PayPal"].map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`flex h-11 items-center justify-center gap-2 rounded-xl border text-[12px] font-medium ${
                    method === m ? "border-ink bg-ink text-white" : "border-line"
                  }`}
                >
                  {m === "Card" && <CreditCard size={14} />} {m}
                </button>
              ))}
            </div>

            {method === "Card" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Card number" className="sm:col-span-2">
                  <div className="relative">
                    <input className="field pr-10" defaultValue="4242 4242 4242 4242" inputMode="numeric" />
                    <CreditCard size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
                  </div>
                </Field>
                <Field label="Expiry date"><input className="field" defaultValue="08 / 29" /></Field>
                <Field label="Security code (CVC)">
                  <div className="relative">
                    <input className="field pr-10" defaultValue="•••" />
                    <Info size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
                  </div>
                </Field>
                <Field label="Name on card" className="sm:col-span-2"><input className="field" defaultValue="Sofia Morgan" /></Field>
              </div>
            ) : (
              <p className="rounded-xl bg-cream p-4 text-[13px] text-muted">
                You'll be redirected to {method.split(" ")[0]} to finish your payment securely.
              </p>
            )}

            <label className="mt-5 flex cursor-pointer items-center gap-3 text-[13px]">
              <span className={`grid h-4 w-4 place-items-center rounded border ${sameBilling ? "border-ink bg-ink text-white" : "border-ink/30"}`}>
                {sameBilling && <Check size={11} />}
              </span>
              <input type="checkbox" className="hidden" checked={sameBilling} onChange={() => setSameBilling(!sameBilling)} />
              Billing address same as delivery
            </label>
          </Section>

          <button type="submit" className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-semibold text-white">
            <Lock size={15} /> Pay {money(total)}
          </button>
          <p className="px-6 text-center text-[11px] leading-relaxed text-muted">
            By placing your order you agree to our Terms of Service and Privacy Policy. Payments are encrypted and processed securely.
          </p>
        </form>

        {/* ---------- ডান: অর্ডার সামারি ---------- */}
        <aside className="self-start rounded-2xl bg-white p-6 lg:sticky lg:top-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-3xl">Your order</h2>
            <Link to="/cart" className="text-[12px] text-muted underline">Edit bag</Link>
          </div>

          <ul className="mt-5 space-y-4">
            {lines.map(({ product, qty, color, size }) => (
              <li key={product.id} className="flex items-center gap-3">
                <span className="relative h-14 w-14 shrink-0 rounded-xl" style={{ background: product.bg }}>
                  <img src={product.image} alt={product.name} className="h-full w-full rounded-xl object-cover" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-white">{qty}</span>
                </span>
                <span className="flex-1">
                  <span className="block text-[13px] font-semibold leading-tight">{product.name}</span>
                  <span className="block text-[11px] text-muted">{[color, size].filter(Boolean).join(" · ")}</span>
                </span>
                <span className="text-[13px] font-semibold">{money(product.price * qty)}</span>
              </li>
            ))}
          </ul>

          {promoApplied && (
            <div className="mt-5 flex items-center justify-between rounded-xl bg-cream px-4 py-3 text-[12px]">
              <span className="flex items-center gap-2 font-medium"><Tag size={13} /> LUMÉ15 applied — 15% off</span>
              <button onClick={removePromo} className="text-muted underline">Remove</button>
            </div>
          )}

          <dl className="mt-5 space-y-3 border-t border-line pt-5 text-[13px]">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Express shipping</dt><dd className="text-green-700">{shipping === 0 ? "Free" : money(shipping)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Estimated tax</dt><dd>{money(tax)}</dd></div>
            {promoApplied && <div className="flex justify-between"><dt className="text-muted">Discount</dt><dd className="text-green-700">-{money(discount)}</dd></div>}
          </dl>

          <div className="mt-5 flex items-end justify-between border-t border-line pt-5">
            <div>
              <p className="text-[14px] font-semibold">Total</p>
              <p className="text-[10.5px] text-muted">USD · incl. taxes</p>
            </div>
            <p className="font-serif text-[40px] leading-none">{money(total)}</p>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-lime p-4">
            <Leaf size={16} />
            <div>
              <p className="text-[12.5px] font-semibold">lumé promise</p>
              <p className="text-[11px]">Free returns within 30 days & 2-year warranty</p>
            </div>
          </div>
        </aside>
      </div>

      {/* অর্ডার সফল হলে এই পপআপ */}
      {placed && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-6">
          <div className="w-full max-w-md rounded-3xl bg-cream p-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime"><Check size={26} /></span>
            <h2 className="mt-6 font-serif text-4xl">Thank you, <em>Sofia.</em></h2>
            <p className="mt-3 text-[13px] text-muted">
              Your order #LM-{String(Math.round(total * 100)).slice(-5)} is confirmed. We'll email you the tracking details.
            </p>
            <button onClick={finish} className="mt-8 h-12 w-full rounded-full bg-ink text-[13px] font-semibold text-white">
              Continue shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
