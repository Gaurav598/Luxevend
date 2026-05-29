"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Truck, RotateCcw, Minus, Plus, Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Navbar } from "../../../components/Navbar";
import { GlassButton, GlassPanel, GlassCard } from "../../../components/ui/Glass";
import { useCartStore } from "../../../store/useCartStore";
import { MOCK_PRODUCTS } from "../../../lib/mockData";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  brand: string;
  category: { name: string };
  images: string[];
  variants: { id: string; name: string; price: number; stock: number }[];
  reviews: { rating: number; comment: string; user: { name: string } }[];
};

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [selectedVariant, setSelectedVariant] = useState("");
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`http://localhost:4000/api/products/${slug}`);
        if (!res.ok) throw new Error("API unavailable");
        const data = await res.json();
        setProduct(data);
        setActiveImage(data.images[0] || "");
        if (data.variants?.length > 0) setSelectedVariant(data.variants[0].id);
      } catch {
        const mock = MOCK_PRODUCTS.find((p) => p.slug === slug);
        if (mock) {
          setProduct(mock as any);
          setActiveImage(mock.images[0] || "");
          if (mock.variants?.length > 0) setSelectedVariant(mock.variants[0].id);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-semibold text-white">Product Not Found</h1>
          <Link href="/catalog">
            <GlassButton variant="accent">Back to Catalog</GlassButton>
          </Link>
        </div>
      </main>
    );
  }

  const currentVariant = product.variants.find((v) => v.id === selectedVariant);
  const price = currentVariant?.price || product.basePrice;
  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : 0;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price,
      image: product.images[0],
      quantity,
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-16 md:pb-24 lg:pb-32 px-6 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-xs text-[#555] mb-10"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-white transition-colors">Collection</Link>
            <span>/</span>
            <span className="text-muted">{product.name}</span>
          </motion.div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* LEFT: Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Main Image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-2 mb-4">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={`relative h-20 w-20 overflow-hidden rounded-xl cursor-pointer transition-all duration-300 ${
                        activeImage === img
                          ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
                          : "opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* RIGHT: Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
                {product.category?.name || product.brand}
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              {avgRating > 0 && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${s <= avgRating ? "text-accent fill-accent" : "text-[#333]"}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted">
                    ({product.reviews.length} review{product.reviews.length !== 1 ? "s" : ""})
                  </span>
                </div>
              )}

              {/* Price */}
              <p className="text-3xl font-semibold text-white mb-8">
                ₹{price.toLocaleString("en-IN")}
              </p>

              {/* Description */}
              <p className="text-sm text-muted leading-relaxed mb-8">{product.description}</p>

              {/* Variants */}
              {product.variants.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-[#666] mb-3">
                    Variant
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v.id)}
                        className={`rounded-xl px-4 py-2.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                          selectedVariant === v.id
                            ? "bg-accent text-[#0a0a0a]"
                            : "bg-[rgba(255,255,255,0.04)] text-muted border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.08)] hover:text-white"
                        }`}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#666] mb-3">
                  Quantity
                </h3>
                <div className="inline-flex items-center rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center text-muted hover:text-white transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-12 text-center text-sm font-medium text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center text-muted hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-10">
                <GlassButton
                  variant="accent"
                  size="lg"
                  className="flex-1 rounded-xl"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag — ₹{(price * quantity).toLocaleString("en-IN")}
                </GlassButton>
                <GlassButton variant="default" size="lg" className="rounded-xl px-4">
                  <Heart className="h-4 w-4" />
                </GlassButton>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: ShieldCheck, label: "Authenticity\nGuaranteed" },
                  { icon: Truck, label: "Free Shipping\nAbove ₹2,000" },
                  { icon: RotateCcw, label: "15-Day\nReturns" },
                ].map((badge) => (
                  <GlassPanel
                    key={badge.label}
                    intensity="subtle"
                    className="rounded-xl p-4 flex flex-col items-center text-center"
                  >
                    <badge.icon className="h-4 w-4 text-accent mb-2" />
                    <p className="text-[10px] text-muted whitespace-pre-line leading-tight">
                      {badge.label}
                    </p>
                  </GlassPanel>
                ))}
              </div>

              {/* Reviews */}
              {product.reviews.length > 0 && (
                <div className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.05)]">
                  <h3 className="text-sm font-semibold text-white mb-6">Customer Reviews</h3>
                  <div className="space-y-4">
                    {product.reviews.map((review, i) => (
                      <GlassPanel key={i} intensity="subtle" className="rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`h-3 w-3 ${
                                  s <= review.rating ? "text-accent fill-accent" : "text-[#333]"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-medium text-white">
                            {review.user.name}
                          </span>
                        </div>
                        <p className="text-xs text-muted">{review.comment}</p>
                      </GlassPanel>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
