import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { categoryPills, getProduct } from "../data/products";
import { money } from "../utils/format";

const collectionLinks = categoryPills.filter((c) => c !== "All");

export default function Header() {
  const { count, wishlist, toggleWishlist, addItem } = useCart();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const dropdownRef = useRef(null);

  const activeFilter = searchParams.get("filter");
  const activeCategory = searchParams.get("category");

  // Determine which top-level nav item is currently active
  const isShopActive = pathname === "/collection" && !activeFilter && !activeCategory;
  const isNewInActive = pathname === "/collection" && activeFilter === "new";
  const isCollectionsActive = pathname === "/collection" && Boolean(activeCategory);
  const isJournalActive = pathname === "/journal";
  const isSaleActive = pathname === "/collection" && activeFilter === "sale";

  const pillClass = (active, extra = "") =>
    `rounded-full px-4 py-2 text-[13px] font-medium transition ${
      active ? "bg-ink text-white" : `text-ink/80 hover:bg-black/5 ${extra}`
    }`;

  // Sync search input with URL query param
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Close menus on route change
  useEffect(() => {
    setCollectionsOpen(false);
    setMobileOpen(false);
    setWishlistOpen(false);
    setAccountOpen(false);
  }, [pathname, searchParams]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCollectionsOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCollectionsOpen(false);
        setMobileOpen(false);
        setWishlistOpen(false);
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileOpen(false);
    navigate(trimmed ? `/collection?q=${encodeURIComponent(trimmed)}` : "/collection");
  };

  const wishlistProducts = wishlist.map(getProduct).filter(Boolean);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-transparent bg-cream/90 backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:gap-6">
          {/* Mobile menu toggle + React logo */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5 lg:hidden"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>

            <Link to="/" className="font-serif text-[28px] leading-none tracking-tight">
              lumé.
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            <Link to="/collection" className={pillClass(isShopActive)}>
              Shop
            </Link>

            <Link to="/collection?filter=new" className={pillClass(isNewInActive)}>
              New in
            </Link>

            {/* Collections Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setCollectionsOpen((prev) => !prev)}
                aria-expanded={collectionsOpen}
                className={`flex items-center gap-1 ${pillClass(isCollectionsActive)}`}
              >
                Collections
                <ChevronDown
                  size={13}
                  className={`transition-transform ${collectionsOpen ? "rotate-180" : ""}`}
                />
              </button>

              {collectionsOpen && (
                <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-lg">
                  <Link
                    to="/collection"
                    className="flex items-center justify-between rounded-xl px-3.5 py-2 text-[13px] font-medium hover:bg-cream"
                  >
                    All Collections
                    <ArrowUpRight size={13} className="text-muted" />
                  </Link>
                  <div className="my-1.5 h-px bg-line" />
                  {collectionLinks.map((cat) => (
                    <Link
                      key={cat}
                      to={`/collection?category=${encodeURIComponent(cat)}`}
                      className={`block rounded-xl px-3.5 py-2 text-[13px] transition ${
                        activeCategory === cat
                          ? "bg-ink font-medium text-white"
                          : "text-ink/80 hover:bg-cream"
                      }`}
                    >
                      {cat}
                    </Link>
                  ))}
                  <div className="my-1.5 h-px bg-line" />
                  <Link
                    to="/#categories"
                    className="flex items-center justify-between rounded-xl px-3.5 py-2 text-[12px] text-muted hover:bg-cream hover:text-ink"
                  >
                    Browse by category
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              )}
            </div>

            <Link to="/journal" className={pillClass(isJournalActive)}>
              Journal
            </Link>

            <Link
              to="/collection?filter=sale"
              className={pillClass(isSaleActive, "!text-sale")}
            >
              Sale
            </Link>
          </nav>

          {/* Search & Action Icons */}
          <div className="flex items-center gap-2">
            <form
              onSubmit={handleSearch}
              className="hidden items-center gap-2 rounded-full border border-line bg-white/60 px-4 py-2 md:flex"
            >
              <button type="submit" aria-label="Search" className="text-muted hover:text-ink">
                <Search size={14} />
              </button>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-36 bg-transparent text-[13px] outline-none placeholder:text-muted"
              />
            </form>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5"
              aria-label="Account"
            >
              <User size={17} />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-black/5"
              aria-label="Wishlist"
            >
              <Heart size={17} />
              {wishlistProducts.length > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-sale" />
              )}
            </button>

            <Link
              to="/cart"
              aria-label="Bag"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-white"
            >
              <ShoppingBag size={17} />
              <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-lime px-1 text-[10px] font-semibold text-ink">
                {count}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-t border-line bg-cream px-5 pb-6 pt-4 shadow-lg lg:hidden">
            <form
              onSubmit={handleSearch}
              className="mb-4 flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5"
            >
              <Search size={15} className="text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted"
              />
            </form>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              <Link to="/collection" className={pillClass(isShopActive)}>
                Shop
              </Link>
              <Link to="/collection?filter=new" className={pillClass(isNewInActive)}>
                New in
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileCollectionsOpen((prev) => !prev)}
                  aria-expanded={mobileCollectionsOpen}
                  className={`flex w-full items-center justify-between ${pillClass(
                    isCollectionsActive
                  )}`}
                >
                  <span>Collections</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${mobileCollectionsOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {mobileCollectionsOpen && (
                  <div className="mt-1 flex flex-col gap-1 pl-4">
                    <Link
                      to="/collection"
                      className="rounded-full px-4 py-2 text-[13px] text-ink/80 hover:bg-black/5"
                    >
                      All Collections
                    </Link>
                    {collectionLinks.map((cat) => (
                      <Link
                        key={cat}
                        to={`/collection?category=${encodeURIComponent(cat)}`}
                        className={`rounded-full px-4 py-2 text-[13px] ${
                          activeCategory === cat
                            ? "bg-ink font-medium text-white"
                            : "text-ink/80 hover:bg-black/5"
                        }`}
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/journal" className={pillClass(isJournalActive)}>
                Journal
              </Link>

              <Link
                to="/collection?filter=sale"
                className={pillClass(isSaleActive, "!text-sale")}
              >
                Sale
              </Link>
            </nav>

            <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-[12px] text-muted">
              <Link to="/track-order" className="hover:text-ink">
                Track order
              </Link>
              <span>·</span>
              <Link to="/help" className="hover:text-ink">
                Help
              </Link>
              <span>·</span>
              <Link to="/cart" className="font-medium text-ink">
                Bag ({count})
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-[2px]"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-cream p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <h2 className="font-serif text-3xl">Saved items ({wishlistProducts.length})</h2>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="grid h-9 w-9 place-items-center rounded-full bg-white hover:bg-black/5"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-3 overflow-y-auto">
              {wishlistProducts.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center">
                  <p className="font-serif text-2xl">No saved items yet</p>
                  <p className="mt-2 text-xs text-muted">
                    Tap the heart icon on any product to save it for later.
                  </p>
                  <Link
                    to="/collection"
                    onClick={() => setWishlistOpen(false)}
                    className="mt-5 inline-block rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-white"
                  >
                    Explore shop
                  </Link>
                </div>
              ) : (
                wishlistProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                    <Link
                      to={`/product/${p.id}`}
                      className="h-20 w-16 shrink-0 overflow-hidden rounded-xl"
                      style={{ background: p.bg }}
                    >
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${p.id}`}
                        className="block truncate text-[14px] font-semibold hover:underline"
                      >
                        {p.name}
                      </Link>
                      <p className="text-[12px] text-muted">{money(p.price)}</p>
                      <button
                        type="button"
                        onClick={() => {
                          addItem(p.id);
                          setWishlistOpen(false);
                          navigate("/cart");
                        }}
                        className="mt-2 rounded-full bg-ink px-3 py-1 text-[11px] font-medium text-white"
                      >
                        Move to bag
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-cream hover:text-sale"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Account Modal */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-5 backdrop-blur-[2px]"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-cream p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink font-serif text-xl text-lime">
                  S
                </span>
                <div>
                  <p className="text-[15px] font-semibold">Sofia Morgan</p>
                  <p className="text-[12px] text-muted">sofia.morgan@email.com</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account"
                className="grid h-8 w-8 place-items-center rounded-full bg-white"
              >
                <X size={15} />
              </button>
            </div>

            <div className="mt-6 space-y-2">
              <Link
                to="/track-order"
                className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-[13px] font-medium hover:bg-white/70"
              >
                <span className="flex items-center gap-2.5">
                  <Package size={15} /> Track your order
                </span>
                <ArrowUpRight size={14} className="text-muted" />
              </Link>
              <Link
                to="/cart"
                className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-[13px] font-medium hover:bg-white/70"
              >
                <span className="flex items-center gap-2.5">
                  <ShoppingBag size={15} /> Shopping bag ({count})
                </span>
                <ArrowUpRight size={14} className="text-muted" />
              </Link>
              <Link
                to="/help"
                className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-[13px] font-medium hover:bg-white/70"
              >
                <span className="flex items-center gap-2.5">
                  <User size={15} /> Help & support
                </span>
                <ArrowUpRight size={14} className="text-muted" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
