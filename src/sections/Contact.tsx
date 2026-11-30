"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export default function Contact() {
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

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.3,
      },
    },
  };

  return (
    <footer id="contato" className="bg-bg-primary text-text-primary">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* CONTEÚDO */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* TÍTULO */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-5xl uppercase leading-none md:text-6xl"
            >
              {t.contact.title}
            </motion.h2>

            <motion.h3
              variants={fadeUp}
              className="mt-2 text-5xl uppercase leading-none text-primary md:text-6xl"
            >
              {t.contact.subtitle}
            </motion.h3>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-sm text-text-secondary"
            >
              {t.contact.description}
            </motion.p>
          </motion.div>

          {/* INFORMAÇÕES */}
          <motion.div
            className="flex flex-col gap-6 md:items-start md:justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            {/* E-MAIL */}
            <motion.div variants={fadeUp}>
              <span className="text-xs text-text-secondary">
                {t.contact.email}
              </span>

              <a
                href="mailto:matheusfred95@gmail.com"
                className="mt-2 block w-fit border-b border-primary pb-1 text-sm text-primary transition-colors hover:text-primary-hover"
              >
                matheusfred95@gmail.com ↗
              </a>
            </motion.div>

            {/* REDES SOCIAIS */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-5">
              <a
                href="https://www.linkedin.com/in/matheus-santos-webdev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-text-primary transition-colors hover:text-primary"
              >
                {t.contact.linkedin} ↗
              </a>

              <a
                href="https://github.com/matheusFredericods"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-text-primary transition-colors hover:text-primary"
              >
                {t.contact.github} ↗
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* FOOTER */}
        <motion.div
          className="mt-20 pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.4,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
        >
          <p className="text-xs text-text-secondary text-center">
            © 2026 Matheus Santos. {t.contact.rights}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
