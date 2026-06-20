"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Section";
import { cn, formatExperienceRange } from "@/lib/utils";
import { parseHighlight } from "@/lib/parseHighlight";

export function Experience() {
  return (
    <Section
      id="experience"
      ariaLabelledBy="experience-heading"
      className="relative border-t border-zinc-200 bg-zinc-100/50 dark:border-zinc-800/60 dark:bg-zinc-900/20"
    >
      <SectionHeading
        id="experience-heading"
        title="Experience"
        subtitle="Seven years of shipping production-grade software across global teams."
      />

      <ol className="relative space-y-0">
        <div
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/60 via-zinc-700 to-transparent sm:left-5"
        />

        {experience.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="relative pb-12 pl-10 sm:pl-14"
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-full border bg-white dark:bg-zinc-950 sm:left-1",
                index === 0
                  ? "border-emerald-500/50 text-emerald-400"
                  : "border-zinc-700 text-zinc-500",
              )}
            >
              <Briefcase className="h-4 w-4" />
            </div>

            <article className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/60">
              <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-emerald-600 dark:text-emerald-400">
                    {item.company}
                    {item.location ? (
                      <span className="text-zinc-500"> · {item.location}</span>
                    ) : null}
                  </p>
                </div>
                <time
                  dateTime={`${item.startDate}/${item.endDate}`}
                  className="shrink-0 text-sm font-medium text-zinc-500 dark:text-zinc-500"
                >
                  {formatExperienceRange(item.startDate, item.endDate)}
                </time>
              </header>

              <ul className="mt-5 space-y-3" role="list">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                    />
                    <span>{parseHighlight(highlight)}</span>
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
