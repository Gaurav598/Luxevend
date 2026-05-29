"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, ShoppingBag } from "lucide-react";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  images: string[];
  category: { name: string };
};

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/products");
        if (!res.ok) throw new Error("API not ready");
        const json = await res.json();
        setProducts(json.data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground">
              Discover <span className="font-serif italic text-muted-foreground">Luxury</span>
            </h1>
            <p className="mt-2 text-muted-foreground">Curated collection of premium products.</p>
          </div>
          
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full rounded-full border border-border bg-card py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button className="flex items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Loading / Error / Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="animate-pulse flex flex-col gap-4">
                <div className="aspect-square w-full rounded-2xl bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
                <div className="h-4 w-1/3 rounded bg-muted" />
              </div>
            ))}
          </div>
        ) : error || products.length === 0 ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 text-center">
            <ShoppingBag className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="text-lg font-medium text-foreground">No products found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              The database is either empty or the backend is offline.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Run <code className="rounded bg-muted px-1.5 py-0.5">docker-compose up -d</code> then seed the database.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <Link key={product.id} href={`/catalog/${product.slug}`} className="group flex flex-col gap-4">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted">
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-black backdrop-blur-md">
                    {product.category?.name || "Premium"}
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-medium text-foreground group-hover:underline">{product.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">₹{product.basePrice.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
