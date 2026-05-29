"use client";

import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CartSidebar() {
  const { isOpen, items, toggleCart, removeItem, updateQuantity, getCartTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={toggleCart}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md transform bg-background shadow-2xl transition-transform duration-500 ease-in-out sm:w-96 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="text-lg font-medium text-foreground flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Your Cart
            </h2>
            <button
              onClick={toggleCart}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ShoppingBag className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <p className="text-muted-foreground">Your cart is empty.</p>
                <button 
                  onClick={toggleCart}
                  className="mt-6 rounded-full border border-border px-6 py-2 text-sm font-medium hover:bg-muted"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.image || "https://via.placeholder.com/100"}
                      alt={item.name}
                      className="h-24 w-24 rounded-xl object-cover border border-border"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-sm font-medium text-foreground line-clamp-1">
                            {item.name}
                          </h3>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        {item.variantName && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            Variant: {item.variantName}
                          </p>
                        )}
                        <p className="mt-1 text-sm font-medium text-foreground">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center rounded-full border border-border px-2">
                          <button 
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1 text-muted-foreground hover:text-foreground"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-muted-foreground hover:text-foreground"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border px-6 py-6 bg-card/50">
              <div className="flex justify-between text-base font-medium text-foreground mb-4">
                <p>Subtotal</p>
                <p>₹{getCartTotal().toLocaleString()}</p>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground mb-6">
                Shipping and taxes calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={toggleCart}
                className="flex w-full items-center justify-center rounded-full bg-foreground px-6 py-4 text-base font-medium text-background transition-opacity hover:opacity-90 shadow-xl"
              >
                Checkout
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
