"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Star, ShoppingBag, Heart, ShieldCheck, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "../../../store/useCartStore";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  images: string[];
  brand?: string;
  category: { name: string };
  variants: { id: string; name: string; price: number; stock: number }[];
  reviews: { rating: number; comment: string; user: { name: string } }[];
};

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [selectedVariant, setSelectedVariant] = useState("");
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/products/${slug}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
        setActiveImage(data.images[0] || "");
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0].id);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full border-t-2 border-primary animate-spin" />
          <p className="text-muted-foreground font-serif italic">Loading luxury...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <h1 className="text-2xl text-foreground font-medium">Product not found.</h1>
      </div>
    );
  }

  const activeVariant = product.variants.find(v => v.id === selectedVariant) || product.variants[0];
  const price = activeVariant ? activeVariant.price : product.basePrice;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground mb-8">
          <Link href="/catalog" className="hover:text-foreground">Catalog</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.category?.name || "Premium"}</span>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-muted liquid-glass">
              <img
                src={activeImage || 'https://via.placeholder.com/800'}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-110 cursor-crosshair"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    activeImage === img ? "border-foreground" : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`Gallery ${idx}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {product.brand || "LuxeVend Exclusive"}
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl mb-4">
              {product.name}
            </h1>
            
            {/* Reviews summary */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-foreground">
                <Star className="h-5 w-5 fill-current" />
                <span className="ml-1 font-medium">4.9</span>
              </div>
              <span className="text-muted-foreground underline decoration-dotted cursor-pointer">
                {product.reviews?.length || 128} Reviews
              </span>
            </div>

            <p className="text-3xl font-light text-foreground mb-8">
              ₹{price.toLocaleString()}
            </p>

            <div className="mb-8 border-t border-b border-border py-6">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-medium text-foreground mb-3">Select Variant</h3>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant.id)}
                      className={`px-4 py-2 rounded-full border text-sm transition-all ${
                        selectedVariant === variant.id 
                          ? "border-foreground bg-foreground text-background" 
                          : "border-border text-foreground hover:border-muted-foreground"
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center rounded-full border border-border">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-foreground hover:text-muted-foreground transition-colors">-</button>
                <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-foreground hover:text-muted-foreground transition-colors">+</button>
              </div>
              
              <button 
                onClick={() => {
                  addItem({
                    id: selectedVariant || product.id,
                    productId: product.id,
                    name: product.name,
                    price: price,
                    quantity: quantity,
                    image: product.images[0],
                    variantName: activeVariant?.name
                  });
                }}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-all hover:opacity-90"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </button>
              
              <button className="flex h-14 w-14 items-center justify-center rounded-full border border-border text-foreground transition-all hover:bg-muted">
                <Heart className="h-5 w-5" />
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 mt-auto pt-8">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <ShieldCheck className="h-5 w-5" />
                <span>Authenticity Guaranteed</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <RefreshCcw className="h-5 w-5" />
                <span>14-Day Free Returns</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
