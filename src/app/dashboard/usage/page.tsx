import { getCurrentUser } from "@/lib/auth";
import { getUsageStats } from "@/lib/ai";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default async function UsagePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const stats = await getUsageStats(user.id);

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold mb-2">Usage & Analytics</h1>
          <p className="text-muted-foreground">Track your AI consumption and costs.</p>
        </div>
        <Button href="/dashboard/billing" variant="outline">Upgrade Plan</Button>
      </div>

      {/* Summary */}
      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total API Calls</p>
            <p className="text-3xl font-bold">{stats.totalCalls}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Tokens</p>
            <p className="text-3xl font-bold">
              {(stats.totalInputTokens + stats.totalOutputTokens).toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.totalInputTokens.toLocaleString()} in / {stats.totalOutputTokens.toLocaleString()} out
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Cost</p>
            <p className="text-3xl font-bold">{formatCurrency(Math.round(stats.totalCost * 100))}</p>
          </CardContent>
        </Card>
      </div>

      {/* History */}
      <h2 className="text-xl font-bold mb-4">Request History</h2>
      {stats.recentUsage.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center text-muted-foreground">
            No usage data yet. Start chatting to see your analytics!
          </CardContent>
        </Card>
      ) : (
        <div className="border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="text-left p-4 font-medium">Date</th>
                <th className="text-left p-4 font-medium">Model</th>
                <th className="text-right p-4 font-medium">Input</th>
                <th className="text-right p-4 font-medium">Output</th>
                <th className="text-right p-4 font-medium">Cost</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentUsage.map((u: { model: string; promptTokens: number; completionTokens: number; cost: number; createdAt: string | Date }, i: number) => (
                <tr key={i} className="border-t hover:bg-secondary/50 transition-colors">
                  <td className="p-4">{formatDate(u.createdAt)}</td>
                  <td className="p-4 text-muted-foreground font-mono text-xs">{u.model}</td>
                  <td className="p-4 text-right">{u.promptTokens.toLocaleString()}</td>
                  <td className="p-4 text-right">{u.completionTokens.toLocaleString()}</td>
                  <td className="p-4 text-right font-mono">{formatCurrency(Math.round(u.cost * 100))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
