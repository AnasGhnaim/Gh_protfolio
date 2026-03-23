import { Apple, Dumbbell, ClipboardCheck } from "lucide-react";

const cards = [
  {
    id: 1,
    title: "No extreme diets",
    icon: Apple,
    description: `Your nutrition plan is 100% customized for you — based on the foods you like and dislike.
    You’ll enjoy real meals, not boring diets. No restrictions, no starvation — just smart nutrition
    that fits your lifestyle and goals.`,
  },
  {
    id: 2,
    title: "Training with Expert Guidance",
    icon: Dumbbell,
    description: `Every workout is tailored to your level and equipment.
    Each exercise comes with a detailed video tutorial by me,
    showing the exact form and technique for maximum results and safety.
    You can train either at home or in the gym.`,
  },
  {
    id: 3,
    title: "Check-Ins & Full Support",
    icon: ClipboardCheck,
    description: `Every week, I personally follow up with you to track progress and make any needed adjustments.
    You’ll always stay accountable and motivated — and
    you can message me anytime if you have questions or need guidance.`,
  },
];

export default function WhyMe() {
  return (
    <section className="bg-primary py-20 px-6" id="plan">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
          Why I am the chosen one?
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mb-8" />

        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          With a proven track record of transforming lives through personalized
          fitness and nutrition coaching, I bring a unique blend of expertise,
          passion, and results-driven strategies to help you achieve your health
          and fitness goals.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mt-16">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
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
