import { Apple, Dumbbell, ClipboardCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const icons = [Apple, Dumbbell, ClipboardCheck];

export default function WhyMe() {
  const t = useTranslations("why");
  const cards = t.raw("cards") as { title: string; description: string }[];

  return (
    <section className="bg-primary py-20 px-6" id="why">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
          {t("title")}
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mb-8" />

        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          {t("subtitle")}
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mt-16">
        {cards.map((card, idx) => {
          const Icon = icons[idx] ?? ClipboardCheck;

          return (
            <div
              key={card.title}
              className="bg-white/5 border border-secondary/20 rounded-2xl p-8
              text-center hover:bg-white/10 transition duration-300
              hover:scale-105 hover:shadow-[0_0_20px_rgba(204,154,90,0.2)]"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="bg-secondary/10 p-4 rounded-full">
                  <Icon size={32} className="text-secondary" />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-200 mb-4">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
