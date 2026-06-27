import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { createCheckoutSession, PLANS } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (!session?.user?.id || !session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { plan }: { plan: string } = await req.json();
  const priceId = plan === "pro" ? PLANS.pro.priceId : null;

  if (!priceId) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  try {
    const result = await createCheckoutSession({
      userId: session.user.id,
      email: session.user.email!,
      priceId,
      successUrl: absoluteUrl("/dashboard?upgraded=true"),
      cancelUrl: absoluteUrl("/pricing"),
    });

    return NextResponse.json({ url: result.url });
  } catch (error: any) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Failed to create checkout" }, { status: 500 });
  }
}
