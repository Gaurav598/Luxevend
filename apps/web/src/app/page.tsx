import Link from "next/link";
import { ArrowRight, PlayCircle, Star, ShoppingBag, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-60"
        >
          {/* Using a high-quality placeholder luxury-style video from coverr/pexels (abstract/luxury) */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-particles-in-slow-motion-41852-large.mp4" type="video/mp4" />
        </video>
        {/* Glass Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background/95" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 zoom-in-95 space-y-8">
          <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Shop Smarter.<br />
            Shop Better.<br />
            <span className="font-serif italic text-white/90">Shop LuxeVend.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg font-light tracking-wide text-white/80 sm:text-xl">
            AI-powered shopping experience designed for modern consumers.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/catalog"
              className="group flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-all hover:scale-105 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button className="liquid-glass group flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/20">
              <PlayCircle className="h-4 w-4" />
              Watch Demo
            </button>
          </div>
        </div>

        {/* Floating Glass Cards */}
        <div className="absolute bottom-12 left-0 right-0 hidden justify-center gap-6 px-12 lg:flex">
          {/* Card 1 */}
          <div className="liquid-glass flex animate-bounce items-center gap-4 rounded-2xl p-6 transition-transform hover:-translate-y-2 hover:bg-white/10" style={{ animationDuration: '3s' }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <Star className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-white/60">Premium Quality</p>
              <p className="text-lg font-semibold text-white">Top 1% Brands</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="liquid-glass-strong flex animate-bounce items-center gap-4 rounded-2xl p-6 transition-transform hover:-translate-y-2 hover:bg-white/20" style={{ animationDuration: '4s', animationDelay: '1s' }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-white/60">AI Assistant</p>
              <p className="text-lg font-semibold text-white">Smart Curation</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="liquid-glass flex animate-bounce items-center gap-4 rounded-2xl p-6 transition-transform hover:-translate-y-2 hover:bg-white/10" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-white/60">Global Trends</p>
              <p className="text-lg font-semibold text-white">Always Fresh</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
