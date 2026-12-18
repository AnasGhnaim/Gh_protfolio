import { ClipboardList, PhoneCall, Target } from "lucide-react";
import SectionHeading from "@/components/sectionHeading";
import { useTranslations } from "next-intl";

const icons = [ClipboardList, PhoneCall, Target];


export default function HowItWorks() {
  const t = useTranslations("how");
  const steps = t.raw("steps") as { title: string; description: string }[];

  return (
    <section className="bg-primary py-20 px-6" id="how">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <ol className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const Icon = icons[idx] ?? Target;

            return (
              <li
                key={step.title}
                className="relative bg-white/5 border border-secondary/20 rounded-2xl p-8 pt-12 text-center hover:border-secondary/60 hover:scale-105 transition duration-300"
              >
                {/* Step number */}
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-secondary text-primary font-bold flex items-center justify-center">
                  {idx + 1}
                </span>

                <div className="flex justify-center mb-6">
                  <div className="bg-secondary/10 p-4 rounded-full">
                    <Icon size={32} className="text-secondary" />
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-200 mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="text-center mt-14">
          <a
            href="#apply"
            className="inline-block bg-secondary text-primary font-semibold px-8 py-4 rounded-full hover:scale-105 transition"
          >
            {t("cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
