import type { ComponentProps } from "react";

export type ChartVariant =
  | "growth"
  | "pie"
  | "bars"
  | "area"
  | "scatter"
  | "steps"
  | "ring"
  | "candlestick"
  | "radar"
  | "treemap"
  | "streamgraph"
  | "bubble"
  | "gauge"
  | "heatmap"
  | "grouped"
  | "ripple";

export type ServiceItem = {
  title: string;
  chart: ChartVariant;
  summary: string;
  highlights: string[];
  detail: string;
};

export const servicesIntro = {
  eyebrow: "How I help",
  headline: "Comprehensive Guidance for Every Leg of the Climb",
  description:
    "Financial planning isn't a single event — it's an ongoing process that evolves as your life does. I offer an integrated suite of services designed to work together, so every part of your financial life is accounted for, aligned, and optimized.",
};

export const serviceCategories = {
  eyebrow: "My solutions",
  headline: "A Full Range of Services, Individually Tailored",
  description:
    "Your financial life doesn't fit neatly into a single category, and your plan shouldn't either. Here's a closer look at how I help across every area that matters.",
};

export const primaryServices: ServiceItem[] = [
  {
    title: "Portfolio Management",
    chart: "pie",
    summary:
      "Portfolios built around your risk tolerance, time horizon, and long-term objectives — adjusted as your life evolves.",
    highlights: [
      "Disciplined asset allocation & diversification reviews",
      "Research-driven adjustments, not headline reactions",
      "Performance tracking aligned to your goals",
    ],
    detail:
      "The goal is a portfolio that works with purpose — not one that keeps you up at night.",
  },
  {
    title: "Retirement Planning",
    chart: "streamgraph",
    summary:
      "A plan designed around the life you want to live, whether retirement is years away or just around the corner.",
    highlights: [
      "Income projections factoring inflation & taxes",
      "Social Security timing optimization",
      "Ongoing plan refinement as life changes",
    ],
    detail: "This is a plan that gets revisited and refined — not filed away.",
  },
  {
    title: "Risk Management",
    chart: "radar",
    summary:
      "Identifying where your financial plan may be vulnerable and putting strategies in place for the unexpected.",
    highlights: [
      "Comprehensive exposure analysis",
      "Layered protection strategies",
      "Career change & health event planning",
    ],
    detail:
      "Risk isn't limited to market swings — it includes the kind of disruptions that don't show up on a chart.",
  },
];

export const secondaryServices: ServiceItem[] = [
  {
    title: "Estate Strategy",
    chart: "treemap",
    summary:
      "A thoughtful plan for passing wealth to the people and causes closest to your heart.",
    highlights: [
      "Coordination with your legal team",
      "Tax-efficient wealth transfer",
      "Alignment of financial plan with personal intentions",
    ],
    detail:
      "Estate planning requires more than paperwork — it requires careful coordination between your financial plan, tax considerations, and personal intentions.",
  },
  {
    title: "Life Insurance",
    chart: "grouped",
    summary:
      "Evaluating coverage options to determine what makes sense for your family and your broader strategy.",
    highlights: [
      "Term, whole, and universal life analysis",
      "Income replacement & obligation coverage",
      "Integration with broader financial plan",
    ],
    detail:
      "The right policy isn't about checking a box — it's about making sure your plan holds together when it matters most.",
  },
  {
    title: "HNW Client Guidance",
    chart: "gauge",
    summary:
      "Focused strategies designed to address the challenges that come with substantial assets.",
    highlights: [
      "Tax-efficient positioning",
      "Concentrated holdings management",
      "Multi-generational planning",
    ],
    detail:
      "Strategies designed for the general population often fall short when wealth becomes significant.",
  },
  {
    title: "Small Business Guidance",
    chart: "steps",
    summary:
      "Aligning your personal financial goals with the demands of running a business.",
    highlights: [
      "Succession planning coordination",
      "Retirement contribution optimization",
      "Liability management framework",
    ],
    detail:
      "Your business is likely one of your most significant assets — your personal plan should reflect that.",
  },
  {
    title: "Extended Care Strategies",
    chart: "area",
    summary:
      "Exploring strategies now so long-term care costs don't disrupt your plan.",
    highlights: [
      "Insurance products & hybrid options",
      "Savings-based approaches",
      "Early planning for maximum flexibility",
    ],
    detail:
      "Extended care is one of the largest and least predictable expenses families face. Addressing it early gives you more options.",
  },
  {
    title: "Cash Flow Analysis",
    chart: "bars",
    summary:
      "Understanding your income and spending as the foundation of every good plan.",
    highlights: [
      "Pattern identification & efficiency gains",
      "Goal-directed money allocation",
      "Optimization across your full financial picture",
    ],
    detail:
      "When cash flow is optimized, every other piece of your plan works harder.",
  },
  {
    title: "Social Security",
    chart: "growth",
    summary:
      "Evaluating your options and making a claiming decision that fits your broader retirement plan.",
    highlights: [
      "Multi-scenario modeling",
      "Health & lifestyle factor analysis",
      "Income source coordination",
    ],
    detail:
      "The difference between claiming early, on time, or delaying can meaningfully affect your income over time.",
  },
  {
    title: "Education Strategies",
    chart: "bubble",
    summary:
      "Strategies that fit your education funding goals without sidelining other priorities.",
    highlights: [
      "529 plans & Coverdell accounts",
      "Custodial & trust-based options",
      "Tax treatment comparison",
    ],
    detail:
      "I help you weigh those choices against your full financial picture so nothing gets overlooked.",
  },
  {
    title: "Charitable Giving",
    chart: "ripple",
    summary:
      "Tax-smart approaches that align with your values and the causes you care about.",
    highlights: [
      "Donor-advised funds",
      "Qualified charitable distributions",
      "Appreciated asset gifting strategies",
    ],
    detail:
      "I help structure your generosity so it's as efficient as it is meaningful.",
  },
  {
    title: "Debt Management",
    chart: "scatter",
    summary:
      "A clear strategy to manage debt while keeping your broader goals on track.",
    highlights: [
      "Liability cost analysis",
      "Strategic payoff prioritization",
      "Integration with overall financial position",
    ],
    detail:
      "Managing debt well isn't just about paying it off — it's about knowing how to handle it strategically.",
  },
  {
    title: "Special Needs Trust",
    chart: "ring",
    summary:
      "Careful, personalized planning for families navigating special needs.",
    highlights: [
      "Government benefit eligibility preservation",
      "Supplemental support structuring",
      "Long-term sustainability planning",
    ],
    detail:
      "I work with your legal team to make sure the financial strategy behind the trust is sound, sustainable, and aligned with your family's wishes.",
  },
  {
    title: "Financial Education",
    chart: "heatmap",
    summary:
      "Ongoing resources and conversations to keep you confident in your direction.",
    highlights: [
      "Clear explanations of strategy and rationale",
      "Evolving market & tax code updates",
      "Stronger partnership through understanding",
    ],
    detail: "The more informed you are, the stronger our partnership becomes.",
  },
];
