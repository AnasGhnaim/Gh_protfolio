import { useTranslations } from "next-intl";

const paragraphs = ["p1", "p2", "p3", "p4"] as const;

export default function AboutMe() {
  const t = useTranslations("about");
  const stats = t.raw("stats") as { number: string; label: string }[];

  return (
    <section className="bg-primary py-20 px-6" id="aboutme">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-secondary">
          {t("title")}
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-10" />

        {/* About Text */}
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          {paragraphs.map((key) => (
            <p key={key}>
              {t.rich(key, {
                // <b>...</b> in the messages shows in gold
                b: (chunks) => (
                  <span className="text-secondary font-semibold">{chunks}</span>
                ),
              })}
            </p>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 border border-secondary/20 rounded-2xl p-6 hover:scale-105 transition"
            >
              {/* dir="ltr" keeps "3+" in the same order in Arabic */}
              <h3 dir="ltr" className="text-3xl font-bold text-secondary">
                {stat.number}
              </h3>

              <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
