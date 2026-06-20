"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { education } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Section";

export function Education() {
  return (
    <Section
      id="education"
      ariaLabelledBy="education-heading"
      className="border-t border-zinc-200 bg-zinc-100/50 dark:border-zinc-800/60 dark:bg-zinc-900/20"
    >
      <SectionHeading
        id="education-heading"
        title="Education"
        subtitle="Academic foundation in advanced computer science."
      />

      <div className="space-y-6">
        {education.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative overflow-hidden rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-emerald-500/5"
            />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                >
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                    {item.institution}, {item.location}
                  </p>
                  <time
                    dateTime={`${item.startYear}/${item.endYear}`}
                    className="mt-2 block text-sm text-zinc-500"
                  >
                    {item.startYear} – {item.endYear}
                  </time>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-400">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  {item.distinction}
                </span>
                <p className="text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
                  {item.grade}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <h4 className="mb-3 text-sm font-medium uppercase tracking-wider text-zinc-500">
                Key achievements
              </h4>
              <ul className="space-y-2" role="list">
                {item.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-emerald-500"
                    />
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
