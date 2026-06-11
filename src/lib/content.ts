/**
 * Single source of truth for all landing-page copy.
 * Edit values here; sections automatically reflect changes.
 */

export const brand = {
  name: "Hustle with Amin",
  shortName: "HwA",
  domain: "hustlewithamin.com",
  whatsapp: "https://wa.me/923000000000",
  youtube: "https://www.youtube.com/@HustlewithAmin-u9e",
  instagram: "https://instagram.com/hustlewithamin",
  email: "amin@hustlewithamin.com",
};

export const program = {
  name: "Etsy Mastery",
  tagline: "Pakistan's most practical Etsy program",
  duration: "90 days",
  modulesCount: 8,
  totalHours: "32+ hours",
  toolsCount: 14,
  studentsTrained: 1840,
  priceEarly: "PKR 24,500",
  priceFull: "PKR 39,000",
  nextBatch: "Batch 06 — opens January 2027",
  trial: "15-day money-back guarantee",
};

export type NavLink = { label: string; href: string };
export const navLinks: NavLink[] = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "Tools", href: "#tools" },
  { label: "Instructor", href: "#instructor" },
  { label: "Testimonials", href: "#proof" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Etsy Mastery — Batch 06",
  headlineParts: [
    { text: "Etsy", emphasis: "none" as const },
    { text: "won't wait for you", emphasis: "gold" as const },
    { text: "to feel ready.", emphasis: "none" as const },
    { text: "Launch your shop in", emphasis: "none" as const },
    { text: "90 days", emphasis: "coral" as const },
    { text: "—", emphasis: "none" as const },
    { text: "even if you've never sold a thing online.", emphasis: "italic" as const },
  ],
  sub: "A step-by-step Etsy program for Pakistani creators. Build a digital-product shop, get your first dollar sales, and turn one good listing into a real online income.",
  primaryCta: { label: "Join Batch 06 — Early Bird", href: "#enroll" },
  secondaryCta: { label: "Watch a free lesson", href: brand.youtube },
  stats: [
    { label: "Modules", value: "8" },
    { label: "Hours of class", value: "32+" },
    { label: "Tools mastered", value: "14" },
    { label: "Students inside", value: "1,840+" },
  ],
};

export const socialProof = {
  count: "1,840",
  caption: "Pakistanis already learning inside the community",
  avatars: [
    "/avatars/student-1.jpg",
    "/avatars/student-2.jpg",
    "/avatars/student-3.jpg",
    "/avatars/student-4.jpg",
    "/avatars/student-5.jpg",
    "/avatars/student-6.jpg",
  ],
};

export const problem = {
  eyebrow: "The honest truth",
  headline: "Most people will keep watching Etsy videos forever.",
  body: [
    "You've watched the 'How I made $10K on Etsy' videos. You've bookmarked 19 of them. Aur Etsy shop abhi tak khali hai.",
    "Yeh galti aapki nahi hai. Free content sirf curiosity peda karta hai — system nahi deta. Aap har video se ek naya idea pakar lete hain, phir agle din wahi confusion.",
  ],
  formula: {
    oldLabel: "Old formula",
    oldText: "Free videos dekho → Bohat saara notes lo → Doubt karo → Kabhi shop launch hi na ho",
    newLabel: "New formula",
    newText: "Ek proven roadmap follow karo → 30 din mein shop live → 90 din mein paid orders",
  },
  closing:
    "Etsy par har din 500+ Pakistani shops khulti hain. Sirf woh chalti hain jin ke peeche structure hota hai. Yahi structure aap ko Hustle with Amin ke andar milta hai.",
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};
export const testimonials: Testimonial[] = [
  {
    name: "Hira Z.",
    role: "Graphic designer, Lahore",
    quote:
      "90 din mein meri Etsy shop par 41 sales ho gaye. Pehle main sirf YouTube dekhti thi. Ab har raat orders ki notification se sotī hoon.",
    rating: 5,
  },
  {
    name: "Bilal A.",
    role: "Final-year student, Karachi",
    quote:
      "I joined to make pocket money. By module 5 I crossed my father's monthly salary. Roadmap is the difference. Amin bhai ka system kaam karta hai.",
    rating: 5,
  },
  {
    name: "Sana K.",
    role: "Stay-at-home mom, Islamabad",
    quote:
      "Maine kabhi computer pe shop nahi banai thi. Module 2 ke baad meri pehli listing live thi. Pehle hafte 3 sales. Mera khud ka paisa, ghar baith ke.",
    rating: 5,
  },
  {
    name: "Daniyal R.",
    role: "Freelancer, Faisalabad",
    quote:
      "Fiverr par 4 saal struggle kiya. 4 mahine Etsy par ne wahi income di. Recurring sales is a different game. Wish I started in 2024.",
    rating: 5,
  },
  {
    name: "Mahnoor F.",
    role: "University student, Multan",
    quote:
      "Amin's community alone is worth the price. Daily wins, daily fixes. Akeli nahi feel hoti — sab ek hi journey mein hain.",
    rating: 5,
  },
  {
    name: "Usman T.",
    role: "Job-holder, Rawalpindi",
    quote:
      "Office ke baad 2 ghante. That's it. 6 hafte mein Etsy se itna kama liya jitna overtime se nahi hua. The system is honest about effort.",
    rating: 5,
  },
];

