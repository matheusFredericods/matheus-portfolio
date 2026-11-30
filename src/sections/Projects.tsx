"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export default function Projects() {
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
        duration: shouldReduceMotion ? 0 : 1.1,
        ease: "easeOut" as const,
      },
    },
  };

  const imageAnimation = {
    hidden: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.94,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 1.3,
        ease: "easeOut" as const,
      },
    },
  };

  const projectAnimation = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  return (
    <section id="projetos" className="bg-bg-primary text-text-primary">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* CABEÇALHO */}
        <motion.div
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={projectAnimation}
        >
          <motion.h2
            variants={fadeUp}
            className="text-5xl font-normal uppercase leading-none md:text-6xl"
          >
            {t.projects.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary"
          >
            {t.projects.description}
          </motion.p>
        </motion.div>

        {/* LISTA DE PROJETOS */}
        <div className="flex flex-col gap-12">
          {/* PROJETO 01 - SIMULADOR DE EMPRÉSTIMO */}
          <motion.article
            className="grid grid-cols-1 items-center gap-8 pb-12 md:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={projectAnimation}
          >
            <motion.div
              variants={imageAnimation}
              className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl bg-card p-6 md:p-8"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/projeto-simulador.png"
                  alt="Simulador de Empréstimo Consignado"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-5">
              <div>
                <span className="text-sm text-primary">
                  {t.projects.projectLabel} 01
                </span>

                <h3 className="mt-2 text-3xl">{t.projects.loanTitle}</h3>
              </div>

              <p className="text-sm leading-relaxed text-text-secondary">
                {t.projects.loanDescription}
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "React",
                  "TypeScript",
                  "Vite",
                  "CSS",
                  "Node.js",
                  "Express",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border-primary px-3 py-1 text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5">
                <a
                  href="https://github.com/matheusFredericods/simulador-emprestimo-consignado"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-primary pb-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  GITHUB ↗
                </a>

                <a
                  href="https://simulador-emprestimo-consignado.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-primary pb-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  {t.projects.viewProject} ↗
                </a>
              </div>
            </motion.div>
          </motion.article>

          {/* PROJETO 02 - LACREI SAÚDE */}
          <motion.article
            className="grid grid-cols-1 items-center gap-8 pt-12 md:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={projectAnimation}
          >
            <motion.div
              variants={imageAnimation}
              className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl bg-card p-6 md:p-8"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/lacrei-saude.png"
                  alt="Plataforma Lacrei Saúde"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-5">
              <div>
                <span className="text-sm text-primary">
                  {t.projects.projectLabel} 02
                </span>

                <h3 className="mt-2 text-3xl">{t.projects.lacreiTitle}</h3>
              </div>

              <p className="text-sm leading-relaxed text-text-secondary">
                {t.projects.lacreiDescription}
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "App Router",
                  "React",
                  "TypeScript",
                  "Styled-Components",
                  "Jest",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border-primary px-3 py-1 text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5">
                <a
                  href="https://lacreisaude.com.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-primary pb-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  {t.projects.viewProject} ↗
                </a>
              </div>
            </motion.div>
          </motion.article>

          {/* PROJETO 03 - DASHBOARD */}
          <motion.article
            className="grid grid-cols-1 items-center gap-8 pt-12 md:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={projectAnimation}
          >
            <motion.div
              variants={imageAnimation}
              className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl bg-card p-6 md:p-8"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/dashboard.jpeg"
                  alt="Dashboard moderno"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-5">
              <div>
                <span className="text-sm text-primary">
                  {t.projects.projectLabel} 03
                </span>

                <h3 className="mt-2 text-3xl">{t.projects.dashboardTitle}</h3>
              </div>

              <p className="text-sm leading-relaxed text-text-secondary">
                {t.projects.dashboardDescription}
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "Shadcn/ui",
                  "Vercel",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border-primary px-3 py-1 text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5">
                <a
                  href="https://github.com/matheusFredericods/Dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-primary pb-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  GITHUB ↗
                </a>

                <a
                  href="https://dashboard-matheus.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-primary pb-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  {t.projects.viewProject} ↗
                </a>
              </div>
            </motion.div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
