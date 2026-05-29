"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CreditCard, CheckCircle2, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Navbar } from "../../components/Navbar";
import { GlassButton, GlassPanel, GlassInput } from "../../components/ui/Glass";
import { useCartStore } from "../../store/useCartStore";

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const total = getCartTotal();

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
      clearCart();
    }, 2000);
  };

  if (step === 3) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="flex min-h-screen items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <GlassPanel intensity="strong" className="rounded-3xl p-12 max-w-lg text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                <CheckCircle2 className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-3">Order Confirmed</h1>
              <p className="text-sm text-muted mb-8">
                Your order has been placed successfully. Confirmation and tracking
                details have been sent to your email.
              </p>
              <Link href="/catalog">
                <GlassButton variant="accent" size="lg" className="rounded-full px-10">
                  Continue Shopping
                </GlassButton>
              </Link>
            </GlassPanel>
          </motion.div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
          <h1 className="text-xl font-semibold text-white">Your bag is empty</h1>
          <Link href="/catalog">
            <GlassButton variant="accent">Explore Collection</GlassButton>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-16 md:pb-24 lg:pb-32 px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          {/* Back link */}
          <Link href="/catalog" className="inline-flex items-center gap-2 text-xs text-muted hover:text-white transition-colors mb-8">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Collection
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-white mb-12">Checkout</h1>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Forms */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Shipping */}
              <GlassPanel
                intensity={step === 1 ? "strong" : "subtle"}
                className={`rounded-2xl p-6 transition-all ${step === 1 ? "glow-accent" : ""}`}
              >
                <h2 className="flex items-center gap-3 text-base font-semibold text-white mb-6">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${step === 1 ? "bg-accent text-[#0a0a0a]" : "bg-surface-3 text-muted"}`}>
                    1
                  </span>
                  Shipping Address
                </h2>

                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <GlassInput placeholder="First Name" />
                      <GlassInput placeholder="Last Name" />
                    </div>
                    <GlassInput placeholder="Address Line 1" />
                    <div className="grid grid-cols-2 gap-4">
                      <GlassInput placeholder="City" />
                      <GlassInput placeholder="Postal Code" />
                    </div>
                    <GlassButton
                      variant="accent"
                      size="lg"
                      className="w-full rounded-xl mt-2"
                      onClick={() => setStep(2)}
                    >
                      Continue to Payment
                      <ArrowRight className="h-4 w-4" />
                    </GlassButton>
                  </motion.div>
                )}
              </GlassPanel>

              {/* Step 2: Payment */}
              <GlassPanel
                intensity={step === 2 ? "strong" : "subtle"}
                className={`rounded-2xl p-6 transition-all ${step === 2 ? "glow-accent" : ""}`}
              >
                <h2 className="flex items-center gap-3 text-base font-semibold text-white mb-6">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${step === 2 ? "bg-accent text-[#0a0a0a]" : "bg-surface-3 text-muted"}`}>
                    2
                  </span>
                  Payment Method
                </h2>

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-3"
                  >
                    {[
                      { label: "Credit / Debit Card", desc: "Powered by Stripe" },
                      { label: "UPI / Razorpay", desc: "Google Pay, PhonePe" },
                      { label: "Cash on Delivery", desc: "Pay when delivered" },
                    ].map((method, i) => (
                      <button
                        key={method.label}
                        className={`w-full flex items-center gap-4 rounded-xl p-4 text-left transition-all cursor-pointer ${
                          i === 0
                            ? "bg-accent/5 border border-accent/20"
                            : "bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.04)]"
                        }`}
                      >
                        <CreditCard className="h-5 w-5 text-accent" />
                        <div>
                          <p className="text-sm font-medium text-white">{method.label}</p>
                          <p className="text-[10px] text-muted">{method.desc}</p>
                        </div>
                      </button>
                    ))}

                    <GlassButton
                      variant="accent"
                      size="lg"
                      className="w-full rounded-xl mt-4"
                      onClick={handlePlaceOrder}
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        `Pay ₹${total.toLocaleString("en-IN")}`
                      )}
                    </GlassButton>
                  </motion.div>
                )}
              </GlassPanel>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <GlassPanel intensity="strong" className="rounded-2xl p-6">
                  <h3 className="text-sm font-semibold text-white mb-6">Order Summary</h3>

                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="h-16 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-surface-3">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{item.name}</p>
                          <p className="text-xs text-muted mt-0.5">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-medium text-white flex-shrink-0">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-[rgba(255,255,255,0.05)] pt-4 text-sm">
                    <div className="flex justify-between text-muted">
                      <span>Subtotal</span>
                      <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Shipping</span>
                      <span className="text-accent text-xs">Free</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold text-white pt-3 border-t border-[rgba(255,255,255,0.05)]">
                      <span>Total</span>
                      <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-[#555]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Secure encrypted checkout
                  </div>
                </GlassPanel>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
