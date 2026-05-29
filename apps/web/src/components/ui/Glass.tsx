"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════
   GLASS MORPHISM COMPONENT SYSTEM
   Reusable primitives for the LuxeVend luxury design language.
   ═══════════════════════════════════════════════════════════════════ */

type GlassPanelProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  intensity?: "subtle" | "medium" | "strong";
  accent?: boolean;
  className?: string;
};

export function GlassPanel({
  children,
  intensity = "medium",
  accent = false,
  className = "",
  ...props
}: GlassPanelProps) {
  const base = accent
    ? "bg-[rgba(184,182,255,0.04)] border border-[rgba(184,182,255,0.08)]"
    : intensity === "subtle"
      ? "bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)]"
      : intensity === "strong"
        ? "bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)]"
        : "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]";

  const blur =
    intensity === "subtle"
      ? "backdrop-blur-md"
      : intensity === "strong"
        ? "backdrop-blur-[40px]"
        : "backdrop-blur-xl";

  return (
    <motion.div className={`${base} ${blur} ${className}`} {...props}>
      {children}
    </motion.div>
  );
}

type GlassButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
  variant?: "default" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function GlassButton({
  children,
  variant = "default",
  size = "md",
  className = "",
  ...props
}: GlassButtonProps) {
  const variants = {
    default:
      "bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)]",
    accent:
      "bg-accent text-[#0a0a0a] font-semibold hover:bg-accent-soft shadow-[0_0_30px_rgba(184,182,255,0.2)]",
    ghost:
      "bg-transparent border border-transparent text-muted hover:text-white hover:bg-[rgba(255,255,255,0.05)]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 cursor-pointer backdrop-blur-md ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

type GlassInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
  className?: string;
};

export function GlassInput({
  icon,
  className = "",
  ...props
}: GlassInputProps) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] px-4 py-3 backdrop-blur-xl transition-all duration-300 focus-within:border-[rgba(184,182,255,0.3)] focus-within:bg-[rgba(255,255,255,0.05)] ${className}`}
    >
      {icon && <span className="text-muted flex-shrink-0">{icon}</span>}
      <input
        className="w-full bg-transparent text-white placeholder:text-[#555] text-sm outline-none"
        {...props}
      />
    </div>
  );
}

type GlassCardProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  hover?: boolean;
  className?: string;
};

export function GlassCard({
  children,
  hover = true,
  className = "",
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.04)] ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
