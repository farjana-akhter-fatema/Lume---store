import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageCircle, Minus, Plus } from "lucide-react";

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Standard carbon-neutral delivery takes 3–5 business days. Express orders arrive in 2–4 business days and are free over $75.",
  },
  {
    q: "What is your return & exchange policy?",
    a: "We offer free 30-day returns and exchanges on unworn items with original tags. Use our portal or drop off at any partner location.",
  },
  {
    q: "How do I choose the right size?",
    a: "Our apparel follows relaxed Scandinavian sizing. For a closer fit, size down; for an effortless drape, take your usual size.",
  },
  {
    q: "Do you offer digital gift cards?",
    a: "Yes — digital gift cards start at $25, never expire, and are delivered instantly by email.",
  },
];

export default function Help() {
  const [open, setOpen] = useState(0);

  return (
    <div className="container-x pt-6">
      <p className="text-[11px] text-muted">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>{" "}
        / <span className="text-ink">Help & Support</span>
      </p>

      <div className="mt-6">
        <p className="eyebrow">Customer care</p>
        <h1 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">
          How can we <em>help?</em>
        </h1>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <section id="shipping" className="rounded-3xl bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">Shipping</p>
          <h2 className="mt-2 font-serif text-3xl">Shipping & delivery</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Complimentary carbon-neutral shipping on all orders over $75. Orders placed before 2pm ship the same business day.
          </p>
          <Link to="/track-order" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold hover:underline">
            Track an order <ArrowUpRight size={13} />
          </Link>
        </section>

        <section id="returns" className="rounded-3xl bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">Returns</p>
          <h2 className="mt-2 font-serif text-3xl">30-day easy returns</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Changed your mind? Send it back within 30 days for a full refund or instant size exchange — no questions asked.
          </p>
        </section>

        <section id="gift-cards" className="rounded-3xl bg-ink p-6 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-lime">The perfect gift</p>
          <h2 className="mt-2 font-serif text-3xl">lumé Gift Cards</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-white/70">
            Available from $25 to $500 with instant email delivery and no expiration date.
          </p>
          <Link
            to="/collection"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12px] font-semibold text-ink"
          >
            Browse gifts <ArrowUpRight size={13} />
          </Link>
        </section>
      </div>

      {/* Size guide & FAQ */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section id="size-guide" className="rounded-3xl bg-white p-6">
          <h2 className="font-serif text-3xl">Size guide</h2>
          <p className="mt-2 text-[13px] text-muted">All measurements are in centimeters.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2 font-medium">Size</th>
                  <th className="py-2 font-medium">Chest</th>
                  <th className="py-2 font-medium">Waist</th>
                  <th className="py-2 font-medium">Hip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[
                  ["XS", "82–86", "64–68", "90–94"],
                  ["S", "86–90", "68–72", "94–98"],
                  ["M", "90–96", "72–78", "98–104"],
                  ["L", "96–102", "78–84", "104–110"],
                  ["XL", "102–110", "84–92", "110–118"],
                ].map(([s, c, w, h]) => (
                  <tr key={s}>
                    <td className="py-2.5 font-semibold">{s}</td>
                    <td className="py-2.5 text-muted">{c}</td>
                    <td className="py-2.5 text-muted">{w}</td>
                    <td className="py-2.5 text-muted">{h}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="faq" className="rounded-3xl bg-white p-6">
          <h2 className="font-serif text-3xl">Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-line">
            {faqs.map((f, i) => (
              <div key={f.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between text-left text-[13.5px] font-semibold"
                >
                  {f.q}
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </button>
                {open === i && <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Policies & Contact */}
      <section id="contact" className="mt-8 grid gap-4 rounded-3xl bg-white p-6 md:grid-cols-3">
        <div id="privacy">
          <h3 className="text-[14px] font-semibold">Privacy & Cookies</h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
            We only collect the details needed to fulfill your order and never sell personal data.
          </p>
        </div>
        <div id="terms">
          <h3 className="text-[14px] font-semibold">Terms & Careers</h3>
          <p id="careers" className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
            Interested in joining our Copenhagen studio? Send your portfolio to hello@lume.store.
          </p>
        </div>
        <div>
          <h3 className="text-[14px] font-semibold">Reach our stylists</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            <a
              href="mailto:hello@lume.store"
              className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-2 text-[12px] font-medium hover:bg-lime"
            >
              <Mail size={13} /> hello@lume.store
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-2 text-[12px] font-medium">
              <MessageCircle size={13} /> Mon–Sun · 8am–10pm
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
