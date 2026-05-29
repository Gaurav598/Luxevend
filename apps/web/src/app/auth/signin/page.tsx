"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Github, Chrome } from "lucide-react";
import { GlassButton, GlassInput, GlassPanel } from "../../../components/ui/Glass";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* LEFT: Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0a0a0a] flex-col justify-end p-12">
        {/* Abstract wavy background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 30% 20%, rgba(184,182,255,0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 70% 80%, rgba(184,182,255,0.05) 0%, transparent 50%),
                linear-gradient(180deg, #0a0a0a 0%, #050510 100%)
              `,
            }}
          />
          {/* Animated wave lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 800" preserveAspectRatio="none">
            {[...Array(12)].map((_, i) => (
              <path
                key={i}
                d={`M0 ${200 + i * 50} Q200 ${150 + i * 50 + Math.sin(i) * 40} 400 ${200 + i * 50} T800 ${200 + i * 50}`}
                fill="none"
                stroke="rgba(184,182,255,0.15)"
                strokeWidth="1"
              >
                <animate
                  attributeName="d"
                  dur={`${6 + i * 0.5}s`}
                  repeatCount="indefinite"
                  values={`
                    M0 ${200 + i * 50} Q200 ${150 + i * 50} 400 ${200 + i * 50} T800 ${200 + i * 50};
                    M0 ${200 + i * 50} Q200 ${250 + i * 50} 400 ${200 + i * 50} T800 ${200 + i * 50};
                    M0 ${200 + i * 50} Q200 ${150 + i * 50} 400 ${200 + i * 50} T800 ${200 + i * 50}
                  `}
                />
              </path>
            ))}
          </svg>
        </div>

        {/* Branding Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl font-bold tracking-tight text-accent mb-4">
              LUXEVEND
            </h1>
            <p className="text-2xl font-light text-white leading-snug mb-2">
              Elevate your inventory.
            </p>
            <p className="text-2xl font-light text-white leading-snug">
              Command your commerce.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex items-center gap-3"
          >
            <ShieldCheck className="h-4 w-4 text-accent" />
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Enterprise Grade Encryption
            </span>
          </motion.div>
        </div>
      </div>

      {/* RIGHT: Auth Panel */}
      <div className="flex w-full items-center justify-center bg-background px-6 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <GlassPanel intensity="strong" className="rounded-3xl p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-sm text-muted mb-8">
              Sign in to access your merchant studio.
            </p>

            <div className="space-y-5">
              {/* Email */}
              <div>
                <label className="text-xs font-medium text-subtle mb-2 block">
                  Email Address
                </label>
                <GlassInput
                  icon={<Mail className="h-4 w-4" />}
                  type="email"
                  placeholder="merchant@luxevend.com"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-subtle">Password</label>
                  <button className="text-xs text-accent hover:text-accent-soft transition-colors cursor-pointer">
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <GlassInput
                    icon={<Lock className="h-4 w-4" />}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <GlassButton variant="accent" size="lg" className="w-full rounded-xl mt-2">
                SIGN IN
              </GlassButton>
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[rgba(255,255,255,0.06)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-surface-3 px-4 text-[10px] uppercase tracking-[0.2em] text-[#555]">
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-3 gap-3">
              <GlassButton variant="default" className="rounded-xl py-3 justify-center">
                <Chrome className="h-4 w-4" />
              </GlassButton>
              <GlassButton variant="default" className="rounded-xl py-3 justify-center">
                <Github className="h-4 w-4" />
              </GlassButton>
              <GlassButton variant="default" className="rounded-xl py-3 justify-center">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </GlassButton>
            </div>

            <p className="mt-8 text-center text-xs text-muted">
              Don't have an account?{" "}
              <Link href="/auth/signup" className="text-accent hover:text-accent-soft transition-colors font-medium">
                Create one
              </Link>
            </p>
          </GlassPanel>
        </motion.div>
      </div>
    </div>
  );
}
