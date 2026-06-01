import { useEffect } from "react";
import { useLocation } from "wouter";
import {
  useGetDownloadToken,
  getGetDownloadTokenQueryKey,
} from "@workspace/api-client-react";
import {
  CheckCircle2, Download, Loader2, RefreshCcw,
  ShoppingBag, Star, ArrowRight, Clock, Package,
  ShieldCheck, Zap
} from "lucide-react";

import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const NEXT_STEPS = [
  { icon: Download, title: "Download your file", description: "Click the button below to get your product." },
  { icon: Package, title: "Unpack & explore", description: "Extract the files and check the included readme." },
  { icon: Star, title: "Leave a review", description: "Tell others about your experience." },
];

export default function ThankYouPage() {
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get("orderId");

  useEffect(() => {
    if (!orderId) {
      setLocation("/");
    }
  }, [orderId, setLocation]);

  const { data: downloadData, isLoading, isError, error, refetch } = useGetDownloadToken(
    orderId || "",
    {
      query: {
        enabled: !!orderId,
        queryKey: getGetDownloadTokenQueryKey(orderId || ""),
      },
    }
  );

  if (!orderId) return null;

  return (
    <StoreLayout>
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 py-12">
        {/* Success Hero */}
        <div className="text-center mb-10 animate-in fade-in zoom-in duration-500">
          <div className="relative inline-flex mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-green-500/25" data-testid="icon-success-circle">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -right-1 -top-1 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
              <Zap className="w-4 h-4 text-yellow-900" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-3" data-testid="text-success-title">
            Payment Successful!
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed" data-testid="text-success-description">
            Thank you for your purchase. Your digital product is ready to download right now.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Download Section */}
          <div className="lg:col-span-2 space-y-5">
            {/* Main download card */}
            <Card className="bg-white border border-border/80 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg">Your Download is Ready</h2>
                    <p className="text-green-100 text-sm">Secure, HMAC-signed download link</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                {isLoading && (
                  <div className="flex flex-col items-center space-y-4 py-4" data-testid="loading-state">
                    <Loader2 className="h-8 w-8 text-primary animate-spin" />
                    <p className="text-sm text-muted-foreground animate-pulse">Generating your secure download link...</p>
                    <Skeleton className="h-14 w-full rounded-xl" />
                  </div>
                )}

                {isError && (
                  <Alert variant="destructive" data-testid="alert-download-error">
                    <AlertTitle>Couldn't load your download</AlertTitle>
                    <AlertDescription className="space-y-3">
                      <p>{error?.data?.error || "We couldn't generate your download link. Please try again."}</p>
                      <Button variant="outline" size="sm" onClick={() => refetch()} className="w-full mt-2" data-testid="button-retry-download">
                        <RefreshCcw className="w-4 h-4 mr-2" />
                        Retry
                      </Button>
                    </AlertDescription>
                  </Alert>
                )}

                {downloadData && (
                  <div className="space-y-5 animate-in slide-in-from-bottom-2 duration-400" data-testid="success-content">
                    {/* Access token */}
                    <div className="bg-slate-50 rounded-xl border border-border/70 p-4">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Access Token</p>
                      <p className="font-mono text-sm font-medium text-foreground break-all">{downloadData.token}</p>
                    </div>

                    {/* Download CTA */}
                    <Button
                      size="lg"
                      className="w-full h-14 text-base bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20 font-semibold transition-all hover:scale-[1.01] active:scale-[0.98]"
                      asChild
                      data-testid="button-download-file"
                    >
                      <a href={downloadData.downloadUrl} target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-5 w-5" />
                        Download Your Product
                      </a>
                    </Button>

                    <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground" data-testid="text-expiration-note">
                      <Clock className="w-3.5 h-3.5" />
                      Link expires at: <strong>{new Date(downloadData.expiresAt).toLocaleString()}</strong>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="bg-white border border-border/80 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-5 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-primary" />
                  What's Next?
                </h3>
                <div className="space-y-4">
                  {NEXT_STEPS.map(({ icon: Icon, title, description }, i) => (
                    <div key={title} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-sm">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">{title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-4">
            {/* Order details */}
            <Card className="bg-white border border-border/80 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" />
                  Order Summary
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Order ID</span>
                    <span className="font-mono text-xs font-medium text-foreground truncate ml-4">{orderId?.slice(0, 12)}...</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Status</span>
                    <span className="text-green-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Paid
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-medium text-foreground flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-yellow-500" />
                      Instant
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium text-foreground">Digital download</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security notice */}
            <Card className="bg-green-50 border border-green-100 shadow-none">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-green-800 mb-1">Secure Delivery</p>
                    <p className="text-xs text-green-700 leading-relaxed">
                      Your download link is HMAC-SHA256 signed and expires in 30 minutes for your security.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Button
              className="w-full gap-2"
              variant="outline"
              onClick={() => setLocation("/products")}
              data-testid="button-return-home"
            >
              <ShoppingBag className="w-4 h-4" />
              Continue Shopping
            </Button>
            <Button
              className="w-full gap-2"
              variant="ghost"
              onClick={() => setLocation("/dashboard")}
            >
              View My Dashboard
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
