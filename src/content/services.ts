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
  description: string;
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
    description:
      "Your portfolio is built around your risk tolerance, time horizon, and long-term objectives — then adjusted as your life evolves. I focus on disciplined asset allocation and research-driven adjustments rather than reacting to headlines. The goal is a portfolio that works with purpose and keeps your performance aligned with the goals that matter most to you.",
  },
  {
    title: "Retirement Planning",
    chart: "streamgraph",
    description:
      "Whether retirement is years away or just around the corner, I design a plan around the life you actually want to live. That includes income projections factoring in inflation and taxes, Social Security timing optimization, and ongoing refinement as your circumstances change. This is a plan that gets revisited regularly — not filed away.",
  },
  {
    title: "Risk Management",
    chart: "radar",
    description:
      "Risk isn't limited to market swings — it includes career changes, health events, and disruptions that don't show up on a chart. I conduct a comprehensive exposure analysis and build layered protection strategies tailored to your situation. The result is a financial plan that holds up even when the unexpected happens.",
  },
];

export const secondaryServices: ServiceItem[] = [
  {
    title: "Estate Strategy",
    chart: "treemap",
    description:
      "Estate planning requires more than paperwork — it requires careful coordination between your financial plan, tax considerations, and personal intentions. I work alongside your legal team to build a tax-efficient wealth transfer strategy aligned with the people and causes you care about most.",
  },
  {
    title: "Life Insurance",
    chart: "grouped",
    description:
      "The right policy isn't about checking a box — it's about making sure your plan holds together when it matters most. I evaluate term, whole, and universal life options to determine what fits your family, your income replacement needs, and your broader financial strategy.",
  },
  {
    title: "HNW Client Guidance",
    chart: "gauge",
    description:
      "Strategies designed for the general population often fall short when wealth becomes significant. I provide focused guidance on tax-efficient positioning, concentrated holdings management, and multi-generational planning tailored to the unique challenges that come with substantial assets.",
  },
  {
    title: "Small Business Guidance",
    chart: "steps",
    description:
      "Your business is likely one of your most significant assets — your personal plan should reflect that. I help align succession planning, retirement contributions, and liability management so your personal and business finances work together rather than against each other.",
  },
  {
    title: "Extended Care Strategies",
    chart: "area",
    description:
      "Extended care is one of the largest and least predictable expenses families face. I explore insurance products, hybrid options, and savings-based approaches early so long-term care costs don't disrupt your broader plan. Addressing it now gives you maximum flexibility later.",
  },
  {
    title: "Cash Flow Analysis",
    chart: "bars",
    description:
      "Understanding your income and spending is the foundation of every good financial plan. I identify patterns, find efficiency gains, and direct money toward your goals in a way that optimizes your full financial picture. When cash flow is dialed in, every other piece of your plan works harder.",
  },
  {
    title: "Social Security",
    chart: "growth",
    description:
      "The difference between claiming early, on time, or delaying can meaningfully affect your retirement income over decades. I run multi-scenario models that factor in health, lifestyle, and other income sources to help you make a claiming decision that fits your broader plan.",
  },
  {
    title: "Education Strategies",
    chart: "bubble",
    description:
      "From 529 plans and Coverdell accounts to custodial and trust-based options, there are many ways to fund education — each with different tax treatment and trade-offs. I help you weigh those choices against your full financial picture so education funding doesn't sideline your other priorities.",
  },
  {
    title: "Charitable Giving",
    chart: "ripple",
    description:
      "Donor-advised funds, qualified charitable distributions, and appreciated asset gifting are all tools that can make your generosity more tax-efficient. I help structure your giving so it aligns with your values and the causes you care about while maximizing the benefit to you and the recipient.",
  },
  {
    title: "Debt Management",
    chart: "scatter",
    description:
      "Managing debt well isn't just about paying it off — it's about knowing how to handle it strategically within your broader plan. I analyze liability costs, prioritize payoff strategies, and integrate debt management with your overall financial position to keep your goals on track.",
  },
  {
    title: "Special Needs Trust",
    chart: "ring",
    description:
      "Families navigating special needs require careful, personalized planning that preserves government benefit eligibility while providing supplemental support. I work with your legal team to make sure the financial strategy behind the trust is sound, sustainable, and aligned with your family's long-term wishes.",
  },
  {
    title: "Financial Education",
    chart: "heatmap",
    description:
      "I believe the more informed you are, the stronger our partnership becomes. Through clear explanations of strategy, evolving market and tax code updates, and ongoing conversations, I keep you confident in your direction and equipped to make thoughtful decisions alongside me.",
  },
];
