import { useLocation, useParams } from "wouter";
import {
  Star, ArrowRight, CheckCircle2, Download, ShieldCheck,
  ArrowLeft, Users, Package, Clock, RefreshCw
} from "lucide-react";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ALL_PRODUCTS } from "./Products";

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "Secure Payment", color: "text-green-600" },
  { icon: Download, label: "Instant Delivery", color: "text-blue-600" },
  { icon: RefreshCw, label: "30-Day Guarantee", color: "text-purple-600" },
  { icon: Clock, label: "Lifetime Access", color: "text-amber-600" },
];

const REVIEWS = [
  { name: "Amina H.", avatar: "AH", rating: 5, text: "Absolutely worth every penny. The quality is outstanding.", date: "2 days ago" },
  { name: "Khalid O.", avatar: "KO", rating: 5, text: "Saved me so much time. Delivered instantly after paying with Waafi.", date: "1 week ago" },
  { name: "Sahra M.", avatar: "SM", rating: 4, text: "Very professional quality. Easy to customize too.", date: "2 weeks ago" },
];

export default function ProductPage() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();

  const product = ALL_PRODUCTS.find((p) => p.id === params.id) ?? ALL_PRODUCTS[0];

  const related = ALL_PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const fallbackRelated = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const relatedProducts = related.length > 0 ? related : fallbackRelated;

  return (
    <StoreLayout>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <button onClick={() => setLocation("/")} className="hover:text-foreground transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => setLocation("/products")} className="hover:text-foreground transition-colors">Products</button>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Product Info */}
          <div className="lg:col-span-3 space-y-8">
            {/* Product hero */}
            <div>
              <div className={`h-64 sm:h-72 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <span className="text-8xl">{product.icon}</span>
              </div>

              <div className="flex items-start gap-3 mb-3">
                <div className="flex-1">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">{product.category}</span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mt-1">{product.title}</h1>
                </div>
                <span className={`shrink-0 mt-1 text-xs font-semibold px-3 py-1.5 rounded-full border ${product.badgeColor}`}>
                  {product.badge}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <strong className="text-foreground">{product.rating}</strong> ({product.reviews} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {(product.reviews * 3).toLocaleString()}+ customers
                </span>
                <span className="flex items-center gap-1">
                  <Package className="w-4 h-4" />
                  Digital download
                </span>
              </div>

              <p className="text-base text-muted-foreground leading-relaxed mb-6">{product.longDescription}</p>

              {/* Features */}
              <div className="bg-slate-50 rounded-2xl border border-border/70 p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" />
                  What's Included
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Customer Reviews</h2>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-muted-foreground text-sm">/ 5</span>
                </div>
              </div>
              <div className="space-y-4">
                {REVIEWS.map(({ name, avatar, rating, text, date }) => (
                  <Card key={name} className="bg-white border border-border/70">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-sm text-foreground">{name}</p>
                            <p className="text-xs text-muted-foreground shrink-0">{date}</p>
                          </div>
                          <div className="flex gap-0.5 mt-1">
                            {Array.from({ length: rating }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Purchase Card (sticky) */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              {/* Price Card */}
              <Card className="border border-border shadow-xl shadow-primary/5 overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-blue-600 p-6 text-white">
                  <div className="text-sm font-medium text-blue-200 mb-1">One-time purchase</div>
                  <div className="flex items-end gap-2">
                    <span className="text-5xl font-extrabold">${product.price}</span>
                    <span className="text-blue-200 pb-1">{product.currency}</span>
                  </div>
                  <p className="text-sm text-blue-100 mt-2">Lifetime access · Instant download</p>
                </div>
                <CardContent className="p-6 space-y-4">
                  <Button
                    className="w-full h-12 text-base shadow-md shadow-primary/20 font-semibold"
                    onClick={() =>
                      setLocation(
                        `/checkout?product=${encodeURIComponent(product.title)}&amount=${product.price}&currency=${product.currency}`
                      )
                    }
                  >
                    Buy Now — ${product.price}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>

                  {/* Trust badges */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {TRUST_BADGES.map(({ icon: Icon, label, color }) => (
                      <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Icon className={`w-4 h-4 shrink-0 ${color}`} />
                        {label}
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border/60 pt-4">
                    <p className="text-xs text-muted-foreground text-center leading-relaxed">
                      Pay with Edahab, Waafi, Sahal, Telesom and more. 
                      Your download link will be available immediately.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Back button */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setLocation("/products")}
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Products
              </Button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold tracking-tight mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <Card
                  key={p.id}
                  className="group overflow-hidden border border-border/80 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-white"
                  onClick={() => setLocation(`/products/${p.id}`)}
                >
                  <div className={`h-32 bg-gradient-to-br ${p.gradient} flex items-center justify-center`}>
                    <span className="text-5xl">{p.icon}</span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-1">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{p.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">${p.price} {p.currency}</span>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {p.rating}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </StoreLayout>
  );
}
