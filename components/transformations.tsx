"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";

// Before/after images in /public, in carousel order
const images = [
  "/images/transformation-1.webp",
  "/images/transformation-4.webp",
  "/images/transformation-2.png",
  "/images/transformation-3.png",
];

export default function Transformations() {
  const t = useTranslations("transformations");
  const locale = useLocale();

  const autoplay = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      direction: locale === "ar" ? "rtl" : "ltr",
      slidesToScroll: 1,
    },
    [autoplay.current]
  );

  return (
    <section
      className="py-24 px-6 bg-primary overflow-hidden"
      id="transformation"
    >
      {/* header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary">
          {t("title")}
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-6" />

        <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
      </div>

      {/* Carousel */}
      <div className="relative max-w-7xl mx-auto">
        {/* Edge fade effect */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-linear-to-r from-primary to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-linear-to-l from-primary to-transparent z-10" />

        <div className="overflow-hidden" ref={emblaRef}>
          {/* Track */}
          <div className="flex -ms-6">
            {images.map((src, index) => (
              <div
                key={src}
                className="
                ps-6
                flex-[0_0_85%]
                sm:flex-[0_0_60%]
                lg:flex-[0_0_33%]
              "
              >
                <div className="relative rounded-3xl overflow-hidden border border-secondary shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
                  {/* Same shape as the photos (279x240) so nothing is cropped */}
                  <div className="relative aspect-279/240 bg-primary">
                    <Image
                      src={src}
                      alt={t("slideAlt", { n: index + 1 })}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 60vw, 85vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
