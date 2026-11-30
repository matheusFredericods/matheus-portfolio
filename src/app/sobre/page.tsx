"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../translations";

export default function AboutPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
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

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.25,
      },
    },
  };

  const viewport = {
    once: true,
    amount: 0.2,
  };

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <div className="mx-auto max-w-6xl px-6 pt-32">
        {/* ABOUT ME */}
        <section className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 md:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <h1 className="text-5xl font-normal uppercase leading-none md:text-7xl">
              {t.aboutPage.title}
            </h1>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="mb-5 text-2xl font-medium leading-snug md:text-3xl"
            >
              {t.aboutPage.intro}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-sm leading-relaxed text-text-secondary md:text-base"
            >
              {t.about.fullDescription}
            </motion.p>
          </motion.div>
        </section>

        {/* MY CAPABILITIES */}
        <section className="grid grid-cols-1 gap-10 border-b border-border-divider py-16 md:grid-cols-2 md:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <h2 className="text-4xl font-normal uppercase leading-none md:text-5xl">
              {t.aboutPage.capabilitiesTitle}
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="mb-7 text-sm leading-relaxed text-text-secondary"
            >
              {t.aboutPage.capabilitiesDescription}
            </motion.p>

            <motion.div className="flex flex-wrap gap-3" variants={stagger}>
              {t.aboutPage.skills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={fadeUp}
                  className="rounded-full border border-border-divider px-6 py-3 text-xs uppercase text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* MY EXPERIENCE */}
        <section className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 md:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <h2 className="text-4xl font-normal uppercase leading-none md:text-5xl">
              {t.aboutPage.experienceTitle}
            </h2>
          </motion.div>

          <motion.div
            className="space-y-12"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={stagger}
          >
            {/* PREDATOR */}
            <motion.article variants={fadeUp}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row">
                <h3 className="text-xl font-medium">
                  {t.aboutPage.predatorRole}
                </h3>

                <span className="text-sm text-text-secondary">
                  {t.aboutPage.predatorPeriod}
                </span>
              </div>

              <p className="mt-2 text-sm text-primary">
                Predator Sports & Health
              </p>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {t.aboutPage.predatorDescription}
              </p>
            </motion.article>

            {/* LACREI */}
            <motion.article variants={fadeUp}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row">
                <h3 className="text-xl font-medium">
                  {t.aboutPage.lacreiRole}
                </h3>

                <span className="text-sm text-text-secondary">
                  {t.aboutPage.lacreiPeriod}
                </span>
              </div>

              <p className="mt-2 text-sm text-primary">Lacrei Saúde</p>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {t.aboutPage.lacreiDescription}
              </p>
            </motion.article>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
