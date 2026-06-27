import { LandingHeader } from "@/components/landing/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Zap, Shield, CreditCard, BarChart3, Code2, Globe, Sparkles } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "AI-Ready",
    description: "Claude API integration with streaming chat, usage tracking, and credit system built-in.",
  },
  {
    icon: Shield,
    title: "Auth Out of the Box",
    description: "NextAuth.js with GitHub & Google OAuth. JWT sessions, protected routes, user management.",
  },
  {
    icon: CreditCard,
    title: "Stripe Subscriptions",
    description: "Complete billing flow — checkout, customer portal, webhooks, and plan management.",
  },
  {
    icon: BarChart3,
    title: "Usage Analytics",
    description: "Track AI token usage, costs, and user activity with real-time dashboard.",
  },
  {
    icon: Code2,
    title: "Modern Stack",
    description: "Next.js 15, TypeScript, Tailwind CSS, Prisma, Radix UI — best-in-class DX.",
  },
  {
    icon: Globe,
    title: "Production Ready",
    description: "Dark mode, responsive design, SEO optimized, and fully typed. Deploy in minutes.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: 0,
    description: "For hobbyists testing the waters.",
    features: ["50 AI credits / month", "Basic AI chat", "Community support", "1 project"],
    cta: "Get Started",
    href: "/register",
  },
  {
    name: "Pro",
    price: 29,
    description: "For builders shipping real products.",
    features: ["500 AI credits / month", "Advanced AI models", "Priority support", "Unlimited projects", "API access", "Usage analytics"],
    cta: "Start Free Trial",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: 99,
    description: "For teams that need more.",
    features: ["Unlimited AI credits", "Custom models", "Dedicated support", "SLA guarantee", "SSO / SAML", "Custom integrations"],
    cta: "Contact Sales",
    href: "mailto:sales@saasstarter.dev",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Indie Hacker",
    content: "Shipped my AI writing tool in 3 days instead of 3 weeks. The AI integration is incredibly smooth.",
    image: "👩‍💻",
  },
  {
    name: "Marcus Rodriguez",
    role: "CTO, DataFlow",
    content: "We built our entire customer-facing AI chatbot on this starter. Saved us $15K in development.",
    image: "🧑‍💻",
  },
  {
    name: "Alex Kim",
    role: "Solo Founder",
    content: "The Stripe integration alone was worth it. Had subscriptions running in under an hour.",
    image: "👨‍💻",
  },
];

const faqs = [
  { q: "What's included in the starter?", a: "Full Next.js 15 app with TypeScript, NextAuth.js, Stripe subscriptions, Claude AI integration, Prisma database, Tailwind CSS, and Radix UI components." },
  { q: "Can I use this for commercial projects?", a: "Absolutely. Build and sell as many SaaS products as you want. No royalties, no restrictions." },
  { q: "Do I need a credit card to start?", a: "No. The Free tier gives you 50 AI credits to test everything. Upgrade when you're ready." },
  { q: "How do I deploy?", a: "One-click deploy to Vercel. Works great with Railway, Render, or any Node.js host." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingHeader />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-secondary text-sm mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Now with Claude Sonnet 4 integration</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Launch Your AI SaaS
            <br />
            <span className="text-primary">In Days, Not Months</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Production-ready Next.js boilerplate with authentication, payments, and AI.
            Everything you need to turn your idea into revenue.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" href="/register">Start Building →</Button>
            <Button variant="outline" size="lg" href="#features">View Features</Button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <span>✓ No credit card required</span>
            <span>✓ MIT License</span>
            <span>✓ Free updates</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Everything You Need</h2>
          <p className="text-muted-foreground text-center mb-16 text-lg">
            Stop wiring up the same boilerplate. Start building your actual product.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map(f => (
              <Card key={f.title} hover>
                <CardContent className="pt-8">
                  <f.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-center mb-16 text-lg">
            Start free. Upgrade when you need more firepower.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map(p => (
              <Card key={p.name} className={p.highlighted ? "ring-2 ring-primary scale-105" : ""} hover>
                <CardContent className="pt-8">
                  <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-extrabold">${p.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">{p.description}</p>
                  <ul className="space-y-3 mb-8">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button href={p.href} variant={p.highlighted ? "primary" : "outline"} className="w-full justify-center">
                    {p.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Loved by Builders</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <Card key={t.name}>
                <CardContent className="pt-8">
                  <div className="text-3xl mb-4">{t.image}</div>
                  <p className="text-sm mb-4 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <details key={f.q} className="group border rounded-xl p-6">
                <summary className="font-semibold cursor-pointer list-none flex items-center justify-between">
                  {f.q}
                  <span className="group-open:rotate-180 transition-transform text-muted-foreground">▼</span>
                </summary>
                <p className="mt-4 text-muted-foreground text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold mb-4">Ready to Ship?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Stop configuring. Start building. Your first AI-powered SaaS is a clone away.
          </p>
          <Button size="lg" href="/register">Get Started Free →</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t text-center text-sm text-muted-foreground">
        <p>© 2026 SaaS Starter. MIT License. Built with ❤️ for indie hackers.</p>
      </footer>
    </div>
  );
}
