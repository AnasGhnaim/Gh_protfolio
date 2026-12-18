"use client";

import { useState, type FormEvent } from "react";
import { Instagram, Mail, Send } from "lucide-react";
import { useTranslations } from "next-intl";

const WHATSAPP_NUMBER = "962788640391";

const initialForm = {
  name: "",
  age: "",
  goal: "",
  struggle: "",
  experience: "",
  whatsapp: "",
};

type FormState = typeof initialForm;

const inputClass =
  "w-full bg-white/5 border border-secondary/30 rounded-xl px-4 py-3 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition";

const labelClass = "block text-sm font-medium text-gray-300 mb-2";

export default function Contact() {
  const t = useTranslations("apply");
  const goals = t.raw("goals") as string[];
  const levels = t.raw("levels") as string[];
  const [form, setForm] = useState<FormState>(initialForm);

  const update =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const m = t.raw("message") as Record<
      "intro" | "name" | "age" | "goal" | "struggle" | "experience" | "whatsapp",
      string
    >;
    const message = [
      m.intro,
      "",
      `${m.name}: ${form.name.trim()}`,
      `${m.age}: ${form.age}`,
      `${m.goal}: ${form.goal}`,
      `${m.struggle}: ${form.struggle.trim()}`,
      `${m.experience}: ${form.experience}`,
      `${m.whatsapp}: ${form.whatsapp.trim()}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-primary py-20 px-6" id="apply">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary">
            {t("title")}
          </h2>

          <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-6" />

          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-secondary/30 rounded-3xl p-6 sm:p-10 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className={labelClass}>
                {t("name")}
              </label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                placeholder={t("namePlaceholder")}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="age" className={labelClass}>
                {t("age")}
              </label>
              <input
                id="age"
                type="number"
                required
                min={14}
                max={99}
                inputMode="numeric"
                value={form.age}
                onChange={update("age")}
                placeholder={t("agePlaceholder")}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="goal" className={labelClass}>
                {t("goal")}
              </label>
              <select
                id="goal"
                required
                value={form.goal}
                onChange={update("goal")}
                className={`${inputClass} bg-primary`}
              >
                <option value="" disabled>
                  {t("goalPlaceholder")}
                </option>
                {goals.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="experience" className={labelClass}>
                {t("experience")}
              </label>
              <select
                id="experience"
                required
                value={form.experience}
                onChange={update("experience")}
                className={`${inputClass} bg-primary`}
              >
                <option value="" disabled>
                  {t("experiencePlaceholder")}
                </option>
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="struggle" className={labelClass}>
              {t("struggle")}
            </label>
            <textarea
              id="struggle"
              required
              rows={4}
              value={form.struggle}
              onChange={update("struggle")}
              placeholder={t("strugglePlaceholder")}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label htmlFor="whatsapp" className={labelClass}>
              {t("whatsapp")}
            </label>
            <input
              id="whatsapp"
              type="tel"
              dir="ltr"
              required
              autoComplete="tel"
              pattern={String.raw`[0-9+\s\-\(\)]{7,20}`}
              title={t("phoneTitle")}
              value={form.whatsapp}
              onChange={update("whatsapp")}
              placeholder={t("whatsappPlaceholder")}
              className={`${inputClass} rtl:text-right`}
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-secondary text-primary font-semibold px-8 py-4 rounded-full hover:scale-[1.02] transition"
          >
            <Send size={18} />
            {t("submit")}
          </button>
        </form>

        {/* Secondary contact options */}
        <div className="mt-10 text-center">
          <p className="text-gray-400 text-sm mb-4">
            {t("otherWays")}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://www.instagram.com/ghnaim_fitness/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-secondary/40 text-secondary px-6 py-3 rounded-full hover:bg-secondary hover:text-primary transition"
            >
              <Instagram size={18} />
              {t("instagram")}
            </a>

            <a
              href="mailto:ghnaimanas20@gmail.com"
              className="flex items-center justify-center gap-2 border border-secondary/40 text-secondary px-6 py-3 rounded-full hover:bg-secondary hover:text-primary transition"
            >
              <Mail size={18} />
              {t("email")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
