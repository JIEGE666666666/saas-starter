import { getCurrentUser } from "@/lib/auth";
import { getUsageStats } from "@/lib/ai";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MessageSquare, Zap, CreditCard, TrendingUp, ArrowRight } from "lucide-react";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const stats = await getUsageStats(user.id);

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name?.split(" ")[0] || "there"} 👋</h1>
        <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your account.</p>
      </div>

      {/* Stats cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">AI Credits</span>
            </div>
            <p className="text-3xl font-bold">{user.credits}</p>
            <p className="text-xs text-muted-foreground mt-1">remaining this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <MessageSquare className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">API Calls</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalCalls}</p>
            <p className="text-xs text-muted-foreground mt-1">total requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">Total Cost</span>
            </div>
            <p className="text-3xl font-bold">{formatCurrency(Math.round(stats.totalCost * 100))}</p>
            <p className="text-xs text-muted-foreground mt-1">AI usage cost</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <CreditCard className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">Plan</span>
            </div>
            <p className="text-3xl font-bold capitalize">{user.plan}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {user.stripeCurrentPeriodEnd
                ? `Renews ${formatDate(user.stripeCurrentPeriodEnd)}`
                : "Free tier"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-6">
        <Card hover>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">Start a Chat</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Use Claude AI to generate content, analyze data, or brainstorm ideas.
            </p>
            <Button href="/dashboard/chat" variant="outline" size="sm">
              Open Chat <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
        <Card hover>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">Upgrade to Pro</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get 500 AI credits/month, priority support, and API access.
            </p>
            <Button href="/dashboard/billing" variant="outline" size="sm">
              View Plans <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent usage */}
      {stats.recentUsage.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">Recent Usage</h2>
          <div className="border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left p-3 font-medium">Date</th>
                  <th className="text-left p-3 font-medium">Model</th>
                  <th className="text-right p-3 font-medium">Input Tokens</th>
                  <th className="text-right p-3 font-medium">Output Tokens</th>
                  <th className="text-right p-3 font-medium">Cost</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentUsage.slice(0, 10).map((u: { model: string; promptTokens: number; completionTokens: number; cost: number; createdAt: string | Date }, i: number) => (
                  <tr key={i} className="border-t">
                    <td className="p-3">{formatDate(u.createdAt)}</td>
                    <td className="p-3 text-muted-foreground">{u.model}</td>
                    <td className="p-3 text-right">{u.promptTokens.toLocaleString()}</td>
                    <td className="p-3 text-right">{u.completionTokens.toLocaleString()}</td>
                    <td className="p-3 text-right font-mono">{formatCurrency(Math.round(u.cost * 100))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
