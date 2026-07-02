"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import profilePhoto from "@/data/srinath.jpg";
import { profile } from "@/data/profile";
import { trackResumeDownload } from "@/lib/analytics/client";
import { cn } from "@/lib/utils";

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const contactLinkClass =
  "inline-flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm transition-all hover:border-emerald-500/40 hover:bg-zinc-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-800 dark:hover:text-emerald-400 dark:focus-visible:ring-offset-zinc-950";

interface ButtonLinkProps {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
  download?: string;
  onClick?: () => void;
}

function ButtonLink({ href, variant, children, download, onClick }: ButtonLinkProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  const className = cn(
    "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
    variant === "primary"
      ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
      : "border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-50 dark:hover:border-zinc-600 dark:hover:bg-zinc-800",
  );

  if (isExternal || download) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        {...(download ? { download } : {})}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Hero() {
  const phoneHref = `tel:${profile.phone.replace(/\s/g, "")}`;

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-1/2 right-0 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative shrink-0"
          >
            <div className="relative h-40 w-40 overflow-hidden rounded-2xl border-2 border-emerald-500/30 bg-zinc-200 shadow-lg shadow-emerald-500/10 dark:bg-zinc-900 sm:h-48 sm:w-48">
              <Image
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 640px) 160px, 192px"
                className="object-cover"
              />
            </div>
          </motion.div>

          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <motion.p
              custom={0.1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-3 text-sm font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400"
            >
              {profile.title}
            </motion.p>

            <motion.h1
              custom={0.15}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              custom={0.2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 flex items-center gap-2 text-zinc-600 dark:text-zinc-400"
            >
              <MapPin className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
              <span className="text-sm">{profile.location}</span>
            </motion.div>

            <motion.div
              custom={0.25}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              {/* <ButtonLink href={`mailto:${profile.email}`} variant="primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get in touch
              </ButtonLink> */}
              <ButtonLink
                href={profile.resumePath}
                variant="secondary"
                download="Srinath-Resume.pdf"
                onClick={trackResumeDownload}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download resume
              </ButtonLink>
            </motion.div>

            <motion.address
              custom={0.3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex w-full max-w-md flex-col gap-3 not-italic"
            >
              <a href={`mailto:${profile.email}`} className={contactLinkClass}>
                <Mail className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                <span className="text-zinc-700 dark:text-zinc-300">{profile.email}</span>
              </a>
              <a href={phoneHref} className={contactLinkClass}>
                <Phone className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                <span className="text-zinc-700 dark:text-zinc-300">{profile.phone}</span>
              </a>
              <a
                href={profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkClass}
              >
                <LinkedInIcon />
                <span className="text-zinc-700 dark:text-zinc-300">LinkedIn profile</span>
              </a>
            </motion.address>
          </div>
        </div>
      </div>
    </section>
  );
}
