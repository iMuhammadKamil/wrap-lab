"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  LayoutDashboard,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  Store,
  UtensilsCrossed,
} from "lucide-react";

interface Restaurant {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  logo: string;
  primaryColor: string;
  phone: string;
  address: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  currency: string;
}

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

function safeColor(c: string, fallback: string): string {
  return HEX_RE.test(c) ? c : fallback;
}

const COVER_BY_SLUG: Record<string, string> = {
  wraplab: "/images/wrap.jpg",
  "shawarma-palace": "/images/shawarma.jpg",
};

const FALLBACK_COVERS = ["/images/deal.jpg", "/images/mandi.jpg", "/images/madbi.jpg"];

function getCoverImage(slug: string, index: number): string {
  return COVER_BY_SLUG[slug] ?? FALLBACK_COVERS[index % FALLBACK_COVERS.length];
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "R";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function PlatformLandingPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "wraps" | "shawarma" | "deals">("all");

  useEffect(() => {
    let active = true;
    fetch("/api/tenant")
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        if (d.success && Array.isArray(d.data)) setRestaurants(d.data);
        else setError(true);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return restaurants.filter((r) => {
      const text = `${r.name} ${r.tagline} ${r.address}`.toLowerCase();
      const matchesQuery = !q || text.includes(q);
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "wraps" && text.includes("wrap")) ||
        (activeFilter === "shawarma" && text.includes("shawarma")) ||
        (activeFilter === "deals" && r.freeDeliveryThreshold <= 2000);
      return matchesQuery && matchesFilter;
    });
  }, [restaurants, query, activeFilter]);

  const gridCols =
    filtered.length === 1
      ? "grid-cols-1 max-w-xl"
      : filtered.length === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1A1412] flex flex-col pb-20 sm:pb-0">
      <header className="sticky top-0 z-50 bg-[#FFFBF5]/90 backdrop-blur-md border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1A1412]">
              Order<span className="text-orange-600">Hub</span>
            </span>
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/login"
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-700 hover:text-orange-600 transition-colors cursor-pointer"
            >
              Login
            </a>
            <a
              href="/signup"
              className="px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-[#1A1412] to-stone-800 text-white text-xs sm:text-sm font-bold rounded-full hover:from-orange-600 hover:to-amber-600 transition-all cursor-pointer shadow-sm active:scale-95 whitespace-nowrap"
            >
              Launch Store
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Split Editorial Hero */}
        <section className="relative bg-[#1A1412] text-white overflow-hidden border-b border-amber-500/15">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 65% 65% at 75% 25%, rgba(234,88,12,0.22), transparent 60%), radial-gradient(ellipse 50% 50% at 15% 80%, rgba(245,158,11,0.16), transparent 60%)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-amber-300 mb-5">
                  <Store className="w-3.5 h-3.5 text-orange-400" /> Direct Restaurant Ordering
                </div>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06]">
                  Fresh local food,{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">
                    delivered direct
                  </span>
                </h1>
                <p className="text-stone-300 text-sm sm:text-lg mt-4 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Order handcrafted wraps, sizzling shawarmas, and chilled drinks from local kitchens — or launch your own restaurant storefront in minutes.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 mt-7">
                  <a
                    href="#restaurants"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-sm sm:text-base rounded-full hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-orange-500/30"
                  >
                    Explore Restaurants <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/signup"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 text-white font-semibold text-sm sm:text-base rounded-full hover:bg-white/20 border border-white/20 active:scale-[0.98] transition-all cursor-pointer backdrop-blur-sm"
                  >
                    Create Your Store
                  </a>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" /> Zero commission
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-400" /> 25–35 min delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> 4.8+ rated kitchens
                  </span>
                </div>
              </div>

              {/* Right Food Photography Mosaic */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
                  <div className="col-span-7 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5]">
                    <img
                      src="/images/deal.jpg"
                      alt="Signature Arabian Feast"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-amber-400 text-stone-950 text-[10px] sm:text-[11px] font-bold">
                        <Star className="w-3 h-3 fill-stone-950" /> 4.9 Chef&apos;s Pick
                      </span>
                      <p className="text-white font-bold text-sm sm:text-lg mt-1 leading-snug">
                        Handcrafted Wraps &amp; Platters
                      </p>
                      <p className="text-white/75 text-[11px] sm:text-xs">Freshly grilled to order</p>
                    </div>
                  </div>

                  <div className="col-span-5 flex flex-col gap-2.5 sm:gap-4">
                    <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/10 shadow-xl min-h-[110px] sm:min-h-[140px]">
                      <img
                        src="/images/cheese-shawarma.jpg"
                        alt="Melted Cheese Shawarma"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <p className="absolute bottom-2.5 left-3 right-3 text-white font-bold text-xs sm:text-sm">
                        Cheese Shawarma
                      </p>
                    </div>
                    <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/10 shadow-xl min-h-[110px] sm:min-h-[140px]">
                      <img
                        src="/images/drink-blueberry.jpg"
                        alt="Blueberry Mojito"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <p className="absolute bottom-2.5 left-3 right-3 text-white font-bold text-xs sm:text-sm">
                        Crafted Beverages
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Restaurants */}
        <section id="restaurants" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                Featured Restaurants
              </h2>
              <p className="text-stone-500 text-sm sm:text-base mt-1">
                Tap any restaurant to browse their live menu and order
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search restaurant or area..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-stone-200 text-sm outline-none focus:border-stone-900 transition-colors shadow-xs"
              />
            </div>
          </div>

          {/* Mobile & Desktop Quick Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
            {[
              { id: "all" as const, label: "All Kitchens" },
              { id: "wraps" as const, label: "Wraps & Platters" },
              { id: "shawarma" as const, label: "Shawarma" },
              { id: "deals" as const, label: "Free Delivery Deals" },
            ].map((chip) => (
              <button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id)}
                className={
                  "px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 " +
                  (activeFilter === chip.id
                    ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md shadow-orange-500/20"
                    : "bg-white text-stone-700 border border-amber-900/10 hover:border-orange-400 hover:text-orange-600")
                }
              >
                {chip.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(2)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 animate-pulse"
                >
                  <div className="aspect-[16/9] bg-stone-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-stone-200 rounded w-1/2" />
                    <div className="h-3.5 bg-stone-200 rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-14 bg-white rounded-2xl border border-stone-200">
              <p className="text-stone-700 text-lg font-semibold">Could not load restaurants</p>
              <p className="text-stone-400 text-sm mt-1">Please refresh and try again</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-14 bg-white rounded-2xl border border-stone-200">
              <p className="text-stone-700 text-lg font-semibold">
                {query ? "No matching restaurants" : "No restaurants yet"}
              </p>
              <p className="text-stone-400 text-sm mt-1">
                {query ? "Try another search term" : "Be the first to launch on OrderHub"}
              </p>
            </div>
          ) : (
            <div className={`grid ${gridCols} gap-5 sm:gap-6`}>
              {filtered.map((r, index) => {
                const accent = safeColor(r.primaryColor, "#d7b51a");
                const cover = getCoverImage(r.slug, index);
                return (
                  <a
                    key={r.id}
                    href={"/" + r.slug}
                    className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] bg-stone-900 overflow-hidden">
                      <img
                        src={cover}
                        alt={r.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500/95 text-white text-[11px] font-bold shadow-sm">
                        Open Now
                      </div>
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-[11px] font-semibold text-stone-800 flex items-center gap-1 shadow-sm">
                        <Clock className="w-3 h-3 text-stone-600" />
                        25–35 min
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                        {r.logo ? (
                          <img
                            src={r.logo}
                            alt={r.name}
                            className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-md bg-white flex-shrink-0"
                          />
                        ) : (
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-sm text-white border-2 border-white shadow-md flex-shrink-0"
                            style={{ background: accent }}
                          >
                            {getInitials(r.name)}
                          </div>
                        )}
                        <div className="text-white drop-shadow min-w-0">
                          <h3 className="text-lg sm:text-xl font-bold leading-tight truncate">{r.name}</h3>
                          <p className="text-xs text-white/90 font-medium truncate">
                            {r.deliveryFee === 0
                              ? "Free delivery"
                              : `${r.currency} ${r.deliveryFee} delivery · Free ${r.currency} ${r.freeDeliveryThreshold}+`}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      {r.tagline && (
                        <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">
                          {r.tagline}
                        </p>
                      )}
                      {r.address && (
                        <p className="flex items-center gap-1.5 text-xs text-stone-400 mt-2.5">
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-stone-400" />
                          <span className="truncate">{r.address}</span>
                        </p>
                      )}
                      <div className="pt-4 flex items-center justify-between border-t border-stone-100 mt-4">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          4.8 · Verified Kitchen
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white shadow-xs transition-transform group-hover:translate-x-0.5"
                          style={{ background: accent }}
                        >
                          Order Now <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </section>

        {/* Merchant Showcase Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="relative rounded-3xl bg-[#141416] text-white overflow-hidden border border-stone-800 shadow-2xl">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 90% 50%, rgba(245,158,11,0.16), transparent 60%)",
              }}
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-semibold">
                  <Store className="w-3.5 h-3.5" /> Built for Restaurant Owners
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Launch your own branded ordering website in 60 seconds
                </h2>
                <p className="text-stone-300 text-sm sm:text-base max-w-xl leading-relaxed">
                  No developers, no app-store delays, and no marketplace commissions. Manage your menu, food photos, promo codes, and live customer orders from one dashboard.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {[
                    { icon: Globe, title: "Custom Store Link", desc: "Your own /brand URL" },
                    { icon: LayoutDashboard, title: "Live Admin Panel", desc: "Menu, offers & orders" },
                    { icon: ShoppingBag, title: "Mobile Checkout", desc: "Cart, add-ons & COD" },
                  ].map((f) => {
                    const Icon = f.icon;
                    return (
                      <div key={f.title} className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                        <Icon className="w-4 h-4 text-amber-400 mb-2" />
                        <p className="text-xs sm:text-sm font-bold text-white">{f.title}</p>
                        <p className="text-[11px] text-stone-400 mt-0.5">{f.desc}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="/signup"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-sm rounded-full hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-lg shadow-orange-500/25"
                  >
                    Start Building Free <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/login"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 text-white font-semibold text-sm rounded-full hover:bg-white/20 border border-white/20 active:scale-95 transition-all cursor-pointer"
                  >
                    Owner Sign In
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 hidden sm:block">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square">
                    <img src="/images/wrap-peri-peri.jpg" alt="Peri Peri Wrap" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square mt-4">
                    <img src="/images/mandi.jpg" alt="Chicken Mandi" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-stone-950 flex items-center justify-center">
              <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <span className="font-extrabold text-stone-900 text-sm">OrderHub</span>
          </div>
          <p className="text-xs text-stone-400 text-center">
            Multi-tenant restaurant ordering platform
          </p>
          <div className="flex items-center gap-4 text-xs text-stone-500">
            <a href="/signup" className="hover:text-stone-900 transition-colors">
              Launch Store
            </a>
            <a href="/login" className="hover:text-stone-900 transition-colors">
              Admin Login
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-2 flex items-center justify-around shadow-lg">
        <a href="#restaurants" className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-stone-900 py-1 px-3">
          <UtensilsCrossed className="w-4 h-4 text-amber-500" />
          Restaurants
        </a>
        <a href="/signup" className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-stone-600 py-1 px-3">
          <Store className="w-4 h-4" />
          Build Store
        </a>
        <a href="/login" className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-stone-600 py-1 px-3">
          <LayoutDashboard className="w-4 h-4" />
          Admin
        </a>
      </nav>
    </div>
  );
}
