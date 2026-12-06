export type Lang = "en" | "zh";

export const copy = {
  en: {
    brand: "StepChicken",
    tagline: "100,000 Steps to Your Table",
    nav: {
      promise: "Our Promise",
      breeds: "Meat & Soup",
      pricing: "Founding 500",
      gift: "Holiday Gift Card",
      dashboard: "My Flock",
      redeem: "Redeem Gift",
    },
    hero: {
      badge: "Phase 1 Founding Cohort • Limited to 500 Members in California",
      title: "100,000 Steps to Your Table. Not One Step Less.",
      subtitle:
        "California's first IoT step-verified heritage chicken subscription. 12 pasture-raised birds a year (6 Roasting Meat Birds + 6 Slow-Simmering Soup Birds), delivered via 48-hour cold chain, farm pickup (+12 free pasture eggs), or chef-cooked dine-in at our partner restaurants.",
      ctaPrimary: "Claim Founding Share — From $539/yr",
      ctaGift: "Buy Holiday Gift Card 🎄",
      counterTitle: "Live Pasture Pedometer Feed",
      meatTab: "Roasting Meat (Freedom Ranger)",
      soupTab: "Slow-Simmering Soup (Barred Rock)",
      verifiedLabel: "BLE 5.0 / LoRa Leg-Band Verified",
    },
    howItWorks: {
      title: "From Chick to Doorstep: 100% Data-Verified",
      subtitle: "No vague 'free-range' labels. Every bird wears a lightweight waterproof pedometer band until it hits 100,000 steps.",
      steps: [
        {
          title: "1. Reserve Your 12-Bird Flock",
          desc: "Lock in 6 tender Meat Birds + 6 collagen-rich Soup Birds, harvested on a monthly rolling schedule.",
        },
        {
          title: "2. Track 100,000 Steps Live",
          desc: "At 3 weeks old, your chick gets a smart leg-band. Watch daily steps & pasture updates in your dashboard.",
        },
        {
          title: "3. Step-Certified Harvest",
          desc: "Only harvested after reaching 100,000 steps, accompanied by a QR-verified 100k-Step Certificate.",
        },
        {
          title: "4. Three Flexible Ways to Enjoy",
          desc: "48-hr CA cold-chain delivery, local pickup (+12 free pasture eggs), or chef dine-in cooking.",
        },
      ],
    },
    breeds: {
      title: "Two Distinct Heritage Breeds for Two Culinary Traditions",
      subtitle: "12 chickens per year, thoughtfully balanced between tender roasting/poaching birds and deep-flavored broth hens.",
      meat: {
        badge: "6 Birds / Year • Category A: Meat",
        name: "Freedom Ranger / Red Ranger",
        cycle: "10–12 Weeks • 100,000+ Steps",
        desc: "Bred for active outdoor foraging. Firm, juicy muscle texture with rich natural poultry flavor—ideal for Cantonese poached chicken (白切鸡), roasting, and stir-fry.",
        tags: ["Juicy & Tender", "Roasting & White-Cut", "Organic Feed + Fresh Greens"],
      },
      soup: {
        badge: "6 Birds / Year • Category B: Broth & Soup",
        name: "Barred Plymouth Rock / Rhode Island Red",
        cycle: "14–18 Weeks • 100,000+ Steps",
        desc: "Slow-grown up to 18 weeks to build dense collagen, golden natural fat, and deep umami—crafted specifically for slow-simmered broths and nourishing soups.",
        tags: ["High Collagen", "Golden Broth", "14–18 Wk Slow-Grown"],
      },
    },
    fulfillment: {
      title: "Three Ways to Enjoy Every Monthly Bird",
      subtitle: "Switch your preference anytime in your member portal before harvest.",
      options: [
        {
          badge: "California Statewide",
          title: "48-Hour Cold-Chain Delivery",
          desc: "Harvested Tuesday, packed with double heavy-duty gel packs & insulated liners, delivered chilled (0–4°C) to your CA doorstep within 48 hours.",
          perk: "Included in Membership",
        },
        {
          badge: "Best Value Bonus",
          title: "Farm & Hub Pickup (+12 Free Eggs)",
          desc: "Pick up fresh at our SoCal farm or weekend community drop-off hubs in LA, Rowland Heights, Irvine, or Bay Area.",
          perk: "FREE 1 Dozen (12) Pasture Eggs Every Pickup",
        },
        {
          badge: "Zero Kitchen Hassle",
          title: "Restaurant Dine-In Chef Cooking",
          desc: "Book a table at our partner restaurants (including Lamb Villa 羊村全羊馆). Our chefs prepare your bird fresh—pay only a transparent cooking fee.",
          perk: "Pay Only $18–$28 Cooking Fee",
        },
      ],
    },
    pricing: {
      title: "Phase 1 Founding Adopter Tiers (Limit 500 Shares)",
      subtitle: "Join our initial 500-member California pilot cohort before we scale to 5,000 members. 100% Satisfaction Guarantee.",
      tiers: [
        {
          id: "super_early_bird",
          name: "Super Early Bird",
          price: 539,
          original: 599,
          spots: "34 / 100 Spots Left",
          featured: false,
          perks: [
            "12 Step-Verified Birds (6 Meat + 6 Soup)",
            "+1 FREE Bonus Bird (13 Birds Total)",
            "48h CA Cold Chain / Pickup (+12 Eggs) / Dine-In",
            "Lifetime VIP Farm Tour Pass",
          ],
        },
        {
          id: "early_bird",
          name: "Early Bird Founding",
          price: 569,
          original: 599,
          spots: "112 / 200 Spots Left",
          featured: true,
          perks: [
            "12 Step-Verified Birds (6 Meat + 6 Soup)",
            "Priority 48h Cold-Chain Packaging Included",
            "48h CA Cold Chain / Pickup (+12 Eggs) / Dine-In",
            "Custom Chick Naming & Digital Certificates",
          ],
        },
        {
          id: "standard",
          name: "Standard Founding",
          price: 599,
          original: 599,
          spots: "185 / 200 Spots Left",
          featured: false,
          perks: [
            "12 Step-Verified Birds (6 Meat + 6 Soup)",
            "Custom Meat / Soup Ratio Option",
            "48h CA Cold Chain / Pickup (+12 Eggs) / Dine-In",
            "Give $40, Get $40 Referral Access",
          ],
        },
      ],
      cta: "Reserve Founding Share",
      guarantee: "Zero-Risk Guarantee: Not thrilled with your first chicken? Get a full prorated refund on all remaining birds.",
    },
  },
  zh: {
    brand: "StepChicken",
    tagline: "十万步直达餐桌，少一步都不出栏",
    nav: {
      promise: "核心理念",
      breeds: "6吃肉+6炖汤",
      pricing: "一期500席位",
      gift: "圣诞礼品卡",
      dashboard: "我的鸡场",
      redeem: "礼品卡兑换",
    },
    hero: {
      badge: "一期创始认领计划 • 加州限量招募 500 名会员",
      title: "每一步都清晰可见：十万步验证散养走地鸡",
      subtitle:
        "加州首个物联网（IoT）计步验证走地鸡年度认领计划。全年 12 只鸡（固定标配：6 只鲜嫩吃肉型 + 6 只老火炖汤型），支持全加州 48 小时冷链直送、上门自提免费送 12 颗土鸡蛋，更可预约合作餐厅大厨现做堂食（仅收加工费）！",
      ctaPrimary: "抢订一期创始席位 — $539/年起",
      ctaGift: "购买圣诞礼品卡 🎄",
      counterTitle: "牧场脚环实时步数监控",
      meatTab: "吃肉型 (Freedom Ranger)",
      soupTab: "炖汤型 (芦花鸡 / 罗德岛红)",
      verifiedLabel: "BLE 5.0 / LoRa 可调节智能脚环实时采集",
    },
    howItWorks: {
      title: "从鸡苗到餐桌：100% 真实步数可追溯",
      subtitle: "拒绝虚假“散养”标签。每只鸡3周龄起佩戴防水计步脚环，未走满 100,000 步绝不出栏。",
      steps: [
        {
          title: "1. 认领全年 12 只双品类配额",
          desc: "锁定 6 只吃肉型 + 6 只炖汤型，按月滚动孵化出栏，每月新鲜送达不囤冰箱。",
        },
        {
          title: "2. 佩戴脚环“云养鸡”追踪",
          desc: "登录会员中心实时查看步数进度、牧场投喂有机菜叶视频，还能给小鸡起名。",
        },
        {
          title: "3. 达标屠宰与十万步证书",
          desc: "走满十万步后按检疫标准屠宰排酸，随箱附带扫码可回放轨迹的《十万步运动证书》。",
        },
        {
          title: "4. 三种灵活方式自由享用",
          desc: "加州 48h 冷链直达、自提送 12 颗土鸡蛋，或到合作餐厅由大厨现做堂食。",
        },
      ],
    },
    breeds: {
      title: "专鸡专用：6 只吃肉型 + 6 只炖汤型科学配比",
      subtitle: "告别单一速生肉鸡，根据不同烹饪场景精选两大传统慢生优质鸡种。",
      meat: {
        badge: "全年 6 只 • A 类吃肉型",
        name: "自由游侠 / 红游侠 (Freedom Ranger)",
        cycle: "10–12 周慢养 • 累计 100,000+ 步",
        desc: "户外觅食与奔跑能力极强，腿肌紧实、肉质鲜嫩弹牙且鸡味浓郁，专为广式白切鸡、葱油鸡、烤制与生炒设计。",
        tags: ["肉质鲜嫩弹牙", "白切 / 烤鸡 / 爆炒", "有机饲料 + 新鲜菜叶"],
      },
      soup: {
        badge: "全年 6 只 • B 类炖汤型",
        name: "芦花鸡 / 罗德岛红鸡 (Barred Rock)",
        cycle: "14–18 周超长慢养 • 累计 100,000+ 步",
        desc: "长达 14–18 周自然慢养，沉淀丰厚天然金黄鸡油与丰富胶原蛋白，久炖不柴、汤色金黄清甜，专为花胶鸡汤与老火滋补炖品打造。",
        tags: ["高胶原蛋白", "金黄醇厚鸡汤", "14–18周老火慢炖"],
      },
    },
    fulfillment: {
      title: "三种履约方式，每月随时自由切换",
      subtitle: "在每月出栏前，您都可以在会员后台一键选择当月最方便的享用方式。",
      options: [
        {
          badge: "加州全境覆盖",
          title: "48 小时冷链直送到家",
          desc: "周二检疫屠宰排酸、周三双重重型冰袋+加厚保温箱发出，48 小时内全程 0–4°C 冰鲜送达全加州家门口。",
          perk: "全年会员已包含",
        },
        {
          badge: "超值自提福利",
          title: "上门自提（每次送 12 颗土鸡蛋）",
          desc: "前往南加州牧场或洛杉矶、罗兰岗、尔湾及湾区周末定点自提站取货，新鲜零等待。",
          perk: "每次自提免费送 12 颗散养土鸡蛋",
        },
        {
          badge: "免下厨大厨现做",
          title: "合作餐厅代加工堂食（仅收加工费）",
          desc: "不想在家杀切炖煮？一键预约合作餐厅（含羊村全羊馆等），主厨现做白切鸡或花胶鸡汤，到店仅付透明加工费。",
          perk: "仅收 $18–$28/只 代加工费",
        },
      ],
    },
    pricing: {
      title: "一期创始认领者套餐（限量 500 名）",
      subtitle: "首批招募 500 名创始会员跑通全链路服务，随后拓展至 5,000 人。享首只不满意退余款保障。",
      tiers: [
        {
          id: "super_early_bird",
          name: "超级早鸟档",
          price: 539,
          original: 599,
          spots: "仅剩 34 / 100 席位",
          featured: false,
          perks: [
            "全年 12 只十万步走地鸡（6吃肉+6炖汤）",
            "额外免费加送 1 只（共 13 只）",
            "支持 48h冷链 / 自提送12蛋 / 餐厅代加工",
            "终身 VIP 农场参观通行证",
          ],
        },
        {
          id: "early_bird",
          name: "早鸟创始档",
          price: 569,
          original: 599,
          spots: "仅剩 112 / 200 席位",
          featured: true,
          perks: [
            "全年 12 只十万步走地鸡（6吃肉+6炖汤）",
            "免费升级 48h 优先冷链保温箱配送",
            "支持 48h冷链 / 自提送12蛋 / 餐厅代加工",
            "专属鸡苗命名权与《十万步电子证书》",
          ],
        },
        {
          id: "standard",
          name: "标准创始档",
          price: 599,
          original: 599,
          spots: "剩余 185 / 200 席位",
          featured: false,
          perks: [
            "全年 12 只十万步走地鸡（6吃肉+6炖汤）",
            "支持自定义吃肉/炖汤比例",
            "支持 48h冷链 / 自提送12蛋 / 餐厅代加工",
            "享老带新 Give $40, Get $40 返现资格",
          ],
        },
      ],
      cta: "立即锁定创始席位",
      guarantee: "零风险承诺：收到第一只鸡品尝后如不满意，扣除单只成本后其余未发货配额无条件全额退款。",
    },
  },
};
