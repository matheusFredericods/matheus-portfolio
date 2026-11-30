"use client";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export default function Hero() {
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
      id="inicio"
      className="min-h-screen bg-bg-primary border-b border-border-divider text-text-primary"
    >
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-36 pb-24 md:grid-cols-[1.2fr_0.8fr] md:pt-36">
        {/* LADO ESQUERDO */}
        <motion.div
          className="flex w-full min-w-0 flex-col items-start"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.35,
                delayChildren: shouldReduceMotion ? 0 : 0.3,
              },
            },
          }}
        >
          {/* TÍTULO PRINCIPAL */}
          <motion.h1 className="text-[clamp(3.5rem,7vw,101px)] leading-[0.85] tracking-tight">
            {/* CUMPRIMENTO */}
            <motion.span
              className="block"
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.4,
                delay: shouldReduceMotion ? 0 : 0.4,
                ease: "easeOut",
              }}
            >
              {t.hero.greeting}
            </motion.span>

            {/* NOME */}
            <motion.span
              className="block"
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.5,
                delay: shouldReduceMotion ? 0 : 0.8,
                ease: "easeOut",
              }}
            >
              {t.hero.name}
            </motion.span>
          </motion.h1>

          {/* DESCRIÇÃO */}
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-lg text-base leading-relaxed text-text-secondary"
          >
            {t.hero.description}
          </motion.p>

          {/* AÇÕES */}
          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contato"
              className="flex items-center gap-5 rounded-full bg-primary px-6 py-3 font-semibold text-natural-black transition-all duration-500 hover:-translate-y-1 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {t.hero.contactButton}
              <span aria-hidden="true">●</span>
            </a>

            <a
              href="https://github.com/matheusFredericods"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-12 items-center justify-center rounded-full border border-border-primary bg-card text-primary transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-natural-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/matheus-santos-webdev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-12 items-center justify-center rounded-full border border-border-primary bg-card text-primary transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-natural-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <FaLinkedinIn size={22} />
            </a>
          </motion.div>
        </motion.div>

        {/* LADO DIREITO - FOTO */}
        <motion.div
          className="relative mx-auto aspect-2/3 w-full max-w-95 overflow-hidden rounded-2xl"
          initial={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 0.92,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.6,
            delay: shouldReduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
        >
          <Image
            src="/images/foto-perfil.png"
            alt="Matheus Santos"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
