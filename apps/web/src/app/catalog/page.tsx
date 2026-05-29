"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, SlidersHorizontal, Grid3x3, LayoutList } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { GlassCard, GlassPanel, GlassButton } from "../../components/ui/Glass";
import { MOCK_PRODUCTS } from "../../lib/mockData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function CatalogPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://localhost:4000/api/products");
        if (!res.ok) throw new Error("API unavailable");
        const json = await res.json();
        if (json.data?.length > 0) {
          setProducts(json.data);
        } else {
          setProducts(MOCK_PRODUCTS);
        }
      } catch {
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const categories = ["All", ...new Set(MOCK_PRODUCTS.map((p) => p.category?.name).filter(Boolean))];

  const filtered = filter === "All" ? products : products.filter((p) => p.category?.name === filter);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-8 px-6 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4 block">
              Collection
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-4">
              Explore the Edit
            </h1>
            <p className="text-muted text-base max-w-xl">
              Every piece in our collection is hand-selected for craftsmanship,
              design integrity, and lasting value.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 lg:px-8 pb-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as string)}
                className={`flex-shrink-0 rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  filter === cat
                    ? "bg-accent text-[#0a0a0a]"
                    : "bg-[rgba(255,255,255,0.04)] text-muted border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.08)] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-6 lg:px-8 pb-16 md:pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1400px]">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-2xl bg-surface-3 mb-4" />
                  <div className="h-3 w-20 rounded bg-surface-3 mb-2" />
                  <div className="h-4 w-48 rounded bg-surface-3 mb-2" />
                  <div className="h-3 w-24 rounded bg-surface-3" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((product) => (
                <motion.div key={product.id} variants={fadeUp}>
                  <Link href={`/catalog/${product.slug}`}>
                    <GlassCard className="group cursor-pointer">
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        {/* Hover overlay */}
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                          <div className="flex items-center justify-center gap-2 rounded-xl bg-[rgba(255,255,255,0.1)] backdrop-blur-xl py-3 text-xs font-medium text-white border border-[rgba(255,255,255,0.1)]">
                            View Details
                            <ArrowUpRight className="h-3 w-3" />
                          </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-accent mb-2">
                          {product.category?.name || product.brand}
                        </p>
                        <h3 className="text-base font-medium text-white mb-2 group-hover:text-accent-soft transition-colors duration-300">
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted">
                          ₹{product.basePrice.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
}
