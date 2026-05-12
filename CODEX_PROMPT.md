# Build Task: discord-raid-detector

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: discord-raid-detector
HEADLINE: Detect and prevent Discord server raids
WHAT: Monitors join patterns, message velocity, and user behavior to automatically detect coordinated server attacks
WHY: Discord communities get destroyed by coordinated raids with little advance warning
WHO PAYS: Discord server owners, community managers, gaming clans
NICHE: discord-security
PRICE: $$12/mo

ARCHITECTURE SPEC:
A Next.js web app that connects to Discord via bot API to monitor server activity in real-time. Uses WebSocket connections to track join patterns, message velocity, and suspicious behavior, then sends alerts to server admins when raid patterns are detected.

PLANNED FILES:
- pages/api/discord/webhook.js
- pages/api/discord/bot-setup.js
- pages/api/alerts/send.js
- pages/api/auth/discord.js
- pages/api/payments/webhook.js
- components/Dashboard.js
- components/ServerSelector.js
- components/AlertSettings.js
- components/RaidDetectionChart.js
- lib/discord-bot.js
- lib/raid-detector.js
- lib/alert-system.js
- lib/subscription-manager.js

DEPENDENCIES: next, tailwindcss, discord.js, next-auth, @lemonsqueezy/lemonsqueezy.js, recharts, socket.io, prisma, @prisma/client, nodemailer, date-fns

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/discord-raid-detector
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e1a19-01e9-78a2-a811-530ddcf59a58
--------
user
# Build Task: discord-raid-detector

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: discord-raid-detector
HEADLINE: Detect and prev
Please fix the above errors and regenerate.