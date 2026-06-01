import { useLocation } from "wouter";
import { Star, ArrowRight, Search, Filter, Package } from "lucide-react";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

export const ALL_PRODUCTS = [
  {
    id: "premium-ui-kit",
    title: "Premium UI Kit",
    description: "50+ beautifully crafted React components for your next SaaS product. Includes buttons, cards, modals, tables, forms, and more.",
    longDescription: "Build faster with a comprehensive library of React components. Each component is pixel-perfect, accessible, and fully customizable. Includes Figma source files.",
    price: "29",
    currency: "USD",
    badge: "Bestseller",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    gradient: "from-blue-500 to-indigo-600",
    icon: "🎨",
    rating: 4.9,
    reviews: 128,
    category: "UI Components",
    features: ["50+ React components", "Figma source files", "Dark mode support", "TypeScript ready", "Tailwind CSS"],
  },
  {
    id: "startup-templates",
    title: "Startup Template Pack",
    description: "Complete landing page and dashboard templates ready for production. Includes 8 page templates and a full admin dashboard.",
    longDescription: "Launch your startup in days, not weeks. Every template is mobile-first, SEO-optimized, and built with modern React patterns.",
    price: "49",
    currency: "USD",
    badge: "Popular",
    badgeColor: "bg-green-100 text-green-800 border-green-200",
    gradient: "from-emerald-500 to-teal-600",
    icon: "🚀",
    rating: 4.8,
    reviews: 94,
    category: "Templates",
    features: ["8 page templates", "Admin dashboard", "Mobile responsive", "SEO optimized", "One-click deploy"],
  },
  {
    id: "icon-library",
    title: "Icon Library Pro",
    description: "3,000+ hand-crafted icons in SVG, PNG, and Figma formats. Available in multiple styles and sizes.",
    longDescription: "A massive icon library covering every use case. Export in any format, customize colors, and use commercially without restrictions.",
    price: "19",
    currency: "USD",
    badge: "New",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    gradient: "from-violet-500 to-purple-600",
    icon: "✦",
    rating: 5.0,
    reviews: 47,
    category: "Icons",
    features: ["3,000+ icons", "SVG & PNG formats", "Figma file included", "Commercial license", "Regular updates"],
  },
  {
    id: "design-system",
    title: "Design System Kit",
    description: "A complete design system with tokens, components, and documentation. Scale your product design with confidence.",
    longDescription: "Everything you need to build a coherent product. From color tokens to motion guidelines — designed for fast-growing teams.",
    price: "79",
    currency: "USD",
    badge: "Pro",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    gradient: "from-sky-500 to-blue-600",
    icon: "⬡",
    rating: 4.7,
    reviews: 62,
    category: "Design Systems",
    features: ["Design tokens", "Component library", "Documentation site", "Storybook stories", "Team license"],
  },
  {
    id: "nextjs-boilerplate",
    title: "Next.js SaaS Boilerplate",
    description: "Production-ready Next.js boilerplate with auth, payments, and database. Ship in days, not months.",
    longDescription: "Skip the boilerplate and get straight to building your product. Includes Stripe billing, user management, and a polished UI.",
    price: "99",
    currency: "USD",
    badge: "Premium",
    badgeColor: "bg-slate-100 text-slate-800 border-slate-200",
    gradient: "from-slate-700 to-slate-900",
    icon: "▲",
    rating: 4.9,
    reviews: 38,
    category: "Boilerplates",
    features: ["Next.js 14", "Auth.js authentication", "Stripe billing", "PostgreSQL + Drizzle", "One-command deploy"],
  },
  {
    id: "motion-library",
    title: "Motion Animation Kit",
    description: "60+ Framer Motion animations and transitions. Add life to your React app with copy-paste animations.",
    longDescription: "Stop writing animations from scratch. This kit gives you a library of production-tested animations you can drop right into your project.",
    price: "24",
    currency: "USD",
    badge: "Hot",
    badgeColor: "bg-red-100 text-red-800 border-red-200",
    gradient: "from-rose-500 to-pink-600",
    icon: "◎",
    rating: 4.8,
    reviews: 71,
    category: "Animations",
    features: ["60+ animations", "Framer Motion", "React components", "Customizable", "Copy-paste ready"],
  },
];

const CATEGORIES = ["All", "UI Components", "Templates", "Icons", "Design Systems", "Boilerplates", "Animations"];

export default function ProductsPage() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = ALL_PRODUCTS.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <StoreLayout>
      {/* Page Header */}
      <div className="bg-gradient-to-b from-slate-50 to-white border-b border-border/60">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <button onClick={() => setLocation("/")} className="hover:text-foreground transition-colors">Home</button>
            <span>/</span>
            <span className="text-foreground font-medium">Products</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">All Products</h1>
          <p className="text-muted-foreground max-w-lg">
            Premium digital assets crafted for designers and developers. Pay with mobile money, download instantly.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 text-sm px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-muted-foreground border-border hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-6">
          Showing <strong className="text-foreground">{filtered.length}</strong> products
        </p>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border border-border/80 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-white"
                onClick={() => setLocation(`/products/${product.id}`)}
              >
                <div className={`h-40 bg-gradient-to-br ${product.gradient} flex items-center justify-center`}>
                  <span className="text-6xl">{product.icon}</span>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{product.category}</span>
                      <h3 className="font-bold text-lg text-foreground leading-tight group-hover:text-primary transition-colors mt-0.5">
                        {product.title}
                      </h3>
                    </div>
                    <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border ${product.badgeColor}`}>
                      {product.badge}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold">{product.rating}</span>
                      <span className="text-muted-foreground">({product.reviews})</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-foreground">${product.price}</span>
                      <span className="text-muted-foreground text-sm ml-1">{product.currency}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" size="sm">
                    View Details
                    <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground text-sm">Try a different search term or category.</p>
            <Button variant="outline" className="mt-4" onClick={() => { setSearch(""); setActiveCategory("All"); }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </StoreLayout>
  );
}
