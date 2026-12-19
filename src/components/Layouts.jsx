import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";

// পেজ বদলালে একদম উপরে বা নির্দিষ্ট সেকশনে স্ক্রল করে দেয়
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);
  return null;
}

// Home, Collection, Product, Cart — সবার জন্য একই কাঠামো
export function MainLayout() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

// Checkout পেজের জন্য আলাদা, সরল কাঠামো
const steps = ["Bag", "Information", "Shipping", "Payment", "Review"];

export function CheckoutLayout() {
  const current = 3; // 0 থেকে গোনা: Payment = 3

  return (
    <>
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
          <Link to="/" className="font-serif text-[28px] leading-none tracking-tight">
            lumé.
          </Link>

          <ol className="hidden items-center gap-3 text-[12px] md:flex">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className="flex items-center gap-2">
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-semibold ${
                      i < current
                        ? "bg-ink text-white"
                        : i === current
                        ? "bg-lime text-ink"
                        : "bg-line text-muted"
                    }`}
                  >
                    {i < current ? <Check size={11} /> : i + 1}
                  </span>
                  <span className={i <= current ? "font-medium text-ink" : "text-muted"}>{s}</span>
                </span>
                {i < steps.length - 1 && <span className="h-px w-8 bg-ink/25" />}
              </li>
            ))}
          </ol>

          <span className="flex items-center gap-1.5 text-[12px] text-muted">
            <Lock size={13} /> Secure checkout
          </span>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 lumé Studio</p>
          <div className="flex gap-5">
            {[
              { label: "Refund policy", to: "/help#returns" },
              { label: "Shipping", to: "/help#shipping" },
              { label: "Privacy", to: "/help#privacy" },
              { label: "Terms", to: "/help#terms" },
              { label: "Contact", to: "/help#contact" },
            ].map((l) => (
              <Link key={l.label} to={l.to} className="hover:text-ink">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
