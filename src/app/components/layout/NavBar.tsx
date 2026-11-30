"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../../../contexts/LanguageContext";
import { translations } from "../../../translations";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-bg-primary">
      <nav className="mx-4 my-5 flex max-w-6xl items-center justify-between px-3 py-2 md:mx-15">
        {/* NOME */}
        <h1 className="text-3xl md:text-4xl">Matheus Santos</h1>

        {/* MENU DESKTOP */}
        <ul className="hidden items-center gap-8 text-base text-text-secondary md:flex">
          <li>
            <a
              href="#inicio"
              className="transition-colors duration-300 hover:text-primary"
            >
              {t.navbar.home}
            </a>
          </li>

          <li>
            <a
              href="#projetos"
              className="transition-colors duration-300 hover:text-primary"
            >
              {t.navbar.projects}
            </a>
          </li>

          <li>
            <a
              href="#sobre"
              className="transition-colors duration-300 hover:text-primary"
            >
              {t.navbar.about}
            </a>
          </li>

          <li>
            <a
              href="#contato"
              className="transition-colors duration-300 hover:text-primary"
            >
              {t.navbar.contact}
            </a>
          </li>
        </ul>

        {/* SELETOR DE IDIOMA */}
        <div className="hidden items-center gap-2 text-sm md:flex">
          <button
            type="button"
            onClick={() => setLanguage("pt-BR")}
            aria-pressed={language === "pt-BR"}
            className={`transition-colors ${
              language === "pt-BR"
                ? "font-bold text-primary"
                : "text-text-secondary hover:text-primary"
            }`}
          >
            PT-BR
          </button>

          <span className="text-text-secondary">/</span>

          <button
            type="button"
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
            className={`transition-colors ${
              language === "en"
                ? "font-bold text-primary"
                : "text-text-secondary hover:text-primary"
            }`}
          >
            EN
          </button>
        </div>

        {/* BOTÃO MOBILE */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>

      {/* MENU MOBILE */}
      <div
        className={`overflow-hidden bg-bg-primary transition-all duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "max-h-80 pb-6 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <ul className="flex flex-col gap-6 px-6 text-text-secondary">
          <li>
            <a href="#inicio" onClick={() => setIsMenuOpen(false)}>
              {t.navbar.home}
            </a>
          </li>

          <li>
            <a href="#projetos" onClick={() => setIsMenuOpen(false)}>
              {t.navbar.projects}
            </a>
          </li>

          <li>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)}>
              {t.navbar.about}
            </a>
          </li>

          <li>
            <a href="#contato" onClick={() => setIsMenuOpen(false)}>
              {t.navbar.contact}
            </a>
          </li>
        </ul>

        {/* IDIOMA MOBILE */}
        <div className="mt-6 flex items-center gap-3 px-6 text-sm">
          <button
            type="button"
            onClick={() => setLanguage("pt-BR")}
            aria-pressed={language === "pt-BR"}
            className={
              language === "pt-BR"
                ? "font-bold text-primary"
                : "text-text-secondary"
            }
          >
            PT-BR
          </button>

          <span className="text-text-secondary">/</span>

          <button
            type="button"
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
            className={
              language === "en"
                ? "font-bold text-primary"
                : "text-text-secondary"
            }
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
