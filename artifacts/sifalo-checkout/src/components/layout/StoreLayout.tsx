import { ReactNode, useState } from "react";
import { useLocation } from "wouter";
import { ShieldCheck, Menu, X, LayoutDashboard, ShoppingBag, Home, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StoreLayoutProps {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Products", icon: ShoppingBag },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export function StoreLayout({ children, maxWidth = "2xl" }: StoreLayoutProps) {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const maxWClass = {
    sm: "max-w-screen-sm",
    md: "max-w-screen-md",
    lg: "max-w-screen-lg",
    xl: "max-w-screen-xl",
    "2xl": "max-w-screen-2xl",
    full: "max-w-full",
  }[maxWidth];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      {/* Header */}
      <header className="w-full bg-white/80 backdrop-blur-md border-b border-border/60 sticky top-0 z-50">
        <div className={`${maxWClass} mx-auto px-4 sm:px-6 h-16 flex items-center justify-between`}>
          {/* Logo */}
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-md shadow-primary/25 group-hover:shadow-primary/40 transition-shadow">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-foreground">
              Sifalo<span className="text-primary">Pay</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const active = location === href;
              return (
                <button
                  key={href}
                  onClick={() => setLocation(href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200/80">
              <ShieldCheck className="w-3.5 h-3.5" />
              Secure Payments
            </div>
            <Button size="sm" onClick={() => setLocation("/products")} className="shadow-sm">
              Browse Products
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border/60 bg-white px-4 py-3 space-y-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = location === href;
              return (
                <button
                  key={href}
                  onClick={() => { setLocation(href); setMobileOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-border/60">
              <Button className="w-full" size="sm" onClick={() => { setLocation("/products"); setMobileOpen(false); }}>
                Browse Products
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-950 text-slate-400 mt-auto">
        <div className={`${maxWClass} mx-auto px-4 sm:px-6 py-12`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-bold text-white">SifaloPay</span>
              </div>
              <p className="text-sm leading-relaxed">
                Premium digital products delivered securely via mobile money in Somalia, Djibouti, and Ethiopia.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Navigation</h4>
              <ul className="space-y-2 text-sm">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <button onClick={() => setLocation(href)} className="hover:text-white transition-colors">
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Security</h4>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
                  256-bit SSL encryption
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
                  HMAC-signed download tokens
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
                  Secure mobile money payments
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
            <p>© {new Date().getFullYear()} SifaloPay. All rights reserved.</p>
            <p>Secure digital product delivery for East Africa.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
