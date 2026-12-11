"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Cloud,
  CreditCard,
  Layers,
  LayoutTemplate,
  PenTool,
  ShieldCheck,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface Expertise {
  icon: React.ReactNode;
  title: string;
  description: string;
  proof: string;
  tools: string[];
  steps?: string[];
  className?: string;
}

const expertise: Expertise[] = [
  {
    icon: <Bot size={22} />,
    title: "AI-native development",
    description:
      "I build with AI agents every day while keeping engineering judgment in the loop. Every project has a living knowledge base of architecture, patterns, rules, and past decisions, and every change passes code review, tests, and build checks before it ships.",
    proof:
      "GoTypical shipped end to end · 1,123-file Tailwind upgrade and MVVM refactors at Synergy",
    tools: [
      "AI agents",
      "Claude Code",
      "Project knowledge bases",
      "Review gates",
    ],
    steps: ["Project context", "Build with agents", "Review & test", "Ship"],
    className: "md:col-span-2 border-primary-200/30 bg-primary-500/40",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Auth & security",
    description:
      "Passwordless and multi-factor sign-in that holds up under external security audits. Built passkey (WebAuthn), QR-code login, and 2FA, led a 170-file migration to Better Auth, and hardened apps with token revocation, HSTS, CSP, and CSRF checks.",
    proof: "Synergy · CS thesis on Next.js security against the OWASP Top 10",
    tools: ["Better Auth", "Passkey", "OAuth", "2FA", "OWASP"],
  },
  {
    icon: <LayoutTemplate size={22} />,
    title: "Front-end architecture & experimentation",
    description:
      "Large-scale React and Next.js interfaces built for rapid iteration. Authored 75 shared components imported across 996 files, rolled out design tokens over 1,051 files, and set up 200+ Statsig feature gates for staged rollouts and A/B tests.",
    proof: "Synergy's 9,000-file super app · GoTypical",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "TanStack Query",
      "Statsig",
      "Tailwind CSS",
    ],
  },
  {
    icon: <Layers size={22} />,
    title: "Back end & data",
    description:
      "APIs, server actions, and relational data models built to hold up under multi-tenant workflows and production traffic.",
    proof: "GoTypical · Folkatech client builds · Telkomsel I-Recruitment",
    tools: ["NestJS", "Node.js", "Prisma", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    icon: <CreditCard size={22} />,
    title: "Payments, search & realtime",
    description:
      "Stripe subscriptions engineered for out-of-order and duplicate webhooks with daily reconciliation, instant Algolia search, and realtime messaging.",
    proof: "GoTypical Premium, ⌘K search, and direct messages",
    tools: ["Stripe", "Algolia", "Pusher", "Supabase"],
  },
  {
    icon: <Cloud size={22} />,
    title: "Cloud, CI/CD & testing",
    description:
      "Versioned release pipelines, containerised deploys under 2 minutes, daily backups with tested restore drills, unit testing, and error monitoring.",
    proof:
      "GoTypical on Vercel · Synergy admin console Docker + GitHub Actions",
    tools: ["Vercel", "Docker", "GitHub Actions", "Unit testing", "Sentry"],
  },
  {
    icon: <PenTool size={22} />,
    title: "Product & UI design",
    description:
      "Taking a rough concept from first layout to a cohesive design system and live product, balancing visual polish with maintainable components and Storybook documentation.",
    proof: "GoTypical's design system and app · Synergy dark mode & Storybook",
    tools: ["Design systems", "Storybook", "UI design", "Product thinking"],
    className: "md:col-span-2",
  },
];

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="container mx-auto flex flex-col gap-12 py-24"
    >
      <SectionHeading
        eyebrow="Expertise"
        title="What I bring to a team"
        description="The work I do most, and where you can see it."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {expertise.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
              delay: (index % 3) * 0.08,
            }}
            className={cn(
              "group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary-200/40 md:p-8",
              item.className
            )}
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary-300/0 blur-3xl transition-colors duration-500 group-hover:bg-primary-300/20" />
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary-200/30 bg-primary-500/60 text-primary-100">
              {item.icon}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold md:text-2xl">
                {item.title}
              </h3>
              <p className="leading-relaxed text-white/60">
                {item.description}
              </p>
            </div>
            {item.steps && (
              <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/80">
                {item.steps.map((step, i, all) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="rounded-full border border-primary-200/40 bg-primary-400/30 px-3 py-1">
                      {step}
                    </span>
                    {i < all.length - 1 && (
                      <ArrowRight size={14} className="text-primary-100/60" />
                    )}
                  </li>
                ))}
              </ol>
            )}
            <p className="font-mono text-xs leading-relaxed text-primary-100/80">
              ↳ {item.proof}
            </p>
            <div className="mt-auto flex flex-wrap gap-2">
              {item.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
