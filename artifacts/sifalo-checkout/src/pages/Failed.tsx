import { useEffect } from "react";
import { useLocation } from "wouter";
import { AlertCircle, ArrowLeft, RefreshCcw } from "lucide-react";

import { PaymentLayout } from "@/components/layout/PaymentLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function FailedPage() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get("orderId");
  const reason = searchParams.get("reason") || "The payment could not be processed at this time.";

  useEffect(() => {
    // We don't strictly enforce orderId here to allow viewing the failed state standalone if needed
  }, []);

  return (
    <PaymentLayout>
      <div className="flex flex-col gap-6 w-full animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center justify-center text-center space-y-4 mb-2">
          <div className="w-20 h-20 bg-red-100 text-destructive rounded-full flex items-center justify-center mb-2 ring-8 ring-red-50" data-testid="icon-failed-circle">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight" data-testid="text-failed-title">Payment Failed</h1>
          <p className="text-muted-foreground max-w-sm" data-testid="text-failed-description">
            Your transaction was declined. No charges have been made to your account.
          </p>
        </div>

        <Card className="border-destructive/20 shadow-xl shadow-destructive/5">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl">Transaction Details</CardTitle>
            {orderId && (
              <CardDescription>Order ID: <span className="font-mono text-xs">{orderId}</span></CardDescription>
            )}
          </CardHeader>
          <CardContent className="pt-4 flex flex-col items-center justify-center">
            <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20 w-full text-center space-y-2 mb-6">
              <p className="text-sm font-semibold text-destructive uppercase tracking-wider">Error Reason</p>
              <p className="text-base text-foreground font-medium" data-testid="text-error-reason">{reason}</p>
            </div>
            
            <Button 
              size="lg" 
              className="w-full h-14 text-lg transition-all hover:scale-[1.01] active:scale-[0.98]"
              onClick={() => setLocation("/")}
              data-testid="button-try-again"
            >
              <RefreshCcw className="mr-2 h-5 w-5" />
              Try Again
            </Button>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t border-border/50 flex flex-col items-center justify-center py-4 rounded-b-xl mt-2 space-y-2">
            <p className="text-xs text-muted-foreground text-center px-4" data-testid="text-support-note">
              Ensure your mobile money account has sufficient balance and you have authorized the transaction on your device.
            </p>
            <Button variant="link" onClick={() => setLocation("/")} className="text-muted-foreground h-auto p-0 mt-2" data-testid="button-return-home-failed">
              <ArrowLeft className="w-3 h-3 mr-1" /> Return to start
            </Button>
          </CardFooter>
        </Card>
      </div>
    </PaymentLayout>
  );
}
