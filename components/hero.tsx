"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

// Desktop shows a wide 680px-tall panel, so a landscape photo fits best there.
// Mobile fills the whole screen, so a portrait photo fits best there.
const HERO_IMAGE_DESKTOP = "/images/hero-coach.jpg";
const HERO_IMAGE_MOBILE = "/images/hero-coach.jpg";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate flex min-h-dvh flex-col justify-end overflow-hidden bg-primary px-4 pb-8 pt-24 md:block md:min-h-0 md:px-6 md:pb-20 md:pt-32">
        {/* ---------- Mobile: full-screen background image ---------- */}
        <div className="absolute inset-0 -z-10 md:hidden" aria-hidden="true">
          <Image
            src={HERO_IMAGE_MOBILE}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/55 via-black/35 to-black/80" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          {/* ---------- Text ---------- */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-4xl md:pb-14"
          >
            <motion.p
              variants={item}
              className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-secondary"
            >
              {t("eyebrow")}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 text-[2.5rem] font-medium leading-none rtl:leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {t("line1")}
              <br />
              <span className="text-secondary">{t("line2")}</span>
            </motion.h1>

            {/* Mobile only: on desktop this text sits in the card on the image */}
            <motion.p
              variants={item}
              className="mt-6 text-lg leading-relaxed text-white/90 md:hidden"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div variants={item}>
              <a
                href="#apply"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-secondary px-6 py-3 text-base font-medium text-primary transition-colors duration-200 hover:bg-[#b8864a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary md:mt-10"
              >
                {t("cta")}
              </a>
            </motion.div>

            {/* Mobile only: secondary link */}
            <motion.div variants={item} className="md:hidden">
              <a
                href="#transformation"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary"
              >
                {t("secondary")}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* ---------- Desktop: large image panel with card ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative mt-8 hidden min-h-[680px] overflow-hidden rounded-3xl border border-secondary/20 md:block"
          >
            <Image
              src={HERO_IMAGE_DESKTOP}
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover object-[center_10%]"
            />
            <div className="absolute inset-0 bg-black/15" />

            <div className="absolute bottom-8 start-8 flex max-w-md flex-col gap-5 rounded-2xl border border-secondary/30 bg-primary/85 p-8 backdrop-blur-md">
              <p className="text-lg leading-relaxed text-gray-200">{t("subtitle")}</p>
              <a
                href="#transformation"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-secondary"
              >
                {t("secondary")}
                <ArrowUpRight
                  className="size-4 rtl:-scale-x-100 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
