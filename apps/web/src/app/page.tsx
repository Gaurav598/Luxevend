"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, ArrowUpRight, Star, Quote } from "lucide-react";
import { GlassButton, GlassCard, GlassPanel } from "../components/ui/Glass";
import { Navbar } from "../components/Navbar";
import { MOCK_PRODUCTS } from "../lib/mockData";

/* ═══════════════════════════════════════════════════════════════════
   LUXEVEND — HOME PAGE
   Luxury digital commerce ecosystem landing.
   ═══════════════════════════════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const categories = [
  { name: "Technology", tagline: "Tomorrow's innovation, today.", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800&h=1000" },
  { name: "Couture", tagline: "Wearable art, uncompromised.", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=800&h=1000" },
  { name: "Apothecary", tagline: "Rituals of refinement.", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800&h=1000" },
  { name: "Timepieces", tagline: "Measure what matters.", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800&h=1000" },
  { name: "Home Atelier", tagline: "Spaces that speak.", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=1000" },
  { name: "Jewellery", tagline: "Brilliance, distilled.", image: "https://images.unsplash.com/photo-1605100804763-247f67b4549e?auto=format&fit=crop&q=80&w=800&h=1000" },
];

const testimonials = [
  { quote: "LuxeVend redefined what I expect from online shopping. It's not a store — it's an experience.", author: "Ananya R.", role: "Creative Director" },
  { quote: "The curation is impeccable. Every product feels intentionally placed, like walking through a gallery.", author: "Marcus L.", role: "Architect" },
  { quote: "Finally, a platform that understands luxury isn't about price — it's about craft and attention.", author: "Priya S.", role: "Fashion Editor" },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <main className="relative bg-background">
      <Navbar />

      {/* ═══ SECTION 1: HERO ═══ */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        {/* High-end Luxury Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero_bg.png')" }}
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Ambient Light Orbs */}
        <div className="absolute top-[10%] left-[15%] h-[500px] w-[500px] rounded-full bg-[rgba(184,182,255,0.03)] blur-[150px] animate-[pulse-glow_8s_ease_infinite]" />
        <div className="absolute bottom-[10%] right-[10%] h-[400px] w-[400px] rounded-full bg-[rgba(184,182,255,0.04)] blur-[120px] animate-[pulse-glow_12s_ease_infinite_2s]" />
        <div className="absolute top-[60%] left-[50%] h-[300px] w-[300px] rounded-full bg-[rgba(255,255,255,0.02)] blur-[100px] animate-[float_10s_ease_infinite]" />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <GlassPanel
              intensity="subtle"
              accent
              className="mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-medium tracking-widest uppercase text-accent">
                Discover the New Paradigm
              </span>
            </GlassPanel>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-[5.5rem] leading-[0.95]"
          >
            Curated Commerce,
            <br />
            <span className="text-gradient">Elevated to Art.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mx-auto mt-8 max-w-2xl text-base font-light leading-relaxed text-muted sm:text-lg"
          >
            Experience a liquid marketplace where high-end design meets technical
            precision. Shop curated collections from the world's most visionary
            creators.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link href="/catalog">
              <GlassButton variant="accent" size="lg" className="rounded-full px-10">
                Shop the Future
                <ArrowRight className="h-4 w-4" />
              </GlassButton>
            </Link>
            <GlassButton variant="default" size="lg" className="rounded-full px-10">
              View Masterclass
              <ArrowUpRight className="h-4 w-4" />
            </GlassButton>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex items-center gap-6 text-xs text-[#555]"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full bg-surface-3 border-2 border-background"
                />
              ))}
            </div>
            <span>Trusted by 12,000+ discerning collectors</span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#444]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-8 w-[1px] bg-gradient-to-b from-[#444] to-transparent"
          />
        </motion.div>
      </motion.section>

      {/* ═══ SECTION 2: CATEGORIES ═══ */}
      <section className="relative z-10 bg-background px-6 py-16 md:py-24 lg:px-8 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mx-auto max-w-[1400px]"
        >
          <motion.div variants={fadeUp} className="mb-16">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4 block">
              Categories
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Shop by Universe
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <motion.div key={cat.name} variants={fadeUp}>
                <Link href="/catalog">
                  <GlassCard className="group relative h-80 cursor-pointer">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-semibold text-white mb-1">{cat.name}</h3>
                      <p className="text-sm text-[#999] font-light">{cat.tagline}</p>
                    </div>
                    <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)] opacity-0 transition-all duration-300 group-hover:opacity-100 backdrop-blur-md">
                      <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ═══ SECTION 3: FEATURED PRODUCTS ═══ */}
      <section className="relative z-10 bg-surface px-6 py-16 md:py-24 lg:px-8 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mx-auto max-w-[1400px]"
        >
          <motion.div variants={fadeUp} className="flex items-end justify-between mb-16">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4 block">
                Curated
              </span>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Featured Pieces
              </h2>
            </div>
            <Link
              href="/catalog"
              className="hidden sm:flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_PRODUCTS.map((product) => (
              <motion.div key={product.id} variants={fadeUp}>
                <Link href={`/catalog/${product.slug}`}>
                  <GlassCard className="group cursor-pointer">
                    {/* Image */}
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {/* Quick action */}
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                        <div className="flex items-center justify-center gap-2 rounded-xl bg-[rgba(255,255,255,0.1)] backdrop-blur-xl py-3 text-xs font-medium text-white border border-[rgba(255,255,255,0.1)]">
                          Quick View
                        </div>
                      </div>
                    </div>
                    {/* Info */}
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
          </div>
        </motion.div>
      </section>

      {/* ═══ SECTION 4: AI COMMERCE ═══ */}
      <section className="relative z-10 bg-background px-6 py-16 md:py-24 lg:px-8 lg:py-32 overflow-hidden">
        {/* Ambient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[rgba(184,182,255,0.04)] blur-[200px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative mx-auto max-w-4xl text-center"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4 block">
            AI-Powered
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
            Shopping, Reimagined
            <br />
            <span className="text-gradient">by Intelligence.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted font-light max-w-2xl mx-auto mb-12">
            Our AI understands your taste, curates personalized collections, and
            offers styling advice that evolves with you. It's not search — it's
            discovery.
          </motion.p>

          <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "Personal Stylist", desc: "AI-curated looks tailored to your aesthetic." },
              { title: "Smart Search", desc: "Natural language product discovery." },
              { title: "Taste Graph", desc: "Your preferences mapped across 1000+ attributes." },
            ].map((feature) => (
              <GlassPanel key={feature.title} intensity="subtle" accent className="rounded-2xl p-6 text-left">
                <h3 className="text-sm font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{feature.desc}</p>
              </GlassPanel>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ SECTION 5: TESTIMONIALS ═══ */}
      <section className="relative z-10 bg-surface px-6 py-16 md:py-24 lg:px-8 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mx-auto max-w-[1400px]"
        >
          <motion.div variants={fadeUp} className="mb-16">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4 block">
              Testimonials
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Voices of Distinction
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp}>
                <GlassPanel intensity="subtle" className="rounded-2xl p-8 h-full flex flex-col">
                  <Quote className="h-6 w-6 text-accent/40 mb-6" />
                  <p className="text-sm text-subtle leading-relaxed flex-1 mb-6">
                    "{t.quote}"
                  </p>
                  <div>
                    <p className="text-sm font-medium text-white">{t.author}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ═══ SECTION 6: NEWSLETTER ═══ */}
      <section className="relative z-10 bg-background px-6 py-16 md:py-24 lg:px-8 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-[rgba(184,182,255,0.03)] to-background" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative mx-auto max-w-2xl text-center"
        >
          <motion.h2 variants={fadeUp} className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-4">
            Join the Inner Circle
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted text-base mb-10">
            Early access to drops, private sales, and editorial content reserved
            for members.
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] px-5 py-3.5 text-sm text-white placeholder:text-[#555] outline-none focus:border-accent/30 transition-colors"
            />
            <GlassButton variant="accent" className="rounded-xl px-6 flex-shrink-0">
              Subscribe
            </GlassButton>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="relative z-10 bg-surface border-t border-[rgba(255,255,255,0.04)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 mb-16">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-6">Shop</h4>
              <ul className="space-y-3 text-sm text-[#666]">
                <li><Link href="/catalog" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="/catalog" className="hover:text-white transition-colors">Technology</Link></li>
                <li><Link href="/catalog" className="hover:text-white transition-colors">Couture</Link></li>
                <li><Link href="/catalog" className="hover:text-white transition-colors">Apothecary</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-[#666]">
                <li><span className="hover:text-white transition-colors cursor-pointer">About</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Careers</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Press</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Journal</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-6">Support</h4>
              <ul className="space-y-3 text-sm text-[#666]">
                <li><span className="hover:text-white transition-colors cursor-pointer">Help Center</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Returns</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Shipping</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Contact</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-6">Legal</h4>
              <ul className="space-y-3 text-sm text-[#666]">
                <li><span className="hover:text-white transition-colors cursor-pointer">Privacy</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Terms</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer">Cookies</span></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[rgba(255,255,255,0.04)] pt-8 sm:flex-row">
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-white">LUXE</span>
              <span className="text-sm font-light text-accent">VEND</span>
            </div>
            <p className="text-xs text-[#444]">
              © {new Date().getFullYear()} LuxeVend. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
