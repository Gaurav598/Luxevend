"use client";

import { useState } from "react";
import { useCartStore } from "../../store/useCartStore";
import { ShieldCheck, ArrowRight, CreditCard, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const total = getCartTotal();

  const handlePlaceOrder = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep(3); // Success step
      clearCart();
    }, 2000);
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-12 flex flex-col items-center">
        <div className="liquid-glass rounded-3xl p-12 text-center max-w-lg mx-auto">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-semibold text-foreground mb-4">Order Placed Successfully!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for shopping with LuxeVend. Your order confirmation and tracking details have been sent to your email.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-12 flex flex-col items-center">
        <h1 className="text-2xl font-medium text-foreground mb-4">Your cart is empty</h1>
        <Link href="/catalog" className="text-muted-foreground underline hover:text-foreground">
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Forms */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Address */}
            <div className={`rounded-3xl border ${step === 1 ? 'border-foreground bg-card shadow-sm' : 'border-border bg-background'} p-6 transition-colors`}>
              <h2 className="text-xl font-medium text-foreground mb-6 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-sm text-background">1</span>
                Shipping Address
              </h2>
              
              {step === 1 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground" />
                    <input type="text" placeholder="Last Name" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground" />
                  </div>
                  <input type="text" placeholder="Address Line 1" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="City" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground" />
                    <input type="text" placeholder="Postal Code" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-foreground" />
                  </div>
                  <button 
                    onClick={() => setStep(2)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
                  >
                    Continue to Payment
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm ml-11">Details saved.</p>
              )}
            </div>

            {/* Step 2: Payment */}
            <div className={`rounded-3xl border ${step === 2 ? 'border-foreground bg-card shadow-sm' : 'border-border bg-background'} p-6 transition-colors`}>
              <h2 className="text-xl font-medium text-foreground mb-6 flex items-center gap-3">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${step === 2 ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'}`}>2</span>
                Payment Method
              </h2>
              
              {step === 2 && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border p-4 flex items-center gap-3 cursor-pointer hover:border-foreground">
                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-medium">Credit / Debit Card (Stripe)</span>
                  </div>
                  <div className="rounded-xl border border-border p-4 flex items-center gap-3 cursor-pointer hover:border-foreground">
                    <span className="text-sm font-medium">UPI / Razorpay</span>
                  </div>
                  <div className="rounded-xl border border-foreground bg-card p-4 flex items-center gap-3 cursor-pointer">
                    <span className="text-sm font-medium">Cash on Delivery</span>
                  </div>

                  <button 
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? "Processing..." : `Pay ₹${total.toLocaleString()}`}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5">
            <div className="liquid-glass rounded-3xl p-6 sticky top-24">
              <h3 className="text-lg font-medium text-foreground mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium text-foreground">₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-border text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-lg font-medium text-foreground pt-4 border-t border-border">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4" />
                <span>Secure encrypted checkout</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
