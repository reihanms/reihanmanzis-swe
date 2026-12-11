"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

import SynergyLogo from "@/assets/company/synergy.png";
import FolkaTechLogo from "@/assets/company/folkatech.png";
import TelkomLogo from "@/assets/company/telkom.png";
import TelkomselLogo from "@/assets/company/telkomsel.png";

const experienceData = [
  {
    role: "Software Engineer II",
    company: "Synergy Financial Advisers Ltd",
    date: "Jul 2024 – Present",
    location: "Singapore · Remote",
    website: "synergy.com.sg",
    description: (
      <p>
        Core engineer on a 9,000-file multi-tenant Next.js super app (47 of 52
        modules) and DRI for the tenant application, shipping 200 fixes across
        both apps in the last 12 months. Built 86% of a new Next.js admin
        console with passkey and 2FA sign-in, RBAC, audit logs, and a Docker
        and GitHub Actions pipeline deploying in under 2 minutes. <br /> <br />
        Set up Statsig across both apps (200+ feature gates for A/B experiments
        and staged rollouts), authored 75 shared components imported by 996
        files, and led AI-assisted refactors under my review including Tailwind
        CSS 3 to 4 across 1,123 files and a 7,553-line MVVM and React Query
        rebuild from zero to 121 unit tests. Led our 170-file NextAuth to
        Better Auth migration, reviewed 3,050+ teammate pull requests, and
        onboarded two frontend engineers.
      </p>
    ),
    skills: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Statsig",
      "Better Auth",
      "Docker",
      "GitHub Actions",
      "Design Systems",
      "Unit Testing",
    ],
    logo: SynergyLogo,
  },
  {
    role: "Freelance Full-Stack Engineer",
    company: "Upwork",
    date: "Aug 2025 – Present",
    location: "Remote",
    description: (
      <p>
        Top Rated engineer with 100% Job Success and 1,000+ hours delivered for
        international clients. <br /> <br />
        Lead engineer on GoTypical, turning the founder&apos;s concept into a
        live Next.js 16 and Prisma platform with 420+ programmatic SEO pages,
        Stripe subscriptions built for exactly-once webhooks, Algolia search,
        and a Vercel release pipeline. Raised technical SEO health from 94 to
        100 and cut crawl errors from 166 to 2 in ten weeks.
      </p>
    ),
    skills: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Algolia",
      "Vercel",
      "Product Design",
    ],
  },
  {
    role: "Full Stack Engineer",
    company: "FolkaTech",
    date: "Oct 2023 – Jul 2024",
    location: "Bandung, Indonesia",
    website: "folkatech.com",
    description: (
      <p>
        Delivered full-stack web apps and landing pages for agency clients using
        Next.js, React, and Vue on the front end and NestJS and Laravel APIs on
        PostgreSQL and MySQL. <br /> <br />
        Translated client briefs into shipped features under tight Agile sprint
        deadlines and led production debugging to keep client apps running
        smoothly.
      </p>
    ),
    skills: [
      "Next.js",
      "React",
      "Vue",
      "NestJS",
      "Laravel",
      "TypeScript",
      "PostgreSQL",
      "MySQL",
    ],
    logo: FolkaTechLogo,
  },
  {
    role: "Front-End Developer Intern",
    company: "Telkom Indonesia",
    date: "Feb – Jun 2023",
    location: "Bandung, Indonesia",
    website: "digitalamoeba.id",
    description: (
      <p>
        Front-end intern at Digital Amoeba, Telkom Indonesia&apos;s corporate
        innovation lab, working in an Agile Scrum team. <br /> <br />
        Built the lab&apos;s new landing page in Next.js and Framer Motion, and
        developed the front end of Ideabox, a multitenant idea platform for
        TelkomGroup.
      </p>
    ),
    skills: [
      "Next.js",
      "React",
      "Framer Motion",
      "Laravel",
      "React Bootstrap",
      "Agile Scrum",
    ],
    logo: TelkomLogo,
  },
  {
    role: "Software Developer Intern",
    company: "Telkomsel",
    date: "Aug – Dec 2022",
    location: "Jakarta, Indonesia",
    website: "telkomsel.com",
    description: (
      <p>
        Software development intern in Telkomsel&apos;s IT Directorate.{" "}
        <br /> <br />
        Built I-Recruitment, Telkomsel&apos;s recruitment portal, with Next.js,
        NestJS, and MySQL, alongside a coaching and counseling web app built
        with Yii2 and PostgreSQL.
      </p>
    ),

    skills: ["Next.js", "NestJS", "React", "Yii2", "MySQL", "PostgreSQL"],
    logo: TelkomselLogo,
  },
];

export default function ProfessionalExperiences() {
  return (
    <section
      id="experience"
      className="container mx-auto flex flex-col gap-12 py-24"
    >
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        description="3+ years of production software engineering across Singapore fintech, global freelance builds, and Indonesian tech."
      />

      <ol className="relative flex flex-col">
        <span className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-primary-200/60 via-white/10 to-transparent md:left-[calc(12rem+7px)]" />
        {experienceData.map((exp, index) => (
          <motion.li
            key={`${exp.company}-${exp.role}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
            className="relative grid gap-3 pb-12 pl-10 last:pb-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10 md:pl-0"
          >
            <span
              className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 md:left-48 ${
                exp.date.includes("Present")
                  ? "border-primary-200 bg-primary-200 shadow-[0_0_0_6px_rgba(80,204,96,0.15)]"
                  : "border-white/30 bg-ink"
              }`}
            />
            <p className="font-mono text-sm text-white/50 md:pt-0.5">
              {exp.date}
            </p>
            <div className="flex flex-col gap-4 md:pl-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold md:text-2xl">
                    {exp.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/55">
                    {exp.website ? (
                      <a
                        href={`https://${exp.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary-100 hover:underline"
                      >
                        {exp.company} <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="text-primary-100">{exp.company}</span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} /> {exp.location}
                    </span>
                  </div>
                </div>
                {exp.logo && (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </span>
                )}
              </div>
              <div className="max-w-3xl leading-relaxed text-white/65">
                {exp.description}
              </div>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
