"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Mobile-only "Apply now" bar. Appears once the visitor scrolls past the hero
 * and hides while the application form is on screen.
 */
export default function StickyApply() {
  const t = useTranslations("sticky");
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const apply = document.getElementById("apply");
    const observer = apply
      ? new IntersectionObserver(
          ([entry]) => setFormVisible(entry.isIntersecting),
          { threshold: 0.1 }
        )
      : null;
    if (apply && observer) observer.observe(apply);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const show = pastHero && !formVisible;

  return (
    <div
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 p-4 bg-linear-to-t from-black/90 to-transparent transition-all duration-300 ${
        show
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <a
        href="#apply"
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
        className="block w-full text-center bg-secondary text-primary font-semibold uppercase tracking-wide py-4 rounded-full shadow-[0_0_20px_rgba(204,154,90,0.4)]"
      >
        {t("applyNow")}
      </a>
    </div>
  );
}
