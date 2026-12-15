export interface BlogPost {
  slug: string;
  date: string;
  category: { zh: string; en: string };
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  body: { zh: string[]; en: string[] };
}

// 新文章加在这里：复制一篇改 slug/日期/标题/正文即可，列表页和文章页自动生成。
export const posts: BlogPost[] = [
  {
    slug: "american-bresse-premium-line",
    date: "2026-12-14",
    category: { zh: "品种介绍", en: "Breed Spotlight" },
    title: {
      zh: "American Bresse：世界公认最好吃的鸡，我们的高端线",
      en: "American Bresse: The World's Finest Eating Chicken, Our Premium Line",
    },
    excerpt: {
      zh: "法国布雷斯血统、白羽蓝脚红冠、肉带大理石纹。为什么它贵，我们为什么要养。",
      en: "French Bresse bloodline, marbled meat, blue legs. Why it commands its price — and why we're raising it.",
    },
    body: {
      zh: [
        "在法国，布雷斯鸡（Poulet de Bresse）是唯一受原产地命名保护（AOC）的鸡，地位相当于香槟之于葡萄酒。它白羽、蓝脚、红冠，正好是法国国旗三色，在法国市场约卖 $48 一磅，高级餐厅一道菜 $300 起。",
        "它好吃的原因在基因：布雷斯鸡能把脂肪沉积进肌肉纤维之间，形成类似和牛的大理石纹，骨细、皮薄、肉嫩、鸡味浓。出栏前约两周，养殖者会用牛奶泡谷物育肥，让大理石纹更明显。",
        "American Bresse 是 2011 年引进美国的布雷斯血统后代，在美国本土繁育。它产量极小——全国只有几千只量级，靠小农场季节性小批量供应，超市里买不到。",
        "我们正在筹备 Step Chicken 高端线：同样的标准，一百万步走满之后再育肥。产量决定了它只能限量开放，先加入等候名单，开放时第一时间通知。",
      ],
      en: [
        "In France, Poulet de Bresse is the only chicken with AOC origin protection — the Champagne of poultry. White feathers, blue legs, red comb: the French flag. It sells for about $48 a pound in France, and $300+ a plate in fine restaurants.",
        "The secret is genetics: Bresse birds marble fat through the muscle, like Wagyu beef, with fine bones, thin skin, and deep chicken flavor. A two-week milk-and-grain finishing period before harvest completes the marbling.",
        "American Bresse descends from birds imported to the US in 2011 and bred here since. Supply is tiny — a few thousand birds nationwide from small seasonal farms. You will not find it in a supermarket.",
        "We're preparing a Step Chicken premium line held to our same standard: the full million steps first, finishing after. Supply will be limited — join the waitlist to hear first.",
      ],
    },
  },
  {
    slug: "why-two-breeds",
    date: "2026-12-14",
    category: { zh: "品种介绍", en: "Breed Spotlight" },
    title: {
      zh: "为什么我们选两种鸡：吃肉型与炖汤型",
      en: "Why Two Breeds: One for Meat, One for Soup",
    },
    excerpt: {
      zh: "白切鸡和老火鸡汤需要的根本不是同一种鸡。Freedom Ranger 管吃肉，芦花鸡管喝汤。",
      en: "White-cut chicken and slow-simmered broth need entirely different birds. Freedom Ranger for meat, Barred Rock for soup.",
    },
    body: {
      zh: [
        "一只鸡不可能同时把白切和炖汤都做到最好。白切、葱油、烤鸡要的是腿肌紧实、肉质弹牙；老火鸡汤要的是超长慢养沉淀的金黄鸡油和胶原蛋白。所以我们一年配 6 只吃肉型 + 6 只炖汤型，隔月交替。",
        "吃肉型选 Freedom Ranger（自由游侠）：天生爱跑爱觅食，正好对上我们一百万步的出栏标准，约 18 周走满。腿肌紧实、鸡味浓，白切、葱油、烤鸡、爆炒、东北铁锅小鸡炖蘑菇都合适。",
        "炖汤型选芦花鸡（Barred Rock）：约 21 周超长慢养，沉淀金黄鸡油与胶原蛋白，久炖不柴、汤色清甜，老火鸡汤和花胶鸡的专鸡。",
        "两个品种还有一个共同点：都好动。走不满一百万步的品种，在我们这里根本养不出来——这也是选种的第一道门槛。",
      ],
      en: [
        "No single bird is best at both white-cut chicken and slow-simmered broth. White-cut and roasting want firm, springy leg muscle; broth wants golden fat and collagen built over a long, slow grow. So membership alternates: 6 meat birds + 6 soup birds a year.",
        "For meat, the Freedom Ranger: bred to roam and forage, which fits our million-step harvest standard at about 18 weeks. Firm legs, deep flavor — white-cut, scallion-oil, roast, stir-fry, or Northeastern iron-pot chicken with mushrooms.",
        "For soup, the Barred Rock: slow-grown about 21 weeks to build golden natural fat and collagen, staying tender through long simmering with a clear, sweet broth.",
        "Both breeds share one trait: they love to move. A breed that won't walk a million steps simply can't be raised our way — that's the first selection criterion.",
      ],
    },
  },
  {
    slug: "million-steps-standard",
    date: "2026-12-14",
    category: { zh: "农场新闻", en: "Farm News" },
    title: {
      zh: "一百万步出栏标准：超市鸡 6 周，我们的鸡走 150 天",
      en: "The Million-Step Standard: 6 Weeks vs. 150 Days",
    },
    excerpt: {
      zh: "每只鸡 3 周龄戴计步脚环，走满一百万步才出栏，步数实时可查、附证书。这是我们和速生鸡的根本区别。",
      en: "Every bird wears a pedometer band from 3 weeks old and is harvested only after 1,000,000 steps — tracked live, certified at harvest.",
    },
    body: {
      zh: [
        "超市里的肉鸡大约 6 周就出栏了。长得快，靠的是品种、饲料和密集养殖，代价是肉质松软、鸡味淡。",
        "我们的标准反过来：每只鸡 3 周龄起佩戴轻量防水计步脚环，在洛杉矶自家农场的草地上自由觅食奔跑，日均约 10,000 步，累计走满 1,000,000 步才出栏，整个散养周期约 150–160 天。",
        "步数不是口号：会员在后台实时看得到自己那只鸡走了多少步，出栏时随箱附带可扫码回放的步数证书。走不够，就不出栏——宁可多养几天。",
        "一期试点只招 30 个家庭，2027 年春季首批交付。养多少卖多少，这是我们能把标准守住的前提。",
      ],
      en: [
        "A supermarket broiler is harvested at about 6 weeks. Fast growth comes from breed, feed, and density — and the cost is soft texture and faint flavor.",
        "Our standard runs the other way: every bird wears a lightweight waterproof pedometer band from three weeks old, roaming our LA-area farm pasture at roughly 10,000 steps a day until it reaches 1,000,000 — a cycle of about 150–160 days.",
        "The count isn't a slogan: members watch their bird's steps live in the dashboard, and every harvest ships with a scannable step certificate. Short of a million, no harvest — we'd rather raise it longer.",
        "Phase 1 is capped at 30 families, with first deliveries in spring 2027. Selling only what we raise is what lets us hold the standard.",
      ],
    },
  },
];
