"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Portrait from "@/assets/images/reihan.jpg";
import SectionHeading from "@/components/ui/SectionHeading";

const facts = [
  {
    label: "Education",
    value:
      "B.CompSc, Universitas Pendidikan Indonesia · GPA 3.90/4.00, cum laude",
  },
  { label: "Languages", value: "English (fluent), Indonesian (native)" },
  {
    label: "Location",
    value: "Bandung, Indonesia (UTC+7) · remote worldwide or open to relocation",
  },
  {
    label: "Open to",
    value: "Full-time roles (remote or relocation), contract, and freelance",
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="container mx-auto py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-primary-300/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src={Portrait}
              alt="Reihan Manzis on a rooftop at sunset"
              placeholder="blur"
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="aspect-[4/5] h-auto w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm backdrop-blur-md">
              <span className="font-medium">Reihan Manzis</span>
              <span className="text-white/70">Indonesia · UTC+7</span>
            </figcaption>
          </div>
        </motion.figure>

        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="About" title="A bit about me" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-5 text-lg leading-relaxed text-white/70"
          >
            <p>
              I&apos;m a Software Engineer II at{" "}
              <strong className="text-white">Synergy Financial Advisers</strong>
              , a Singapore fintech, working remotely on a 9,000-file Next.js
              super app. I own our tenant application, built 86% of a new admin
              console, set up 200+ Statsig feature gates, and led our 170-file
              migration to Better Auth alongside 3,050+ code reviews.
            </p>
            <p>
              Outside my day job, I&apos;m a Top Rated engineer on Upwork
              (100% Job Success, 1,000+ hours) and lead engineer on{" "}
              <strong className="text-white">GoTypical</strong>, taking the
              founder&apos;s concept from first screen to a live product with
              Stripe billing, Algolia search, and 420+ pages. Earlier, I built
              client apps in Next.js and NestJS at{" "}
              <strong className="text-white">FolkaTech</strong> and shipped
              front-end projects during internships at{" "}
              <strong className="text-white">Telkom Indonesia</strong> and{" "}
              <strong className="text-white">Telkomsel</strong>.
            </p>
            <p>
              I build with AI agents every day while keeping engineering
              judgment in the loop. Every project has a living knowledge base of
              its architecture, patterns, rules, and past decisions, and every
              change goes through review and tests before it ships.
            </p>
            <p>
              Next, I want to join a high-bar product engineering team working on
              ambitious software at scale, remotely or by relocating abroad.
            </p>
          </motion.div>

          <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-ink p-5">
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-white/85">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
