import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ReactLogo from "./ReactLogo";
import { InstagramIcon, PinterestIcon, TiktokIcon, YoutubeIcon } from "./Socials";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "New arrivals", to: "/collection?filter=new" },
      { label: "Apparel", to: "/collection?category=Apparel" },
      { label: "Accessories", to: "/collection?category=Accessories" },
      { label: "Home & Living", to: "/collection?category=Home+%26+Living" },
      { label: "Gift cards", to: "/help#gift-cards" },
      { label: "Sale", to: "/collection?filter=sale" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Order tracking", to: "/track-order" },
      { label: "Shipping & delivery", to: "/help#shipping" },
      { label: "Returns & exchanges", to: "/help#returns" },
      { label: "Size guide", to: "/help#size-guide" },
      { label: "FAQ", to: "/help#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About lumé", to: "/journal#about" },
      { label: "Sustainability", to: "/journal#sustainability" },
      { label: "Journal", to: "/journal" },
      { label: "Careers", to: "/help#careers" },
      { label: "Contact", to: "/help#contact" },
    ],
  },
];

const socials = [
  { Icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
  { Icon: TiktokIcon, label: "TikTok", href: "https://tiktok.com" },
  { Icon: PinterestIcon, label: "Pinterest", href: "https://pinterest.com" },
  { Icon: YoutubeIcon, label: "YouTube", href: "https://youtube.com" },
];

const payments = ["VISA", "Mastercard", "Amex", "Apple Pay", "G Pay", "PayPal"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.includes("@")) {
      setDone(true);
      setEmail("");
    }
  };

  return (
    <footer className="mt-24 overflow-hidden rounded-t-[32px] bg-ink text-white">
      <div className="container-x pt-14">
        {/* নিউজলেটার */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
              Join the lumé club,
              <br />
              <em>get 15% off.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm text-white/55">
              Early access to drops, members-only sales and styling notes. No spam, ever.
            </p>
          </div>

          <div className="w-full max-w-xl">
            <form onSubmit={submit} className="flex items-center rounded-full bg-white/[0.07] p-1.5 pl-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={done ? "Thanks — you're on the list!" : "Enter your email address"}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink"
              >
                {done ? "Joined" : "Subscribe"}
                <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-lime">
                  <ArrowUpRight size={12} />
                </span>
              </button>
            </form>
            <p className="mt-3 pl-6 text-[11px] text-white/40">
              By subscribing you agree to our{" "}
              <Link to="/help#privacy" className="underline hover:text-white/70">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="my-12 h-px bg-white/10" />

        {/* লিংক কলাম */}
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 font-serif text-3xl leading-none">
              <ReactLogo size={20} />
              <span>lumé.</span>
            </Link>
            <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-white/55">
              Considered essentials for modern living. Designed in Copenhagen, made responsibly.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.07] text-white/80 transition hover:bg-lime hover:text-ink"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">{c.title}</p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="transition hover:text-lime">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">Get in touch</p>
            <a href="mailto:hello@lume.store" className="block text-sm font-semibold hover:text-lime">
              hello@lume.store
            </a>
            <a href="tel:+15550142026" className="mt-2 block text-sm text-white/80 hover:text-lime">
              +1 (555) 014-2026
            </a>
            <p className="mt-2 text-sm text-white/45">Mon–Sun · 8am–10pm</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-white/75">
              <ReactLogo size={14} />
              <span>Powered by React</span>
            </div>
          </div>
        </div>

        <div className="my-10 h-px bg-white/10" />

        <div className="flex flex-col gap-4 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 lumé Studio. All rights reserved.{" "}
            <Link to="/help#privacy" className="mx-1 hover:text-white">
              Privacy
            </Link>
            ·
            <Link to="/help#terms" className="mx-1 hover:text-white">
              Terms
            </Link>
            ·
            <Link to="/help#cookies" className="mx-1 hover:text-white">
              Cookies
            </Link>
          </p>
          <div className="flex flex-wrap gap-2">
            {payments.map((p) => (
              <span key={p} className="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-white/70">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* নিচের বিশাল lumé. লেখা — অর্ধেক কাটা */}
      <div className="container-x mt-6 h-[20vw] overflow-hidden">
        <p className="select-none font-serif text-[28vw] leading-[0.82] tracking-tight text-lime">lumé.</p>
      </div>
    </footer>
  );
}
