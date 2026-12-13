-- StepChicken (stepchicken.com) Complete PostgreSQL Schema
-- Run this in Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role VARCHAR(20) DEFAULT 'member', -- 'member' | 'admin'
    referral_code VARCHAR(50) UNIQUE NOT NULL,
    referred_by UUID REFERENCES users(id),
    referral_credits_usd NUMERIC(10, 2) DEFAULT 0.00,
    bonus_birds_earned INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Subscriptions Table (Annual 12-Bird Flock: 6 Meat + 6 Soup)
CREATE TABLE IF NOT EXISTS subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    stripe_session_id VARCHAR(255) UNIQUE,
    stripe_subscription_id VARCHAR(255),
    tier VARCHAR(50) NOT NULL, -- 'super_early_bird' ($539) | 'early_bird' ($569) | 'standard' ($599)
    delivery_preference VARCHAR(50) DEFAULT 'monthly_single', -- 'monthly_single' | 'bimonthly_dual'
    default_fulfillment_method VARCHAR(50) DEFAULT 'cold_chain_48h', -- 'cold_chain_48h' | 'farm_pickup' | 'restaurant_dine_in'
    meat_birds_allocation INT DEFAULT 6, -- Category A: Freedom Ranger / Red Ranger (10-12 wks)
    soup_birds_allocation INT DEFAULT 6, -- Category B: Barred Plymouth Rock / Rhode Island Red (14-18 wks)
    bonus_birds INT DEFAULT 0,
    shipping_address_line1 VARCHAR(255),
    shipping_city VARCHAR(100),
    shipping_state VARCHAR(2) DEFAULT 'CA',
    shipping_zip VARCHAR(10),
    status VARCHAR(50) DEFAULT 'active', -- 'active' | 'paused' | 'cancelled'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Chickens Table (Individual Bird Tracking with BLE 5.0 / LoRa Pedometer Band)
CREATE TABLE IF NOT EXISTS chickens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
    bird_category VARCHAR(20) NOT NULL DEFAULT 'meat', -- 'meat' | 'soup'
    purpose VARCHAR(50) NOT NULL DEFAULT 'roasting', -- 'roasting' | 'white_cut' | 'soup_broth'
    breed VARCHAR(100) NOT NULL, -- 'Freedom Ranger' | 'Barred Plymouth Rock' | 'Rhode Island Red'
    iot_band_id VARCHAR(100) UNIQUE NOT NULL,
    chick_name VARCHAR(100) NOT NULL,
    hatch_date DATE NOT NULL,
    target_harvest_date DATE,
    total_steps INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'active', -- 'nursery' | 'active' | 'ready_for_harvest' | 'harvested' | 'shipped'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. IoT Step Logs Table
CREATE TABLE IF NOT EXISTS iot_step_logs (
    id BIGSERIAL PRIMARY KEY,
    chick_id UUID REFERENCES chickens(id) ON DELETE CASCADE,
    step_delta INT NOT NULL,
    battery_level NUMERIC(5,2),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    gateway_id VARCHAR(100) NOT NULL
);

-- 5. Fulfillment Orders Table (48h Cold Chain, Pickup + 12 Eggs, or Restaurant Dine-In Cooking)
CREATE TABLE IF NOT EXISTS fulfillment_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id UUID REFERENCES subscriptions(id) ON DELETE CASCADE,
    chick_id UUID REFERENCES chickens(id),
    scheduled_ship_date DATE NOT NULL,
    fulfillment_method VARCHAR(50) DEFAULT 'cold_chain_48h', -- 'cold_chain_48h' | 'farm_pickup' | 'restaurant_dine_in'
    pickup_location VARCHAR(150),
    free_eggs_included INT DEFAULT 0, -- 12 eggs when farm_pickup
    restaurant_partner_name VARCHAR(100), -- e.g., '羊村全羊馆 (Lamb Villa)'
    cooking_dish_style VARCHAR(100), -- 'white_cut' | 'scallion_oil' | 'maw_chicken_soup' | 'medicinal_soup'
    cooking_fee_usd NUMERIC(6,2) DEFAULT 0.00, -- $18.00 - $28.00
    carrier VARCHAR(50) DEFAULT 'UPS',
    tracking_number VARCHAR(255),
    fulfillment_status VARCHAR(50) DEFAULT 'pending', -- 'pending' | 'harvested' | 'packed' | 'shipped' | 'delivered'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Christmas & Holiday Gift Cards Table
CREATE TABLE IF NOT EXISTS gift_cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(32) NOT NULL UNIQUE, -- GIFT-XXXX-XXXX
    card_tier VARCHAR(32) NOT NULL, -- 'HOLIDAY_TASTER' ($169) | 'HALF_YEAR' ($319) | 'ANNUAL_VIP' ($549)
    delivery_type VARCHAR(16) NOT NULL, -- 'PHYSICAL_BOX' | 'DIGITAL_EMAIL'
    initial_birds_count INT NOT NULL,
    remaining_birds_count INT NOT NULL,
    purchaser_email VARCHAR(255) NOT NULL,
    purchaser_name VARCHAR(128),
    stripe_payment_intent_id VARCHAR(255),
    price_paid NUMERIC(10, 2) NOT NULL,
    recipient_name VARCHAR(128),
    recipient_email VARCHAR(255),
    gift_box_shipping_address TEXT,
    gift_message TEXT,
    scheduled_send_at TIMESTAMP WITH TIME ZONE,
    status VARCHAR(32) NOT NULL DEFAULT 'PENDING', -- 'PENDING' (awaiting payment) | 'ISSUED' (paid, redeemable) | 'REDEEMED' | 'EXPIRED' | 'VOID'
    activated_at TIMESTAMP WITH TIME ZONE,
    redeemed_user_id UUID REFERENCES users(id),
    delivery_address_line1 VARCHAR(255),
    delivery_city VARCHAR(64),
    delivery_state VARCHAR(16) DEFAULT 'CA',
    delivery_zip_code VARCHAR(10),
    fulfillment_mode VARCHAR(32) DEFAULT 'COLD_CHAIN', -- 'COLD_CHAIN' | 'PICKUP_EGGS' | 'DINE_IN_COOKING'
    preference_meat_count INT DEFAULT 0,
    preference_soup_count INT DEFAULT 0,
    first_chicken_custom_name VARCHAR(64),
    delivery_start_month VARCHAR(16),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gift_cards_code ON gift_cards(code);
CREATE INDEX IF NOT EXISTS idx_chickens_band ON chickens(iot_band_id);
