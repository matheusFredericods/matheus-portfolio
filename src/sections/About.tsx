"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

const MotionLink = motion.create(Link);

export default function About() {
  const { language } = useLanguage();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 1.2,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="sobre"
      className="border-y border-border-primary bg-bg-primary text-text-primary"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* TÍTULO */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2 className="text-5xl font-normal uppercase leading-none md:text-6xl">
              {t.about.title}
            </h2>
          </motion.div>

          {/* CONTEÚDO */}
          <motion.div
            className="flex flex-col gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.3,
                },
              },
            }}
          >
            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed text-text-primary md:text-xl"
            >
              {t.about.description}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-sm leading-relaxed text-text-secondary"
            >
              {t.about.fullDescription}
            </motion.p>

            {/* LINK */}
            <MotionLink
              variants={fadeUp}
              href="/sobre"
              className="mt-2 w-fit border-b border-primary pb-1 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              {t.about.readMore} ↗
            </MotionLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
