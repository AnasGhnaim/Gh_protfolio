"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowRight, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const sections = [
  { key: "about", href: "#aboutme" },
  { key: "why", href: "#why" },
  { key: "how", href: "#how" },
  { key: "results", href: "#transformation" },
  { key: "coach", href: "#coach" },
  { key: "faq", href: "#faq" },
] as const;

interface LanguageSwitchProps {
  to: Locale;
  label: string;
  ariaLabel: string;
  className?: string;
}

function LanguageSwitch({ to, label, ariaLabel, className = "" }: LanguageSwitchProps) {
  // next-intl adds the language prefix and remembers the choice in a cookie
  return (
    <Link
      href="/"
      locale={to}
      hrefLang={to}
      lang={to}
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-2 rounded-full border border-secondary/50 px-4 py-1.5 text-sm text-secondary hover:bg-secondary hover:text-primary transition ${className}`}
    >
      <Globe size={16} aria-hidden="true" />
      {label}
    </Link>
  );
}

export default function Navbar() {
  const t = useTranslations("nav");
  const lang = useLocale();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const otherLang: Locale = lang === "ar" ? "en" : "ar";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchProps = {
    to: otherLang,
    label: t("switchLabel"),
    ariaLabel: t("switchAria"),
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md transition-all duration-300 ${
          isScrolled ? "bg-black/95 shadow-lg py-2" : "bg-black/60 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10">
          {/* Logo */}
          <a href="#" aria-label={t("backToTop")}>
            <Image
              src="/images/logo3.png"
              alt={t("brand")}
              width={60}
              height={36}
              className="object-contain"
            />
          </a>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {sections.map((s) => (
              <a
                key={s.key}
                href={s.href}
                className="group relative text-sm uppercase tracking-wide text-white/80 hover:text-secondary transition"
              >
                {t(`links.${s.key}`)}

                {/* underline hover effect */}
                <span className="absolute start-0 -bottom-1 w-0 h-[2px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}

            <LanguageSwitch {...switchProps} />

            <a
              href="#apply"
              className="bg-secondary text-primary text-sm font-semibold uppercase tracking-wide px-5 py-2 rounded-full hover:scale-105 transition"
            >
              {t("apply")}
            </a>
          </div>

          {/* MOBILE: language + hamburger */}
          <div className="flex lg:hidden items-center gap-4">
            <LanguageSwitch {...switchProps} className="px-3 py-1" />

            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? t("closeMenu") : t("openMenu")}
              aria-expanded={open}
              className="flex flex-col gap-1.5 group"
            >
              <span
                className={`w-6 h-0.5 bg-secondary transition-transform duration-300 ${
                  open ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-secondary transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-secondary transition-transform duration-300 ${
                  open ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* OVERLAY (MOBILE ONLY) */}
      <div
        onClick={() => setOpen(false)}
        className={`lg:hidden fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* SIDEBAR (MOBILE ONLY) - slides in from the end side (right in English, left in Arabic) */}
      <div
        className={`lg:hidden fixed top-0 end-0 h-full
        w-[85%] sm:w-[70%] md:w-[420px]
        bg-primary border-s border-secondary/40 shadow-2xl
        transform transition-transform duration-500 ease-out z-50
        ${open ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"}`}
      >
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          aria-label={t("closeMenu")}
          className="absolute top-6 end-6 text-secondary text-2xl hover:text-white transition"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 px-8 pt-10 pb-6 border-b border-secondary/30">
          <Image
            src="/images/logo3.png"
            alt=""
            width={52}
            height={32}
          />

          <div className="flex flex-col">
            <h2 className="text-xl font-semibold text-secondary tracking-wider">
              {t("menu")}
            </h2>
            <h3 className="text-sm text-white/60 tracking-wide">{t("brand")}</h3>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col mt-10 px-8 space-y-4">
          {sections.map((s) => (
            <a
              key={s.key}
              href={s.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between
                         text-lg uppercase tracking-wide
                         py-3 px-4 rounded-xl text-white
                         bg-white/5
                         hover:bg-secondary/15
                         hover:shadow-[0_0_10px_rgba(204,154,90,0.4)]
                         transition duration-300"
            >
              <span className="group-hover:text-secondary transition">
                {t(`links.${s.key}`)}
              </span>

              <span
                className="opacity-0 -translate-x-2 rtl:translate-x-2
                group-hover:opacity-100 group-hover:translate-x-0
                transition duration-300 text-secondary"
              >
                <ArrowRight size={20} className="rtl:-scale-x-100" aria-hidden="true" />
              </span>
            </a>
          ))}

          <a
            href="#apply"
            onClick={() => setOpen(false)}
            className="mt-4 text-center bg-secondary text-primary font-semibold uppercase tracking-wide py-3 rounded-full hover:scale-105 transition"
          >
            {t("applyLong")}
          </a>
        </div>
      </div>
    </>
  );
}
