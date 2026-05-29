"use client";

import Link from "next/link";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  const navLinks = [
    { href: "/catalog", label: "Explore" },
    { href: "/catalog", label: "Collections" },
    { href: "/catalog", label: "Bespoke" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(5,5,5,0.8)] backdrop-blur-2xl border-b border-[rgba(255,255,255,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1">
          <span className="text-lg font-bold tracking-tight text-white">
            LUXE
          </span>
          <span className="text-lg font-light tracking-tight text-accent">
            VEND
          </span>
        </Link>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-muted tracking-wide uppercase transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <button className="hidden sm:flex h-9 items-center gap-2 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] px-4 text-xs text-muted transition-all hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.1)] cursor-pointer">
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Search LuxeVend...</span>
            <kbd className="hidden lg:inline ml-4 rounded bg-[rgba(255,255,255,0.06)] px-1.5 py-0.5 text-[10px] text-[#555] font-mono">
              ⌘K
            </kbd>
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-xl text-muted transition-colors hover:text-white hover:bg-[rgba(255,255,255,0.05)] cursor-pointer">
            <Heart className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl text-muted transition-colors hover:text-white hover:bg-[rgba(255,255,255,0.05)] cursor-pointer">
            <ShoppingBag className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl text-muted transition-colors hover:text-white hover:bg-[rgba(255,255,255,0.05)] cursor-pointer">
            <User className="h-4 w-4" />
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl text-muted hover:text-white cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[rgba(5,5,5,0.95)] backdrop-blur-2xl border-t border-[rgba(255,255,255,0.05)] px-6 py-6"
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-muted tracking-wide uppercase transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
