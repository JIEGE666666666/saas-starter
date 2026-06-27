import Anthropic from "@anthropic-ai/sdk";
import prisma from "./db";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

// Cost per 1M tokens (Claude Sonnet pricing)
const COST_PER_1M_INPUT = 3;   // $3/1M input tokens
const COST_PER_1M_OUTPUT = 15; // $15/1M output tokens

export async function chat(userId: string, messages: { role: "user" | "assistant"; content: string }[]) {
  // Check user credits
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true, plan: true },
  });

  if (!user) throw new Error("User not found");
  if (user.credits <= 0) throw new Error("No credits remaining. Please upgrade your plan.");

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: "You are a helpful AI assistant integrated into a SaaS platform. Be concise and helpful.",
    messages: messages.map(m => ({
      role: m.role,
      content: m.content,
    })),
  });

  // Calculate cost
  const inputTokens = response.usage?.input_tokens ?? 0;
  const outputTokens = response.usage?.output_tokens ?? 0;
  const cost = (inputTokens / 1_000_000 * COST_PER_1M_INPUT) +
               (outputTokens / 1_000_000 * COST_PER_1M_OUTPUT);

  // Deduct credits (1 credit ≈ $0.01 worth of AI usage)
  const creditsUsed = Math.ceil(cost * 100);

  // Track usage
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { credits: { decrement: creditsUsed } },
    }),
    prisma.aIUsage.create({
      data: {
        userId,
        model: "claude-sonnet-4-20250514",
        promptTokens: inputTokens,
        completionTokens: outputTokens,
        cost,
        endpoint: "chat",
      },
    }),
  ]);

  // Extract text content
  const textContent = response.content
    .filter(block => block.type === "text")
    .map(block => (block as Anthropic.TextBlock).text)
    .join("\n");

  return {
    text: textContent,
    creditsUsed,
    remainingCredits: user.credits - creditsUsed,
    usage: {
      inputTokens,
      outputTokens,
      cost,
    },
  };
}

// Streaming version
export async function chatStream(userId: string, messages: { role: "user" | "assistant"; content: string }[]) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true },
  });

  if (!user) throw new Error("User not found");
  if (user.credits <= 0) throw new Error("No credits remaining.");

  const stream = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: "You are a helpful AI assistant.",
    messages: messages.map(m => ({
      role: m.role,
      content: m.content,
    })),
    stream: true,
  });

  return stream;
}

// Get user's AI usage stats
export async function getUsageStats(userId: string) {
  const [totalUsage, recentUsage] = await Promise.all([
    prisma.aIUsage.aggregate({
      where: { userId },
      _sum: {
        promptTokens: true,
        completionTokens: true,
        cost: true,
      },
      _count: true,
    }),
    prisma.aIUsage.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        model: true,
        promptTokens: true,
        completionTokens: true,
        cost: true,
        endpoint: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    totalCalls: totalUsage._count,
    totalCost: totalUsage._sum.cost ?? 0,
    totalInputTokens: totalUsage._sum.promptTokens ?? 0,
    totalOutputTokens: totalUsage._sum.completionTokens ?? 0,
    recentUsage,
  };
}
