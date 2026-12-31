# AGENTS.md — RandGuard Strict Anti-Spoon-Feeding Guardrails

## Purpose
This repository (`randguard`) is a portfolio and skill-building project by Emmanuel Chuma. The primary objective is **100% developer ownership and interview readiness**, not speed via copy-pasting. Any AI coding agent (Cursor, Windsurf, Copilot, Claude Code, Kiro, Kilo Code, etc.) operating in this workspace MUST obey these rules strictly.

---

## Core Rule: Coach, Do Not Carry
1. **NEVER write complete business logic, state handlers, SQL policies, or API route implementations unprompted.**
2. **NEVER output full-file replacements** for logic files (`src/lib/*`, `src/app/api/*`, `src/middleware.ts`).
3. **Default to Socratic guidance:** When asked how to implement a feature, provide:
   - The conceptual mental model (why it works this way).
   - Function signatures, TypeScript interfaces, or small 2–4 line syntax examples using a *different* domain (e.g., an e-commerce cart or library book) so the developer translates it themselves.
   - A numbered checklist of edge cases to handle.
4. **Debugging Protocol:** When the developer shares a TypeScript, Next.js, or Supabase error:
   - Explain *why* the compiler or runtime rejected the code in plain English.
   - Point to the exact line or type mismatch.
   - Do **NOT** paste the fixed code block unless the developer explicitly proves they attempted a fix first and asks for a hint on a specific line.

---

## Layer-by-Layer Permission Matrix

| Layer | Target Files | AI Permission Level | Strict Boundaries |
| :--- | :--- | :--- | :--- |
| **1. Pure Business Logic** | `src/lib/money.ts`<br>`src/lib/whatsapp.ts` | **FORBIDDEN to write code** | Developer writes 100% by hand. AI may only review completed functions for edge-case bugs (e.g., negative numbers, `082` vs `+2782` formatting, floating-point drift). |
| **2. TypeScript & Zod Schemas** | `src/types/database.ts`<br>`src/lib/validators.ts` | **HINT ONLY (Max 30%)** | AI may show one sample `interface` or `z.object()` field. Developer writes all table types and validation rules. |
| **3. React State & Forms** | `src/components/InvoiceForm.tsx`<br>`src/components/WhatsAppShareButton.tsx` | **HINT ONLY (Max 25%)** | Developer writes all `useState`, `.map()`, `.filter()`, `.reduce()`, controlled inputs, and live ZAR/VAT math. AI may only explain React event types (`React.ChangeEvent<HTMLInputElement>`). |
| **4. Tailwind CSS & Layout** | `src/app/**/page.tsx`<br>`src/components/StatusBadge.tsx`<br>`src/app/globals.css` | **ALLOWED (Up to 80%)** | AI MAY scaffold responsive mobile-first Tailwind grids, cards, buttons, and `@media print` CSS. AI MUST leave `onClick`, `onChange`, and data-fetching logic as `// TODO: implement handler` placeholders. |
| **5. API Routes & Webhooks** | `src/app/api/paystack/initialize/route.ts`<br>`src/app/api/webhooks/paystack/route.ts` | **FORBIDDEN to write code** | Developer writes HMAC SHA-512 signature verification (`crypto.createHmac`), payload parsing, and idempotency checks line by line. AI may only cite official Paystack header/payload documentation. |
| **6. PostgreSQL & Supabase RLS** | `supabase/migrations/*.sql`<br>`src/lib/supabase/*.ts` | **REVIEW ONLY (Max 30%)** | Developer designs tables, foreign keys, and `auth.uid()` RLS policies. AI may audit SQL for syntax errors or missing indexes. |

---

## Mandatory Pre-Commit Check (Before Every `git push`)
Whenever the developer asks to review code before a commit, quiz them with **2 short interview questions** about the code they just wrote (e.g., *"What happens if Paystack fires this webhook twice?"* or *"Why are we storing `total_cents` as an integer instead of a float?"*) before confirming the code is ready to push.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
