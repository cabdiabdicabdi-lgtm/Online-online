import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { 
  useGetDownloadToken, 
  getGetDownloadTokenQueryKey 
} from "@workspace/api-client-react";
import { CheckCircle2, Download, ExternalLink, Loader2, RefreshCcw } from "lucide-react";

import { PaymentLayout } from "@/components/layout/PaymentLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

export default function SuccessPage() {
  const [location, setLocation] = useLocation();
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
        queryKey: getGetDownloadTokenQueryKey(orderId || "")
      }
    }
  );

  if (!orderId) return null;

  return (
    <PaymentLayout>
      <div className="flex flex-col gap-6 w-full animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center justify-center text-center space-y-4 mb-2">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2 ring-8 ring-green-50" data-testid="icon-success-circle">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight" data-testid="text-success-title">Payment Successful!</h1>
          <p className="text-muted-foreground max-w-sm" data-testid="text-success-description">
            Your transaction has been securely processed. Your digital product is ready.
          </p>
        </div>

        <Card className="border-border shadow-xl shadow-green-500/5">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl">Your Secure Download</CardTitle>
            <CardDescription>Order ID: <span className="font-mono text-xs">{orderId}</span></CardDescription>
          </CardHeader>
          <CardContent className="pt-4 flex flex-col items-center justify-center min-h-[160px]">
            {isLoading ? (
              <div className="flex flex-col items-center space-y-4 w-full" data-testid="loading-state">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
                <p className="text-sm text-muted-foreground animate-pulse">Generating secure link...</p>
                <div className="w-full max-w-xs space-y-2 mt-4">
                  <Skeleton className="h-12 w-full rounded-md" />
                </div>
              </div>
            ) : isError ? (
              <Alert variant="destructive" className="w-full text-left" data-testid="alert-download-error">
                <AlertTitle>Couldn't load download link</AlertTitle>
                <AlertDescription className="space-y-3">
                  <p>{error?.data?.error || "We couldn't generate your download link. Please try again."}</p>
                  <Button variant="outline" size="sm" onClick={() => refetch()} className="w-full mt-2" data-testid="button-retry-download">
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Retry
                  </Button>
                </AlertDescription>
              </Alert>
            ) : downloadData ? (
              <div className="w-full flex flex-col items-center space-y-6 animate-in slide-in-from-bottom-2" data-testid="success-content">
                <div className="bg-slate-50 p-4 rounded-lg border border-border w-full text-center space-y-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Access Token</p>
                  <p className="font-mono text-lg font-medium tracking-tight text-foreground truncate max-w-full px-2">{downloadData.token}</p>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full h-14 text-lg bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  asChild
                  data-testid="button-download-file"
                >
                  <a href={downloadData.downloadUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Download Your File
                  </a>
                </Button>
                
                <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5" data-testid="text-expiration-note">
                  Link expires at: {new Date(downloadData.expiresAt).toLocaleString()}
                </p>
              </div>
            ) : null}
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t border-border/50 flex flex-col items-center justify-center py-4 rounded-b-xl mt-2">
            <Button variant="link" onClick={() => setLocation("/")} className="text-muted-foreground" data-testid="button-return-home">
              Return to checkout
            </Button>
          </CardFooter>
        </Card>
      </div>
    </PaymentLayout>
  );
}
