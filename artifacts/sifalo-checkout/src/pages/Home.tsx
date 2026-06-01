import { useLocation } from "wouter";
import {
  ShieldCheck, Download, Zap, Star, ArrowRight,
  Globe, Lock, CheckCircle2, Package, Users, TrendingUp
} from "lucide-react";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURED_PRODUCTS = [
  {
    id: "premium-ui-kit",
    title: "Premium UI Kit",
    description: "50+ beautifully crafted React components for your next SaaS product.",
    price: "29",
    currency: "USD",
    badge: "Bestseller",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    gradient: "from-blue-500 to-indigo-600",
    icon: "🎨",
    rating: 4.9,
    reviews: 128,
  },
  {
    id: "startup-templates",
    title: "Startup Template Pack",
    description: "Complete landing page and dashboard templates ready for production.",
    price: "49",
    currency: "USD",
    badge: "Popular",
    badgeColor: "bg-green-100 text-green-800 border-green-200",
    gradient: "from-emerald-500 to-teal-600",
    icon: "🚀",
    rating: 4.8,
    reviews: 94,
  },
  {
    id: "icon-library",
    title: "Icon Library Pro",
    description: "3,000+ hand-crafted icons in SVG, PNG, and Figma formats.",
    price: "19",
    currency: "USD",
    badge: "New",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    gradient: "from-violet-500 to-purple-600",
    icon: "✦",
    rating: 5.0,
    reviews: 47,
  },
];

const STATS = [
  { value: "10,000+", label: "Products Sold", icon: Package },
  { value: "2,800+", label: "Happy Customers", icon: Users },
  { value: "4.9/5", label: "Average Rating", icon: Star },
  { value: "99.9%", label: "Delivery Success", icon: TrendingUp },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Products are delivered immediately after your mobile money payment is confirmed.",
    color: "text-yellow-600",
    bg: "bg-yellow-50 border-yellow-100",
  },
  {
    icon: ShieldCheck,
    title: "Secure Downloads",
    description: "Every download link is HMAC-signed and expires after 30 minutes for your security.",
    color: "text-green-600",
    bg: "bg-green-50 border-green-100",
  },
  {
    icon: Globe,
    title: "East Africa Payments",
    description: "Pay via Edahab, Waafi, Sahal, Telesom and more — all in local currencies.",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-100",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "We never store full account details. Your payment info stays private.",
    color: "text-slate-600",
    bg: "bg-slate-50 border-slate-100",
  },
];

const TESTIMONIALS = [
  {
    name: "Amina Hassan",
    role: "UI Designer, Mogadishu",
    avatar: "AH",
    text: "The UI Kit saved me weeks of work. Instant delivery via Waafi was seamless!",
    rating: 5,
  },
  {
    name: "Khalid Omar",
    role: "Developer, Djibouti",
    avatar: "KO",
    text: "Best digital marketplace for East Africa. Edahab payment worked perfectly first try.",
    rating: 5,
  },
  {
    name: "Fartun Abdi",
    role: "Startup Founder, Addis Ababa",
    avatar: "FA",
    text: "The startup templates are production-ready. Downloaded within seconds of paying.",
    rating: 5,
  },
];

export default function HomePage() {
  const [, setLocation] = useLocation();

  return (
    <StoreLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.3),rgba(255,255,255,0))]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDB2NmgxMnYtNkgzMHptMC02djZoNnYtNmgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
        
        <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-medium px-4 py-2 rounded-full mb-8">
            <Zap className="w-4 h-4 text-yellow-400" />
            Premium Digital Products for East Africa
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            Premium Digital Products,{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Delivered Instantly
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Pay with mobile money and get instant access to premium UI kits, templates, 
            icon packs, and more — tailored for Somalia, Djibouti, and Ethiopia.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="h-12 px-8 text-base bg-white text-slate-900 hover:bg-slate-100 shadow-xl shadow-black/20 font-semibold"
              onClick={() => setLocation("/products")}
            >
              Browse Products
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base border-white/30 text-white hover:bg-white/10 bg-transparent"
              onClick={() => setLocation("/dashboard")}
            >
              My Dashboard
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-12 text-sm text-slate-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Edahab & Waafi</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Sahal & Telesom</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Instant delivery</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> 30-day guarantee</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-50/60 py-16 sm:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Star className="w-3.5 h-3.5" />
              Featured Products
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Hand-Picked for Creatives & Builders
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Every product is carefully crafted, thoroughly tested, and ready to use in your next project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {FEATURED_PRODUCTS.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border border-border/80 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-white"
                onClick={() => setLocation(`/products/${product.id}`)}
              >
                <div className={`h-40 bg-gradient-to-br ${product.gradient} flex items-center justify-center`}>
                  <span className="text-6xl">{product.icon}</span>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-bold text-lg text-foreground leading-tight group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full border ${product.badgeColor}`}>
                      {product.badge}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{product.description}</p>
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
                  <Button className="w-full mt-4 group-hover:bg-primary/90 transition-colors" size="sm">
                    View Product
                    <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" onClick={() => setLocation("/products")} className="shadow-sm">
              View All Products
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Built for East Africa
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We've built every detail with East African customers in mind — from payment to delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, description, color, bg }) => (
              <div key={title} className={`p-6 rounded-2xl border ${bg}`}>
                <div className={`w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-16 sm:py-20 border-t border-border/60">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Loved by Customers
            </h2>
            <p className="text-muted-foreground">What our customers are saying about SifaloPay.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, avatar, text, rating }) => (
              <Card key={name} className="bg-white border border-border/70 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-foreground text-sm leading-relaxed mb-5">"{text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                      {avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{name}</p>
                      <p className="text-xs text-muted-foreground">{role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white py-16 sm:py-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 text-center">
          <Download className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg">
            Browse our premium collection and pay securely with your mobile money account.
          </p>
          <Button
            size="lg"
            className="h-12 px-10 bg-white text-primary hover:bg-blue-50 shadow-xl shadow-black/20 font-semibold"
            onClick={() => setLocation("/products")}
          >
            Shop Now
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>
    </StoreLayout>
  );
}
