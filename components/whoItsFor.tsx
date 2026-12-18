import { Check, X } from "lucide-react";
import SectionHeading from "@/components/sectionHeading";
import { useTranslations } from "next-intl";


export default function WhoItsFor() {
  const t = useTranslations("who");
  const forList = t.raw("forList") as string[];
  const notForList = t.raw("notForList") as string[];

  return (
    <section className="bg-primary py-20 px-6" id="who">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid md:grid-cols-2 gap-8">
          {/* For you */}
          <div className="bg-white/5 border border-secondary/40 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-secondary mb-6">
              {t("forTitle")}
            </h3>

            <ul className="space-y-4">
              {forList.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 bg-secondary/15 rounded-full p-1">
                    <Check size={16} className="text-secondary" />
                  </span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not for you */}
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-gray-300 mb-6">
              {t("notForTitle")}
            </h3>

            <ul className="space-y-4">
              {notForList.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 bg-white/10 rounded-full p-1">
                    <X size={16} className="text-gray-400" />
                  </span>
                  <span className="text-gray-400">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
