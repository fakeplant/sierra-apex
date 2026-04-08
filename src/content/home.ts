export type ServiceCard = {
  title: string
  description: string
  href: string
}

export type ProcessStep = {
  step: string
  title: string
  body: string
}

export const heroTagline = "Your Dedicated Financial Planner in the Sierra Foothills & Beyond"
export const heroHeadline = "Meet Us Where Ambition Reaches Its Peak"
export const heroBody =
  "At Sierra Apex Wealth Advisors, we partner with high-achieving professionals to turn complex financial lives into clear, confident futures."

export const planningIntro = {
  eyebrow: "What we do",
  title: "Planning-First. Peak-Focused.",
  tagline:
    "Your Dedicated Financial Planner in the Sierra Foothills & Beyond",
  lead:
    "At Sierra Apex Wealth Advisors, we partner with high-achieving professionals to turn complex financial lives into clear, confident futures. You've put in the work to reach this altitude — let's make sure your wealth rises with you.",
  description:
    "We believe that true financial guidance starts with a plan, not a product. Every recommendation, strategy, and conversation begins with a deep understanding of where you are, where you want to go, and what it will take to get there. We work with clients in their highest-earning years through retirement, because that's where thoughtful planning has the greatest impact.",
}

export const featuredServices: ServiceCard[] = [
  {
    title: "Portfolio Management",
    description:
      "Portfolios built around your risk tolerance, time horizon, and long-term objectives.",
    href: "/services",
  },
  {
    title: "Retirement Planning",
    description:
      "A plan designed around the life you want to live, whether retirement is years away or just around the corner.",
    href: "/services",
  },
  {
    title: "Risk Management",
    description:
      "Identifying where your financial plan may be vulnerable and putting strategies in place for the unexpected.",
    href: "/services",
  },
  {
    title: "Estate Strategy",
    description:
      "A thoughtful plan for passing wealth to the people and causes closest to your heart.",
    href: "/services",
  },
  {
    title: "Small Business Guidance",
    description:
      "Aligning your personal financial goals with the demands of running a business.",
    href: "/services",
  },
  {
    title: "HNW Client Guidance",
    description:
      "Focused strategies designed to address the challenges that come with substantial assets.",
    href: "/services",
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Review Where You Stand",
    body: "I'll take a thorough look at your finances, goals, and risk tolerance to build a complete understanding of your current situation.",
  },
  {
    step: "02",
    title: "Build Your Strategy",
    body: "Using what we've uncovered, I'll design a customized plan aligned with your objectives, timeline, and the life you are building.",
  },
  {
    step: "03",
    title: "Keep You on Track",
    body: "As your life and goals evolve, I'll provide ongoing oversight and adjustments so your strategy stays aligned with where you're headed.",
  },
]

export const aboutSnippet = {
  eyebrow: "About the firm",
  quote:
    "We don't manage money for the sake of managing money. We plan with purpose in order to make a real impact and form meaningful relationships.",
  attribution: "Jeff Sinclair, Founder & Wealth Advisor",
  bullets: [
    "Planning-First Philosophy: Your plan drives every decision",
    "Focused Clientele: Every client gets real attention",
    "High-Impact Stage: We specialize in the years that matter most",
    "Transparent & Independent: Advice built around your goals",
  ],
}
