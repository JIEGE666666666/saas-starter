# 🚀 SaaS Starter Kit

**Production-ready Next.js 15 boilerplate with AI, Auth, and Payments.**

Stop wiring up the same boilerplate. Launch your AI-powered SaaS in days, not months.

---

## ✨ What's Included

- ⚡ **Next.js 15** — App Router, Server Components, Edge Runtime
- 🤖 **AI Integration** — Claude Sonnet 4 with streaming chat, usage tracking, credit system
- 🔐 **Authentication** — NextAuth.js v5 with GitHub & Google OAuth
- 💳 **Payments** — Stripe subscriptions with webhook handling
- 📊 **Usage Analytics** — Token tracking, cost monitoring, request history
- 🎨 **UI Components** — Tailwind CSS + Radix UI, dark mode, responsive
- 📦 **Database** — Prisma ORM with PostgreSQL (SQLite fallback)
- 🛡️ **Production Ready** — TypeScript, ESLint, middleware, SEO

---

## 🏁 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url> my-saas
cd my-saas
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env
```

Fill in your API keys:
- `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET` — [GitHub OAuth App](https://github.com/settings/developers)
- `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` — [Google Cloud Console](https://console.cloud.google.com)
- `STRIPE_SECRET_KEY` — [Stripe Dashboard](https://dashboard.stripe.com)
- `ANTHROPIC_API_KEY` — [Anthropic Console](https://console.anthropic.com)

### 3. Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── ai/chat/       # AI streaming endpoint
│   │   ├── auth/          # NextAuth routes
│   │   └── stripe/        # Checkout & webhooks
│   ├── dashboard/
│   │   ├── chat/          # AI chat interface
│   │   ├── billing/       # Subscription management
│   │   ├── usage/         # Analytics & history
│   │   └── settings/      # Account settings
│   ├── login/             # Sign in page
│   ├── register/          # Sign up page
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Reusable UI (Button, Card, Toast)
│   ├── landing/           # Landing page components
│   └── dashboard/         # Dashboard navigation
└── lib/
    ├── ai.ts              # Claude API + credit system
    ├── auth.ts            # NextAuth configuration
    ├── db.ts              # Prisma client
    ├── stripe.ts          # Stripe integration
    └── utils.ts           # Helpers
```

---

## 🔧 Customization

### Change AI Model

Edit `src/lib/ai.ts`:
```ts
model: "claude-sonnet-4-20250514"  // Change to any Claude model
```

### Add Pricing Tiers

Edit `src/lib/stripe.ts` → `PLANS` object.

### Modify Credit System

Edit `src/lib/ai.ts` → `COST_PER_1M_INPUT` / `COST_PER_1M_OUTPUT`.

---

## 🚢 Deploy

One-click deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or any Node.js host:
```bash
npm run build
npm start
```

---

## 💰 Monetize

This starter kit is built for you to **sell your own SaaS**. Here's the playbook:

1. **Customize** the UI, AI prompts, and business logic for your niche
2. **Deploy** to Vercel (free tier works)
3. **Price** your SaaS at $19–$99/month
4. **Find customers** on Reddit, Twitter, and niche communities
5. **Profit** 🤑

---

## 📄 License

MIT — use it for anything. Build, sell, profit.

---

## 🤝 Support

- 📧 Email: [support@saasstarter.dev](mailto:support@saasstarter.dev)
- 🐛 Issues: [GitHub Issues](https://github.com/your-repo/issues)

---

**Built with ❤️ for indie hackers. Go ship something!**