export const skills = {
  eyebrow: "What you'll actually learn",
  headline: "Skills that move money — not just slides.",
  sub: "By the end of 90 days you'll be operating a real Etsy business, not collecting screenshots.",
  items: [
    { title: "Niche selection", body: "Pick a product category Etsy is actively buying — without competing with the US giants." },
    { title: "Digital product creation", body: "Design printables, planners, wall-art and templates using free tools." },
    { title: "Etsy SEO", body: "Title, tags, attributes — exactly what Etsy's 2026 algorithm rewards." },
    { title: "Listing photography", body: "Mockups that convert browsers into buyers, even from a phone." },
    { title: "Pricing & profit math", body: "Set USD prices that beat fees, ads, and still leave PKR income." },
    { title: "Etsy Ads", body: "$1/day ad systems to compound sales without burning a budget." },
    { title: "Customer & reviews", body: "Templates that turn one-time buyers into 5-star repeat customers." },
    { title: "Payouts to Pakistan", body: "Get paid via Payoneer, Wise and the legal routes that actually work in 2026." },
  ],
};

export const instructor = {
  eyebrow: "Your instructor",
  name: "Amin",
  handle: "@HustlewithAmin",
  intro:
    "Hi, I'm Amin. I've been quietly running Etsy shops since 2022 — and over the last three years I've helped 1,800+ Pakistanis open theirs.",
  body: [
    "I am not the loudest guru on YouTube. I'm the guy whose students DM me at 2am with their first $4 sale screenshot.",
    "My own shops do mid five-figures USD a year. Nothing crazy — but it's real, it's recurring, and it runs from a laptop in Pakistan. That's the model I teach.",
    "Inside this program I show you the exact niches, the exact tools, the exact USD pricing, and the exact mistakes I made so you don't repeat them.",
  ],
  stats: [
    { label: "Years on Etsy", value: "4+" },
    { label: "Students trained", value: "1,840" },
    { label: "YouTube subs", value: "Growing daily" },
    { label: "Shops launched", value: "1,200+" },
  ],
  socials: [
    { label: "YouTube", href: brand.youtube },
    { label: "Instagram", href: brand.instagram },
    { label: "Email", href: `mailto:${brand.email}` },
  ],
};

export const tools = {
  eyebrow: "Your Etsy stack",
  headline: "Every tool you'll touch — already inside the program.",
  list: [
    "Etsy Seller Hub",
    "Canva Pro",
    "ChatGPT",
    "Midjourney",
    "Photopea",
    "EverBee",
    "eRank",
    "Sale Samurai",
    "Placeit",
    "Printful",
    "Gumroad (backup)",
    "Wise",
    "Payoneer",
    "Notion",
  ],
};

export type Module = {
  index: string;
  title: string;
  summary: string;
  lessons: string[];
};
export const curriculum = {
  eyebrow: "The 8-module roadmap",
  headline: "From 'I have no idea' to 'I have buyers'.",
  modules: [
    {
      index: "01",
      title: "Mindset & market reality",
      summary: "Why Etsy works for Pakistanis in 2026, and the 4 myths to drop on day one.",
      lessons: [
        "The Pakistani-creator advantage on Etsy",
        "What actually sells in 2026 (live data)",
        "Time, money and effort: what you really need",
        "Your 90-day milestone tracker",
      ],
    },
    {
      index: "02",
      title: "Niche selection that wins",
      summary: "Find a corner of Etsy you can own — without fighting the US giants.",
      lessons: [
        "The 3-filter niche method",
        "Live niche audits (8 examples)",
        "Sub-niche discovery using EverBee",
        "Picking your first product category",
      ],
    },
    {
      index: "03",
      title: "Designing digital products",
      summary: "Make printables, planners, wall art and templates — all in free tools.",
      lessons: [
        "Canva mastery for sellers",
        "Photopea for advanced edits",
        "ChatGPT + Midjourney for ideation",
        "Building your first 10 listings",
      ],
    },
    {
      index: "04",
      title: "Etsy SEO in 2026",
      summary: "The exact title, tag and attribute formula Etsy's algorithm rewards now.",
      lessons: [
        "Keyword research with eRank",
        "Title formula that ranks",
        "Tags, attributes & categories",
        "Refreshing old listings for new traffic",
      ],
    },
    {
      index: "05",
      title: "Listings that convert",
      summary: "Photos, mockups, descriptions and pricing that turn views into orders.",
      lessons: [
        "Mockup systems with Placeit",
        "Description templates that sell",
        "USD pricing math (fees + profit)",
        "Trust signals & policies",
      ],
    },
    {
      index: "06",
      title: "Your first 90 sales",
      summary: "From listing live to first $1,000 — including ads, off-Etsy traffic and reviews.",
      lessons: [
        "Etsy Ads at $1/day",
        "Pinterest free-traffic loop",
        "Review-request templates",
        "Handling refunds without panic",
      ],
    },
    {
      index: "07",
      title: "Payouts & legal in Pakistan",
      summary: "Get paid in USD, into a Pakistani account, without losing sleep.",
      lessons: [
        "Payoneer setup walk-through",
        "Wise alternatives",
        "Tax basics for Pakistani sellers",
        "Withdrawing and converting safely",
      ],
    },
    {
      index: "08",
      title: "Scale: shop 2, shop 3, freedom",
      summary: "Once shop 1 is paying, this is how you compound without burnout.",
      lessons: [
        "Building shop systems (you're the CEO now)",
        "Hiring a VA in Pakistan",
        "Cross-platform: Gumroad + Creative Market",
        "Your 12-month income plan",
      ],
    },
  ] as Module[],
  bonus: [
    "Bonus 1: Live niche-audit recordings",
    "Bonus 2: 200+ ready Canva mockup templates",
    "Bonus 3: Private community (Discord + WhatsApp)",
    "Bonus 4: Monthly Q&A calls with Amin",
  ],
};

