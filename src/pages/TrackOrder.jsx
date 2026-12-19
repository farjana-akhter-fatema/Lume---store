import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Package, Search, Truck } from "lucide-react";

const timeline = [
  { label: "Order confirmed", date: "Dec 16, 09:14", done: true },
  { label: "Packed at Copenhagen studio", date: "Dec 17, 14:30", done: true },
  { label: "In transit — Express carrier", date: "Dec 18, 08:45", done: true },
  { label: "Out for delivery", date: "Expected tomorrow", done: false },
];

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("LM-48291");
  const [email, setEmail] = useState("sofia.morgan@email.com");
  const [checked, setChecked] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (orderId.trim()) setChecked(true);
  };

  return (
    <div className="container-x pt-6">
      <p className="text-[11px] text-muted">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>{" "}
        / <span className="text-ink">Track order</span>
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-3xl bg-white p-8">
          <p className="eyebrow">Order status</p>
          <h1 className="font-serif text-4xl leading-none tracking-tight md:text-5xl">
            Track your <em>delivery</em>
          </h1>
          <p className="mt-3 text-[13px] text-muted">
            Enter your order number and email address to check live shipping updates.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label">Order number</label>
              <input
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. LM-48291"
                className="field"
              />
            </div>
            <div>
              <label className="label">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="field"
              />
            </div>
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-semibold text-white"
            >
              <Search size={14} /> Track order
            </button>
          </form>
        </div>

        <div className="rounded-3xl bg-white p-8">
          {checked ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-widest text-muted">
                    Order #{orderId || "LM-48291"}
                  </p>
                  <p className="mt-1 font-serif text-3xl">In transit</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 text-[12px] font-semibold">
                  <Truck size={14} /> Carbon-neutral express
                </span>
              </div>

              <ol className="mt-6 space-y-5">
                {timeline.map((step) => (
                  <li key={step.label} className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                        step.done ? "bg-ink text-white" : "border border-line bg-cream text-muted"
                      }`}
                    >
                      {step.done ? <Check size={12} /> : <Package size={12} />}
                    </span>
                    <div>
                      <p className={`text-[13.5px] font-medium ${step.done ? "text-ink" : "text-muted"}`}>
                        {step.label}
                      </p>
                      <p className="text-[11.5px] text-muted">{step.date}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="text-sm text-muted">Enter an order number to view status.</p>
          )}
        </div>
      </div>
    </div>
  );
}
