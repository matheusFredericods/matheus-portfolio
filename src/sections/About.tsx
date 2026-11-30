"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export default function About() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="sobre"
      className="border-y border-border-primary bg-bg-primary text-text-primary"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* TÍTULO */}
          <div>
            <h2 className="text-5xl font-normal uppercase leading-none md:text-6xl">
              {t.about.title}
            </h2>
          </div>

          {/* CONTEÚDO */}
          <div className="flex flex-col gap-5">
            <p className="text-lg leading-relaxed text-text-primary md:text-xl">
              {t.about.description}
            </p>

            <p className="text-sm leading-relaxed text-text-secondary">
              {t.about.fullDescription}
            </p>

            {/* LINK */}
            <a
              href="#"
              className="mt-2 w-fit border-b border-primary pb-1 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              {t.about.readMore} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
