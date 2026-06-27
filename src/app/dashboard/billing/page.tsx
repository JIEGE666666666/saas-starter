"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { Check, Loader2, CreditCard } from "lucide-react";

export default function BillingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleUpgrade(plan: string) {
    setLoading(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Failed to create checkout");
      }
    } catch (error: any) {
      toast("Checkout failed", error.message, "error");
    } finally {
      setLoading(null);
    }
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Billing & Plans</h1>
      <p className="text-muted-foreground mb-10">Manage your subscription and payment methods.</p>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
        {/* Free Plan */}
        <Card>
          <CardContent className="pt-8">
            <h3 className="text-lg font-semibold mb-2">Free</h3>
            <div className="mb-4">
              <span className="text-4xl font-extrabold">$0</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                "50 AI credits / month",
                "Basic AI chat",
                "Community support",
              ].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-muted-foreground" />
                  {f}
                </li>
              ))}
            </ul>
            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </CardContent>
        </Card>

        {/* Pro Plan */}
        <Card className="ring-2 ring-primary">
          <CardContent className="pt-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Pro</h3>
              <span className="text-xs font-medium bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                Popular
              </span>
            </div>
            <div className="mb-4">
              <span className="text-4xl font-extrabold">$29</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                "500 AI credits / month",
                "Advanced AI models",
                "Priority support",
                "Unlimited projects",
                "API access",
                "Usage analytics",
              ].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className="w-full"
              onClick={() => handleUpgrade("pro")}
              disabled={loading === "pro"}
            >
              {loading === "pro" ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <CreditCard className="h-4 w-4 mr-2" />
              )}
              Upgrade to Pro
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
