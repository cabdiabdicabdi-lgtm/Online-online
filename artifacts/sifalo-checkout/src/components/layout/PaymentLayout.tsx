import { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { useHealthCheck } from "@workspace/api-client-react";

export function PaymentLayout({ children }: { children: ReactNode }) {
  // A simple health check in the background to ensure API is up, optional but good for robust feel
  useHealthCheck();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20 selection:text-primary">
      <header className="w-full bg-white border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-screen-md mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <ShieldCheck className="w-6 h-6" data-testid="icon-secure-shield" />
            <span className="font-bold text-lg tracking-tight" data-testid="text-brand">Sifalo Pay</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-200" data-testid="badge-secure-checkout">
            <ShieldCheck className="w-3.5 h-3.5" />
            Secure Checkout
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-screen-sm mx-auto px-4 py-8 md:py-12 flex flex-col justify-center">
        {children}
      </main>

      <footer className="w-full bg-slate-50 border-t border-border mt-auto">
        <div className="max-w-screen-md mx-auto px-4 py-6 text-center text-sm text-muted-foreground flex flex-col gap-2">
          <p data-testid="text-footer-ssl">Protected by 256-bit SSL encryption. We do not store your full account details.</p>
          <p data-testid="text-footer-copyright">© {new Date().getFullYear()} Sifalo Pay. Secure File Delivery.</p>
        </div>
      </footer>
    </div>
  );
}
