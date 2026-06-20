"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Section";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <Section id="skills" ariaLabelledBy="skills-heading">
      <SectionHeading
        id="skills-heading"
        title="Technical Skills"
        subtitle="A full-stack toolkit honed across enterprise and startup environments."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {skillCategories.map((category, categoryIndex) => (
          <motion.article
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: categoryIndex * 0.1 }}
            className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-emerald-500/30 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:bg-zinc-900/50"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {category.label}
            </h3>
            <ul
              className="flex flex-wrap gap-2"
              role="list"
              aria-label={`${category.label} skills`}
            >
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span
                    className={cn(
                      "inline-block rounded-md border border-zinc-200 bg-zinc-100 px-3 py-1.5 text-sm text-zinc-700",
                      "transition-all group-hover:border-zinc-300",
                      "hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-700",
                      "dark:border-zinc-700/80 dark:bg-zinc-800/50 dark:text-zinc-300 dark:group-hover:border-zinc-600 dark:hover:text-emerald-300",
                      "focus-within:ring-2 focus-within:ring-emerald-500",
                    )}
                  >
                    <kbd className="font-sans">{skill}</kbd>
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