export const earnings = {
  eyebrow: "What this can actually pay for",
  headline: "An Etsy shop won't make you a billionaire. It can change your life.",
  intro:
    "Let's keep it honest. We don't promise Lambos. We do see students hit real numbers — enough to reshape what they say yes to.",
  outcomes: [
    "Pay your own university fee without asking ammi-abbu",
    "Send PKR 80,000 home every month",
    "Stop saying no to friends because of budget",
    "Quit the 9-to-9 you tolerate but don't love",
    "Save in dollars while everyone around you loses to inflation",
    "Sleep at night knowing income is recurring, not one-shot",
  ],
};

export const twoChoices = {
  eyebrow: "Two paths from here",
  headline: "Honest decision time.",
  choice1: {
    badge: "Path A — Keep where you are",
    points: [
      "Keep watching free Etsy videos",
      "Keep 'researching' your niche for 6 more months",
      "Keep wondering if it works for Pakistanis",
      "Watch others launch and scale",
      "Same bank balance next December",
    ],
  },
  choice2: {
    badge: "Path B — Take 90 days seriously",
    points: [
      "Pick a niche by end of week 1",
      "Launch your first listings by week 3",
      "First sale by week 6",
      "Recurring income system by day 90",
      "Look back in 12 months proud of yourself",
    ],
    cta: { label: "Yes — enroll in Batch 06", href: "#enroll" },
    soft: { label: "Watch a free lesson first", href: brand.youtube },
  },
};

export type Faq = { q: string; a: string };
export const faqs: Faq[] = [
  {
    q: "I have zero design / tech background. Will this work for me?",
    a: "Yes. Module 1 assumes you've never opened Canva. Half our students are non-designers — teachers, students, housewives, job-holders. The tools we use are free and beginner-friendly.",
  },
  {
    q: "Do I need a laptop? Can I do this on mobile?",
    a: "A laptop helps a lot, but it's not mandatory for the first 6 weeks. You can build your first listings on a decent Android phone. By module 5 most students invest in a basic laptop from their first earnings.",
  },
  {
    q: "How much money do I need to start?",
    a: "Etsy charges ~$0.20 per listing and a small commission per sale. Realistic startup budget: PKR 8,000–12,000 for first 30 listings + tools. We share the exact breakdown inside module 1.",
  },
  {
    q: "Will Etsy let me sell from Pakistan?",
    a: "Yes — Etsy accepts Pakistani sellers. Inside module 7 we walk you through Payoneer / Wise setup so payouts land in your Pakistani bank in USD.",
  },
  {
    q: "Can I pay in installments?",
    a: "Yes — 2 monthly installments available. Click 'Enroll' and pick the installment option at checkout.",
  },
  {
    q: "What if I can't keep up with the live classes?",
    a: "Everything is recorded. You get lifetime access. Most students go through the program in their own time over evenings and weekends.",
  },
  {
    q: "What's the refund policy?",
    a: "15-day no-questions money-back guarantee. Go through module 1 and 2. If it's not for you, we refund — no awkward email exchange.",
  },
];

export const footer = {
  tagline: "Built in Pakistan. Selling to the world.",
  address: "Hustle with Amin — Online program, taught from Lahore.",
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refunds", href: "/refunds" },
    { label: "Contact", href: `mailto:${brand.email}` },
  ],
};
