import Image from "next/image";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

// Swap for a photo of you (a tall, portrait photo fits best).
// To bring the intro video back later, replace the image block with a <video>.
const COACH_IMAGE = "/images/coach.jpg";

export default function MeetYourCoach() {
  const t = useTranslations("coach");
  const principles = t.raw("principles") as string[];

  return (
    <section className="bg-primary py-20 px-6" id="coach">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary">
            {t("title")}
          </h2>

          <div className="border-t-4 border-secondary w-24 mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -inset-1 bg-secondary/20 blur-xl rounded-3xl opacity-40" />

            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-secondary/30 shadow-2xl">
              <Image
                src={COACH_IMAGE}
                alt={t("imageAlt")}
                fill
                sizes="(min-width: 768px) 50vw, 384px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Text */}
          <div className="text-center md:text-start">
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-200">
              {t("heading")}
            </h3>

            <p className="mt-6 text-gray-300 text-lg leading-relaxed">
              {t("body")}
            </p>

            <ul className="mt-8 space-y-4 text-start max-w-md mx-auto md:mx-0">
              {principles.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 bg-secondary/15 rounded-full p-1">
                    <Check size={16} className="text-secondary" />
                  </span>
                  <span className="text-gray-300">{p}</span>
                </li>
              ))}
            </ul>

            <a
              href="#apply"
              className="inline-block mt-10 bg-secondary text-primary font-semibold px-8 py-4 rounded-full hover:scale-105 transition"
            >
              {t("cta")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
