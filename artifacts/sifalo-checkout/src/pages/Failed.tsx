import { useLocation } from "wouter";
import { AlertCircle, ArrowLeft, RefreshCcw, ShoppingBag } from "lucide-react";

import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function FailedPage() {
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get("orderId");
  const reason = searchParams.get("reason") || "The payment could not be processed at this time.";

  return (
    <StoreLayout>
      <div className="max-w-screen-sm mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col gap-6 w-full animate-in fade-in zoom-in duration-500">
          <div className="flex flex-col items-center justify-center text-center space-y-4 mb-2">
            <div className="w-24 h-24 bg-red-100 text-destructive rounded-full flex items-center justify-center ring-8 ring-red-50" data-testid="icon-failed-circle">
              <AlertCircle className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-extrabold text-foreground tracking-tight" data-testid="text-failed-title">Payment Failed</h1>
            <p className="text-muted-foreground max-w-sm text-lg" data-testid="text-failed-description">
              Your transaction was declined. No charges have been made to your account.
            </p>
          </div>

          <Card className="bg-white border border-destructive/20 shadow-xl shadow-destructive/5">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl">Transaction Details</CardTitle>
              {orderId && (
                <CardDescription>Order ID: <span className="font-mono text-xs">{orderId}</span></CardDescription>
              )}
            </CardHeader>
            <CardContent className="pt-4 flex flex-col items-center justify-center gap-5">
              <div className="bg-destructive/8 p-5 rounded-xl border border-destructive/20 w-full text-center space-y-2">
                <p className="text-sm font-semibold text-destructive uppercase tracking-wider">Error Reason</p>
                <p className="text-base text-foreground font-medium" data-testid="text-error-reason">{reason}</p>
              </div>

              <Button
                size="lg"
                className="w-full h-13 text-base font-semibold transition-all hover:scale-[1.01] active:scale-[0.98]"
                style={{ height: "52px" }}
                onClick={() => setLocation("/checkout")}
                data-testid="button-try-again"
              >
                <RefreshCcw className="mr-2 h-5 w-5" />
                Try Again
              </Button>
            </CardContent>
            <CardFooter className="bg-slate-50/60 border-t border-border/50 flex flex-col items-center justify-center py-5 rounded-b-xl space-y-4">
              <p className="text-xs text-muted-foreground text-center px-4 leading-relaxed" data-testid="text-support-note">
                Ensure your mobile money account has sufficient balance and you have authorized the transaction on your device.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" onClick={() => setLocation("/products")} className="gap-2">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Browse Products
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setLocation("/")} className="gap-2 text-muted-foreground" data-testid="button-return-home-failed">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Go Home
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </StoreLayout>
  );
}
