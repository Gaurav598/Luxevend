"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, ShoppingBag, Package, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { GlassPanel, GlassCard } from "../../components/ui/Glass";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const stats = [
  { label: "Total Revenue", value: "₹42,31,890", change: "+20.1%", up: true, icon: DollarSign },
  { label: "Active Users", value: "2,350", change: "+180%", up: true, icon: Users },
  { label: "Orders", value: "12,234", change: "+19%", up: true, icon: ShoppingBag },
  { label: "Active Vendors", value: "423", change: "+12", up: true, icon: Package },
];

const recentOrders = [
  { id: "#LV-8294", customer: "Ananya Rao", product: "Aetherius Chronograph", amount: "₹1,25,000", status: "Delivered" },
  { id: "#LV-8293", customer: "Marcus Liu", product: "Lumina Sonic ANC", amount: "₹32,000", status: "Processing" },
  { id: "#LV-8292", customer: "Priya Sharma", product: "Velvet Oudh Parfum", amount: "₹18,500", status: "Shipped" },
  { id: "#LV-8291", customer: "Arjun Kapoor", product: "AeroForm Sneaker", amount: "₹22,000", status: "Delivered" },
  { id: "#LV-8290", customer: "Sneha Mehta", product: "Titanium Elite Ring", amount: "₹28,000", status: "Processing" },
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-16 md:pb-24 lg:pb-32 px-6 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent mb-4 block">
              Dashboard
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Command Center
            </h1>
            <p className="text-muted text-sm mt-2">
              Welcome back. Here's your business at a glance.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <GlassPanel intensity="medium" className="rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-muted">{stat.label}</span>
                    <stat.icon className="h-4 w-4 text-accent/50" />
                  </div>
                  <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.up ? (
                      <ArrowUpRight className="h-3 w-3 text-green-400" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-red-400" />
                    )}
                    <span className={`text-xs ${stat.up ? "text-green-400" : "text-red-400"}`}>
                      {stat.change}
                    </span>
                    <span className="text-[10px] text-[#555]">vs last month</span>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </motion.div>

          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GlassPanel intensity="medium" className="rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-[rgba(255,255,255,0.05)]">
                <h3 className="text-sm font-semibold text-white">Recent Orders</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[rgba(255,255,255,0.04)]">
                      <th className="px-6 py-3 text-left text-[10px] uppercase tracking-[0.15em] text-muted font-medium">Order</th>
                      <th className="px-6 py-3 text-left text-[10px] uppercase tracking-[0.15em] text-muted font-medium">Customer</th>
                      <th className="px-6 py-3 text-left text-[10px] uppercase tracking-[0.15em] text-muted font-medium">Product</th>
                      <th className="px-6 py-3 text-left text-[10px] uppercase tracking-[0.15em] text-muted font-medium">Amount</th>
                      <th className="px-6 py-3 text-left text-[10px] uppercase tracking-[0.15em] text-muted font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                        <td className="px-6 py-4 text-xs font-medium text-accent">{order.id}</td>
                        <td className="px-6 py-4 text-xs text-white">{order.customer}</td>
                        <td className="px-6 py-4 text-xs text-muted">{order.product}</td>
                        <td className="px-6 py-4 text-xs text-white font-medium">{order.amount}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium ${
                            order.status === "Delivered"
                              ? "bg-green-500/10 text-green-400"
                              : order.status === "Shipped"
                                ? "bg-blue-500/10 text-blue-400"
                                : "bg-yellow-500/10 text-yellow-400"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
