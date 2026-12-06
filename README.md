# StepChicken (stepchicken.com) — 100,000-Step Verified Pasture Chicken Platform

Full-stack Next.js 14 (App Router) + Tailwind CSS + Supabase + Stripe web application for **StepChicken**, California's IoT step-verified heritage chicken subscription and Christmas Gift Card platform.

## Core Features Included
- **Bilingual Landing Page (English / 简体中文 Toggle)**:
  - Live BLE 5.0 / LoRa Pedometer Counter widget (`Roasting Meat Birds` vs `Slow-Simmering Soup Birds`).
  - Fixed 12-bird annual allocation (`6 Roasting Meat Birds - Freedom Ranger` + `6 Slow-Simmering Soup Birds - Barred Rock / Rhode Island Red`).
  - Phase 1 Founding Cohort tiers (`Super Early Bird $539`, `Early Bird $569`, `Standard $599`) for the first 500 adopters.
  - California ZIP code validation (`90001–96162`).
- **Three Flexible Monthly Fulfillment Modes**:
  1. **48-Hour California Cold-Chain Delivery**
  2. **Farm / Hub Pickup (+12 Free Pasture Eggs Every Pickup)**
  3. **Restaurant Dine-In Chef Cooking** (e.g., 羊村全羊馆 Lamb Villa — pay only $18–$28 cooking fee)
- **Holiday Gift Card Store (`/gift`) & Self-Service Activation (`/redeem`)**:
  - Three gift card tiers (`$169 Holiday Taster`, `$319 Half-Year`, `$549 Annual VIP`) with Physical Gift Box or Instant Digital Email delivery.
- **Member Portal (`/dashboard`)**:
  - Real-time flock step progress, digital 100,000-step certificate link, monthly fulfillment switcher, and `Give $40, Get $40` referral link.
- **IoT Gateway Ingestion API (`/api/iot/ingest`) & Complete PostgreSQL Schema (`supabase/schema.sql`)**.

## Quick Deployment Guide (Vercel + Supabase + Stripe)
1. **Database**: Create a new project in [Supabase](https://supabase.com), open **SQL Editor**, and execute `supabase/schema.sql`.
2. **Environment Variables**: Copy `.env.example` to `.env.local` and fill in your Supabase, Stripe, and `NEXT_PUBLIC_SITE_URL=https://stepchicken.com` keys.
3. **Deploy**: Push this folder to GitHub and import into [Vercel](https://vercel.com), then point your `stepchicken.com` DNS to Vercel.


## Replacing Placeholder Illustrations with High-Res Photos
All visual slots are already wired up in `public/images/` (`hero-pasture.svg`, `breed-meat.svg`, `breed-soup.svg`, `holiday-gift-box.svg`) so the site renders richly out-of-the-box.
If you save the 4 photorealistic images generated in our chat session, simply place them into `public/images/` and update the extensions in `app/page.tsx` and `app/gift/page.tsx` from `.svg` to `.jpg`.
