import { useState } from "react";
import { useLocation, useSearch } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  useListGateways,
  useInitiatePayment,
  getListGatewaysQueryKey,
} from "@workspace/api-client-react";
import {
  ShieldCheck, Lock, CreditCard, User, Loader2,
  CheckCircle2, Zap, Star, ArrowLeft, Package,
  Globe, Clock
} from "lucide-react";
import { useLocation as useWouterLocation } from "wouter";

import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import {
  Form, FormControl, FormDescription, FormField,
  FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const checkoutSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  customerName: z.string().min(2, "Full name is required"),
  account: z.string().min(6, "Valid mobile account number is required"),
  gateway: z.string().min(1, "Please select a payment gateway"),
  amount: z.string().min(1, "Amount is required").regex(/^\d+(\.\d{1,2})?$/, "Must be a valid amount"),
  currency: z.string().min(1, "Currency is required"),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const TRUST_ITEMS = [
  { icon: ShieldCheck, text: "256-bit SSL encryption", color: "text-green-600" },
  { icon: Clock, text: "Instant delivery after payment", color: "text-blue-600" },
  { icon: Globe, text: "Mobile money payments accepted", color: "text-purple-600" },
  { icon: Package, text: "Lifetime product access", color: "text-amber-600" },
];

const GATEWAY_LOGOS: Record<string, string> = {
  edahab: "🟡",
  waafi: "🔵",
  sahal: "🟢",
  telesom: "🔴",
  premier: "🟠",
  amtel: "🟣",
  cbe: "⚫",
};

export default function CheckoutPage() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const [orderId] = useState(() => crypto.randomUUID());

  const searchParams = new URLSearchParams(searchString);
  const prefilledProduct = searchParams.get("product") ?? "Premium UI Kit License";
  const prefilledAmount = searchParams.get("amount") ?? "0.01";
  const prefilledCurrency = searchParams.get("currency") ?? "USD";

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      productName: prefilledProduct,
      customerName: "",
      account: "",
      gateway: "",
      amount: prefilledAmount,
      currency: prefilledCurrency,
    },
  });

  const { data: gatewayData, isLoading: isLoadingGateways, isError: isGatewayError } = useListGateways({
    query: { queryKey: getListGatewaysQueryKey() },
  });

  const initiatePayment = useInitiatePayment();

  const onSubmit = (data: CheckoutFormValues) => {
    initiatePayment.mutate(
      { data: { ...data, orderId } },
      {
        onSuccess: (result) => {
          if (result.success) {
            setLocation(`/thank-you?orderId=${result.orderId}`);
          } else {
            setLocation(`/failed?orderId=${result.orderId}&reason=${encodeURIComponent(result.message)}`);
          }
        },
        onError: (error) => {
          setLocation(`/failed?orderId=${orderId}&reason=${encodeURIComponent(error.data?.error || "Payment initiation failed")}`);
        },
      }
    );
  };

  const watchedAmount = form.watch("amount");
  const watchedCurrency = form.watch("currency");
  const watchedProduct = form.watch("productName");
  const watchedGateway = form.watch("gateway");

  return (
    <StoreLayout>
      <div className="bg-gradient-to-b from-slate-50 to-white border-b border-border/60">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <button onClick={() => setLocation("/")} className="hover:text-foreground transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => setLocation("/products")} className="hover:text-foreground transition-colors">Products</button>
            <span>/</span>
            <span className="text-foreground font-medium">Checkout</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground" data-testid="text-page-title">
            Secure Checkout
          </h1>
          <p className="text-muted-foreground mt-1" data-testid="text-page-description">
            Complete your payment to unlock instant access to your product.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
        {isGatewayError && (
          <Alert variant="destructive" className="mb-6" data-testid="alert-gateway-error">
            <AlertTitle>Connection Error</AlertTitle>
            <AlertDescription>We couldn't load the payment gateways. Please try refreshing the page.</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* LEFT: Payment Form */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="bg-white border border-border/80 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-border/60 flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                <span className="font-semibold text-foreground text-sm">Customer Details</span>
              </div>
              <CardContent className="pt-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="form-checkout">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Full Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Amina Hassan" className="pl-9 h-11" {...field} data-testid="input-customer-name" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="account"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Mobile Money Account</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="e.g. 6512345678" className="pl-9 h-11" {...field} data-testid="input-account" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="gateway"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">Payment Gateway</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoadingGateways}>
                            <FormControl>
                              <SelectTrigger className="h-11" data-testid="select-gateway">
                                <SelectValue placeholder={isLoadingGateways ? "Loading gateways..." : "Select your mobile money provider"} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {gatewayData?.gateways.map((g) => (
                                <SelectItem key={g.id} value={g.id} data-testid={`select-option-${g.id}`}>
                                  <span className="flex items-center gap-2">
                                    <span>{GATEWAY_LOGOS[g.id] ?? "💳"}</span>
                                    <span>{g.name}</span>
                                    <span className="text-muted-foreground text-xs">({g.country})</span>
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription className="text-xs">
                            Edahab, Waafi, Sahal, Telesom, and more supported.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="border-t border-border/60 pt-4">
                      <Button
                        type="submit"
                        className="w-full h-13 text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.98]"
                        disabled={initiatePayment.isPending}
                        data-testid="button-submit-payment"
                        style={{ height: "52px" }}
                      >
                        {initiatePayment.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Processing payment...
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="mr-2 h-5 w-5" />
                            Pay ${watchedAmount} {watchedCurrency} Securely
                          </>
                        )}
                      </Button>
                      <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5 mt-3" data-testid="text-secure-note">
                        <Lock className="w-3 h-3" />
                        Your payment is encrypted and processed securely via Sifalo Pay.
                      </p>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 gap-3">
              {TRUST_ITEMS.map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-2.5 bg-white border border-border/70 rounded-xl p-3 shadow-sm">
                  <Icon className={`w-4 h-4 shrink-0 ${color}`} />
                  <span className="text-xs text-foreground font-medium leading-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              {/* Product summary card */}
              <Card className="bg-white border border-border/80 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-slate-50 border-b border-border/60 flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-foreground text-sm" data-testid="text-order-summary">Order Summary</span>
                </div>
                <CardContent className="p-6 space-y-5">
                  {/* Product info */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground leading-tight" data-testid="text-product-name">{watchedProduct}</p>
                      <p className="text-xs text-muted-foreground mt-1">Digital product · Instant delivery</p>
                      <div className="flex items-center gap-1 mt-2">
                        {[1,2,3,4,5].map((i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                        <span className="text-xs text-muted-foreground ml-1">5.0 rating</span>
                      </div>
                    </div>
                  </div>

                  {/* Price breakdown */}
                  <div className="bg-slate-50 rounded-xl border border-border/60 divide-y divide-border/50">
                    <div className="px-4 py-3 flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">${watchedAmount} {watchedCurrency}</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between text-sm">
                      <span className="text-muted-foreground">Processing fee</span>
                      <span className="font-medium text-green-600">Free</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between">
                      <span className="font-bold text-foreground">Total</span>
                      <span className="font-extrabold text-foreground text-lg" data-testid="text-order-total">
                        ${watchedAmount} <span className="text-sm font-normal text-muted-foreground">{watchedCurrency}</span>
                      </span>
                    </div>
                  </div>

                  {/* What you get */}
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">What you'll receive</p>
                    <ul className="space-y-2">
                      {["Instant download link", "Lifetime product access", "Future updates included", "30-day satisfaction guarantee"].map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Payment method selected */}
                  {watchedGateway && (
                    <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
                      <span className="text-lg">{GATEWAY_LOGOS[watchedGateway] ?? "💳"}</span>
                      <div>
                        <p className="text-xs font-semibold text-foreground capitalize">{watchedGateway} selected</p>
                        <p className="text-xs text-muted-foreground">Mobile money payment</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Button variant="outline" className="w-full" onClick={() => setLocation("/products")}>
                <ArrowLeft className="mr-2 w-4 h-4" />
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
