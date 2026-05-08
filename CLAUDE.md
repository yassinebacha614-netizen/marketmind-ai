# MarketMind AI — Claude Code Build Instructions

## Project Overview
MarketMind AI is a SaaS platform with 5 AI marketing agents. Built with Next.js 14 (App Router), Supabase, Claude API, and Stripe.

## Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS + shadcn/ui
- **Auth**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **AI**: Anthropic Claude API
- **Payments**: Stripe (subscriptions)
- **Hosting**: Vercel

## Project Structure
```
src/
├── app/
│   ├── (auth)/login/page.tsx
│   ├── (auth)/signup/page.tsx
│   ├── (dashboard)/dashboard/page.tsx
│   ├── (dashboard)/project/[id]/page.tsx
│   ├── (dashboard)/project/[id]/market/page.tsx
│   ├── (dashboard)/project/[id]/competitor/page.tsx
│   ├── (dashboard)/project/[id]/audience/page.tsx
│   ├── (dashboard)/project/[id]/copywriter/page.tsx
│   ├── (dashboard)/project/[id]/landing/page.tsx
│   ├── (dashboard)/settings/page.tsx
│   ├── (dashboard)/billing/page.tsx
│   ├── page.tsx                   ← Public landing page
│   ├── api/agents/market-research/route.ts
│   ├── api/agents/competitor/route.ts
│   ├── api/agents/audience/route.ts
│   ├── api/agents/copywriter/route.ts
│   ├── api/agents/landing-page/route.ts
│   ├── api/agents/full-pipeline/route.ts
│   ├── api/stripe/checkout/route.ts
│   ├── api/stripe/webhook/route.ts
│   ├── api/stripe/portal/route.ts
│   ├── api/projects/route.ts
│   ├── api/projects/[id]/route.ts
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                  ← shadcn components
│   ├── dashboard/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── ProjectCard.tsx
│   │   └── AgentCard.tsx
│   ├── agents/
│   │   ├── AgentRunner.tsx
│   │   └── AgentOutput.tsx
│   └── marketing/
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── Pricing.tsx
│       └── Footer.tsx
├── lib/
│   ├── agents/
│   │   ├── base-agent.ts
│   │   ├── config.ts
│   │   ├── index.ts
│   │   ├── market-research.ts
│   │   ├── competitor.ts
│   │   ├── audience.ts
│   │   ├── copywriter.ts
│   │   └── landing-page.ts
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── stripe/
│   │   ├── client.ts
│   │   └── plans.ts
│   └── utils.ts
├── types/
│   ├── agent.ts
│   ├── project.ts
│   └── user.ts
└── middleware.ts
```

## The 5 Agents

### Agent 1: Market Research
- **Input**: industry, keywords, target region
- **Output**: market size, trends, SWOT, key players, opportunities

### Agent 2: Competitor Analysis
- **Input**: market report + competitor URLs/names
- **Output**: competitor comparison table, strengths/weaknesses, gap analysis

### Agent 3: Audience Research
- **Input**: market report + competitor data
- **Output**: 3-5 buyer personas, pain points, buying journey, best channels

### Agent 4: Copywriter (Ad Copies)
- **Input**: audience personas + market insights
- **Output**: Facebook ads, Google ads, email sequences, social posts (multiple variants)

### Agent 5: Landing Page (Lead Gen)
- **Input**: all previous outputs combined
- **Output**: complete HTML/CSS/JS landing page with lead capture form

## Database Tables (Supabase SQL)
- **users**: id, email, name, subscription_tier, stripe_customer_id, credits_remaining
- **projects**: id, user_id, name, industry, description, status
- **agent_runs**: id, project_id, agent_type, status, input_data (JSONB), output_data (JSONB), tokens_used
- **assets**: id, project_id, agent_run_id, asset_type, title, content (JSONB), html_content
- **subscriptions**: id, user_id, stripe_subscription_id, plan, status, period_start, period_end

## Subscription Tiers
- **Free**: 1 project, 3 runs/mo, only Market Research agent
- **Starter ($29/mo)**: 5 projects, 30 runs/mo, agents 1-3
- **Pro ($79/mo)**: 20 projects, 100 runs/mo, all 5 agents, export
- **Agency ($199/mo)**: unlimited projects, 500 runs/mo, all agents, API, white-label, team

## Environment Variables Needed
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```
