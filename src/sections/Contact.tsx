"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer id="contato" className="bg-bg-primary text-text-primary">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* CONTEÚDO */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* TÍTULO */}
          <div>
            <h2 className="text-5xl uppercase leading-none md:text-6xl">
              {t.contact.title}
            </h2>

            <h3 className="mt-2 text-5xl uppercase leading-none text-primary md:text-6xl">
              {t.contact.subtitle}
            </h3>

            <p className="mt-6 text-sm text-text-secondary">
              {t.contact.description}
            </p>
          </div>

          {/* INFORMAÇÕES */}
          <div className="flex flex-col gap-6 md:items-start md:justify-center">
            {/* E-MAIL */}
            <div>
              <span className="text-xs text-text-secondary">
                {t.contact.email}
              </span>

              <a
                href="mailto:matheusfred95@gmail.com"
                className="mt-2 block w-fit border-b border-primary pb-1 text-sm text-primary transition-colors hover:text-primary-hover"
              >
                matheusfred95@gmail.com ↗
              </a>
            </div>

            {/* REDES SOCIAIS */}
            <div className="flex flex-wrap gap-5">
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
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-20 pt-6">
          <p className="text-xs text-text-secondary text-center">
            © 2026 Matheus Santos. {t.contact.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
