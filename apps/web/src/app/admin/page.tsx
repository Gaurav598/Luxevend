"use client";

import { Users, DollarSign, ShoppingCart, TrendingUp, Package, Tag } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-border hidden lg:block px-6">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-6">Management</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-foreground text-background text-sm font-medium">
            <TrendingUp className="h-4 w-4" /> Dashboard
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground text-sm font-medium transition-colors">
            <ShoppingCart className="h-4 w-4" /> Orders
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground text-sm font-medium transition-colors">
            <Package className="h-4 w-4" /> Products
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground text-sm font-medium transition-colors">
            <Users className="h-4 w-4" /> Users
          </Link>
          <Link href="/admin/coupons" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground text-sm font-medium transition-colors">
            <Tag className="h-4 w-4" /> Coupons
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 lg:px-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">Admin Overview</h1>
            <p className="text-muted-foreground mt-1">Welcome back, Admin. Here's what's happening today.</p>
          </div>
          <button className="rounded-full bg-foreground px-6 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90">
            Download Report
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">₹4,231,890</p>
            <p className="text-xs text-green-500 mt-2">+20.1% from last month</p>
          </div>
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Active Users</p>
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">+2,350</p>
            <p className="text-xs text-green-500 mt-2">+180.1% from last month</p>
          </div>
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Sales</p>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">+12,234</p>
            <p className="text-xs text-green-500 mt-2">+19% from last month</p>
          </div>
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Active Vendors</p>
              <Package className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">423</p>
            <p className="text-xs text-green-500 mt-2">+12 since yesterday</p>
          </div>
        </div>

        {/* Recent Orders Placeholder */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Recent Orders</h3>
          <div className="flex items-center justify-center py-12 text-muted-foreground">
            Connect to PostgreSQL to view live orders data.
          </div>
        </div>
      </div>
    </div>
  );
}
