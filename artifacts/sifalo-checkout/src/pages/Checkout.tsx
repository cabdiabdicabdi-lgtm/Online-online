import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useListGateways, 
  useInitiatePayment, 
  getListGatewaysQueryKey 
} from "@workspace/api-client-react";
import { ShieldCheck, Lock, CreditCard, User, Loader2 } from "lucide-react";

import { PaymentLayout } from "@/components/layout/PaymentLayout";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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

export default function CheckoutPage() {
  const [, setLocation] = useLocation();
  const [orderId] = useState(() => crypto.randomUUID());

  // Using realistic mock defaults
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      productName: "Premium UI Kit License",
      customerName: "",
      account: "",
      gateway: "",
      amount: "29.99",
      currency: "USD",
    },
  });

  const { data: gatewayData, isLoading: isLoadingGateways, isError: isGatewayError } = useListGateways({
    query: {
      queryKey: getListGatewaysQueryKey()
    }
  });

  const initiatePayment = useInitiatePayment();

  const onSubmit = (data: CheckoutFormValues) => {
    initiatePayment.mutate(
      {
        data: {
          ...data,
          orderId,
        },
      },
      {
        onSuccess: (result) => {
          if (result.success) {
            setLocation(`/success?orderId=${result.orderId}`);
          } else {
            setLocation(`/failed?orderId=${result.orderId}&reason=${encodeURIComponent(result.message)}`);
          }
        },
        onError: (error) => {
          setLocation(`/failed?orderId=${orderId}&reason=${encodeURIComponent(error.error || "Payment initiation failed")}`);
        },
      }
    );
  };

  return (
    <PaymentLayout>
      <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="text-center space-y-2 mb-2">
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight" data-testid="text-page-title">Secure Checkout</h1>
          <p className="text-muted-foreground" data-testid="text-page-description">Complete your payment to unlock your digital product instantly.</p>
        </div>

        {isGatewayError && (
          <Alert variant="destructive" data-testid="alert-gateway-error">
            <AlertTitle>Connection Error</AlertTitle>
            <AlertDescription>We couldn't load the payment gateways. Please try refreshing the page.</AlertDescription>
          </Alert>
        )}

        <Card className="border-border shadow-xl shadow-primary/5">
          <CardHeader className="bg-slate-50/50 border-b border-border/50 pb-6">
            <CardTitle className="flex justify-between items-center text-lg">
              <span data-testid="text-order-summary">Order Summary</span>
              <span className="text-2xl font-bold text-primary" data-testid="text-order-total">
                ${form.watch("amount")} <span className="text-sm font-normal text-muted-foreground ml-0.5">{form.watch("currency")}</span>
              </span>
            </CardTitle>
            <CardDescription className="text-base text-foreground font-medium flex items-center gap-2 mt-2" data-testid="text-product-name">
              <Lock className="w-4 h-4 text-muted-foreground" />
              {form.watch("productName")}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="form-checkout">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="John Doe" className="pl-9" {...field} data-testid="input-customer-name" />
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
                        <FormLabel>Mobile Money Account</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="e.g. 6512345678" className="pl-9" {...field} data-testid="input-account" />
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
                      <FormLabel>Payment Gateway</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoadingGateways}>
                        <FormControl>
                          <SelectTrigger data-testid="select-gateway">
                            <SelectValue placeholder={isLoadingGateways ? "Loading gateways..." : "Select a mobile money provider"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {gatewayData?.gateways.map((g) => (
                            <SelectItem key={g.id} value={g.id} data-testid={`select-option-${g.id}`}>
                              {g.name} <span className="text-muted-foreground text-xs ml-1">({g.country})</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Select your preferred Sifalo Pay integrated provider.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg mt-4 transition-all hover:scale-[1.01] active:scale-[0.98]" 
                  disabled={initiatePayment.isPending}
                  data-testid="button-submit-payment"
                >
                  {initiatePayment.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing payment...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="mr-2 h-5 w-5" />
                      Pay Securely
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t border-border/50 flex justify-center py-4 rounded-b-xl">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5" data-testid="text-secure-note">
              <Lock className="w-3 h-3" />
              Your payment information is encrypted and secure.
            </p>
          </CardFooter>
        </Card>
      </div>
    </PaymentLayout>
  );
}
