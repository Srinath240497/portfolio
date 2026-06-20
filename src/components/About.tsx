"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Section";

export function About() {
  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        title="About"
        subtitle="Building scalable systems across FinTech, Logistics, and Data Analytics."
      />
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{profile.biography}</p>
      </motion.article>
    </Section>
  );
}
