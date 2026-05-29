"use client";

import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";
import { useCartStore } from "../store/useCartStore";

export function Navbar() {
  const { toggleCart, items } = useCartStore();
  
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-semibold tracking-tighter text-foreground">
          Luxe<span className="font-serif italic text-muted-foreground">Vend</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/catalog" className="hover:text-foreground transition-colors">Catalog</Link>
          <Link href="/categories" className="hover:text-foreground transition-colors">Categories</Link>
          <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <User className="h-5 w-5" />
          </button>
          <button 
            onClick={toggleCart}
            className="relative text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
