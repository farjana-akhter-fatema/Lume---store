import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Photo from "../components/Photo";
import { siteImages } from "../data/assets";

const stories = [
  {
    id: "linen-edit",
    tag: "Style guide",
    title: "The Linen Edit: 5 ways to wear it",
    readTime: "4 min read",
    body: "Breathable European flax woven for warm days and easy layering. Pair the Isla Linen Shirt with tailored trousers for the studio, or wear it open over swimwear on weekend escapes.",
    image: siteImages.story,
    tone: "stone",
  },
  {
    id: "sustainability",
    tag: "Sustainability",
    title: "Designed in Copenhagen, made responsibly",
    readTime: "5 min read",
    body: "Every lumé piece is produced in small batches with certified organic linen, vegetable-tanned Italian leather, and carbon-neutral shipping on every order.",
    image: siteImages.pdpDetail,
    tone: "leather",
  },
  {
    id: "about",
    tag: "About lumé",
    title: "Quiet luxury for everyday routines",
    readTime: "3 min read",
    body: "We started lumé Studio with a simple idea: fewer, better essentials that age gracefully and feel effortless from morning coffee to evening plans.",
    image: siteImages.pdpLifestyle,
    tone: "warm",
  },
];

export default function Journal() {
  return (
    <div className="container-x pt-6">
      <p className="text-[11px] text-muted">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>{" "}
        / <span className="text-ink">Journal</span>
      </p>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Editorial</p>
          <h1 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">
            The lumé <em>Journal</em>
          </h1>
          <p className="mt-3 max-w-lg text-[14px] text-muted">
            Notes on natural materials, slow design, and how our community styles everyday essentials.
          </p>
        </div>

        <Link
          to="/collection?filter=new"
          className="inline-flex items-center gap-2 rounded-full bg-ink py-2 pl-5 pr-2 text-[13px] font-medium text-white"
        >
          Shop new arrivals
          <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink">
            <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {stories.map((s) => (
          <article
            key={s.id}
            id={s.id}
            className="flex flex-col overflow-hidden rounded-3xl bg-white"
          >
            <Photo src={s.image} tone={s.tone} alt={s.title} className="aspect-[4/3]" />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between text-[11px] text-muted">
                <span className="font-semibold uppercase tracking-widest">{s.tag}</span>
                <span>{s.readTime}</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-tight">{s.title}</h2>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">{s.body}</p>
              <Link
                to="/collection"
                className="mt-auto inline-flex items-center gap-2 pt-5 text-[12px] font-semibold hover:underline"
              >
                Shop the featured edit <ArrowUpRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
