import { useLocation } from "wouter";
import {
  Download, Package, Clock, TrendingUp, Star, ShoppingBag,
  User, Settings, CheckCircle2, ArrowRight, Calendar,
  CreditCard, FileText, BarChart3
} from "lucide-react";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const MOCK_USER = {
  name: "Amina Hassan",
  email: "amina.hassan@example.so",
  avatar: "AH",
  memberSince: "January 2024",
  country: "Somalia",
};

const MOCK_PURCHASES = [
  {
    id: "ord-001",
    productName: "Premium UI Kit",
    icon: "🎨",
    gradient: "from-blue-500 to-indigo-600",
    amount: "29",
    currency: "USD",
    date: "Jun 01, 2026",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "ord-002",
    productName: "Startup Template Pack",
    icon: "🚀",
    gradient: "from-emerald-500 to-teal-600",
    amount: "49",
    currency: "USD",
    date: "May 28, 2026",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "ord-003",
    productName: "Icon Library Pro",
    icon: "✦",
    gradient: "from-violet-500 to-purple-600",
    amount: "19",
    currency: "USD",
    date: "May 15, 2026",
    status: "completed",
    downloadUrl: "#",
  },
];

const MOCK_ORDERS = [
  { id: "ord-001", product: "Premium UI Kit", gateway: "Waafi", amount: "$29", date: "Jun 01, 2026", status: "Paid" },
  { id: "ord-002", product: "Startup Template Pack", gateway: "Edahab", amount: "$49", date: "May 28, 2026", status: "Paid" },
  { id: "ord-003", product: "Icon Library Pro", gateway: "Sahal", amount: "$19", date: "May 15, 2026", status: "Paid" },
  { id: "ord-004", product: "Motion Animation Kit", gateway: "Waafi", amount: "$24", date: "Apr 20, 2026", status: "Paid" },
];

const STATS = [
  {
    label: "Total Spent",
    value: "$121",
    sub: "Across 4 orders",
    icon: CreditCard,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    label: "Products Owned",
    value: "4",
    sub: "Digital products",
    icon: Package,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    label: "Downloads",
    value: "12",
    sub: "Files downloaded",
    icon: Download,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    label: "Member Since",
    value: "Jan '24",
    sub: "Active member",
    icon: Calendar,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
];

export default function DashboardPage() {
  const [, setLocation] = useLocation();

  return (
    <StoreLayout>
      <div className="bg-gradient-to-b from-slate-50 to-white border-b border-border/60">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-primary/25">
                {MOCK_USER.avatar}
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Welcome back, {MOCK_USER.name.split(" ")[0]}!</h1>
                <p className="text-muted-foreground text-sm mt-0.5">{MOCK_USER.email} · Member since {MOCK_USER.memberSince}</p>
              </div>
            </div>
            <Button variant="outline" className="shrink-0 self-start sm:self-auto" onClick={() => setLocation("/products")}>
              <ShoppingBag className="mr-2 w-4 h-4" />
              Browse Products
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ label, value, sub, icon: Icon, color, bg, border }) => (
            <Card key={label} className={`border ${border} ${bg} shadow-none`}>
              <CardContent className="p-5">
                <div className={`w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <p className="text-2xl font-bold text-foreground mb-0.5">{value}</p>
                <p className="text-xs font-semibold text-foreground/70">{label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Purchased Products */}
          <div className="xl:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                My Products
              </h2>
              <span className="text-sm text-muted-foreground">{MOCK_PURCHASES.length} products</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_PURCHASES.map((purchase) => (
                <Card key={purchase.id} className="bg-white border border-border/80 shadow-sm overflow-hidden group hover:shadow-md hover:shadow-primary/5 transition-all">
                  <div className={`h-24 bg-gradient-to-br ${purchase.gradient} flex items-center justify-center`}>
                    <span className="text-4xl">{purchase.icon}</span>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground text-sm leading-tight">{purchase.productName}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{purchase.date}</p>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Paid
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">${purchase.amount} {purchase.currency}</span>
                      <Button size="sm" variant="outline" className="h-8 text-xs gap-1.5">
                        <Download className="w-3 h-3" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Discover more card */}
              <Card
                className="bg-gradient-to-br from-slate-50 to-slate-100 border border-dashed border-border hover:border-primary/40 cursor-pointer transition-colors group"
                onClick={() => setLocation("/products")}
              >
                <CardContent className="p-4 h-full flex flex-col items-center justify-center text-center min-h-[180px]">
                  <div className="w-10 h-10 rounded-full bg-white border border-border/60 flex items-center justify-center mb-3 group-hover:border-primary/40 transition-colors">
                    <ShoppingBag className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="font-semibold text-sm text-foreground mb-1">Discover More</p>
                  <p className="text-xs text-muted-foreground mb-3">Explore our full product catalog</p>
                  <span className="text-xs text-primary font-medium flex items-center gap-1">
                    Browse all <ArrowRight className="w-3 h-3" />
                  </span>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right column: Profile + Quick stats */}
          <div className="space-y-4">
            {/* Profile Card */}
            <Card className="bg-white border border-border/80 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold">
                    {MOCK_USER.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{MOCK_USER.name}</p>
                    <p className="text-xs text-muted-foreground">{MOCK_USER.country}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-border/50">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium text-foreground text-xs truncate ml-4">{MOCK_USER.email}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border/50">
                    <span className="text-muted-foreground">Country</span>
                    <span className="font-medium text-foreground">{MOCK_USER.country}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Member since</span>
                    <span className="font-medium text-foreground">{MOCK_USER.memberSince}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full h-9 text-sm gap-2">
                  <Settings className="w-3.5 h-3.5" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            {/* Spending chart placeholder */}
            <Card className="bg-white border border-border/80 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  Spending Overview
                </CardTitle>
                <CardDescription>Last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2 h-24">
                  {[30, 60, 20, 80, 45, 100].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-primary/80 to-blue-400/80"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <div className="mt-4 flex justify-between items-center text-sm border-t border-border/50 pt-3">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-bold text-foreground flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                    $121 USD
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Order History */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Order History
            </h2>
            <span className="text-sm text-muted-foreground">{MOCK_ORDERS.length} orders</span>
          </div>
          <Card className="bg-white border border-border/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-border/60">
                    <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Order ID</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Product</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground uppercase tracking-wider text-xs hidden md:table-cell">Gateway</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground uppercase tracking-wider text-xs hidden sm:table-cell">Date</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Amount</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-muted-foreground uppercase tracking-wider text-xs">Status</th>
                    <th className="px-5 py-3.5" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {MOCK_ORDERS.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{order.id}</td>
                      <td className="px-5 py-4 font-medium text-foreground">{order.product}</td>
                      <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">{order.gateway}</td>
                      <td className="px-5 py-4 text-muted-foreground hidden sm:table-cell flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 inline mr-1" />
                        {order.date}
                      </td>
                      <td className="px-5 py-4 font-semibold text-foreground">{order.amount}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                          <CheckCircle2 className="w-3 h-3" />
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <Button variant="ghost" size="sm" className="h-8 text-xs gap-1.5 hover:text-primary">
                          <Download className="w-3.5 h-3.5" />
                          Download
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </StoreLayout>
  );
}
