"use client";

import { motion } from "framer-motion";

export default function Featuers() {
  const features = [
    {
      title: "Personalized Training",
      description: "Tailored training to reach your goals",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          className="w-12 h-12 text-secondary"
          viewBox="0 0 16 16"
        >
          <path d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0" />
          <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z" />
          <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z" />
        </svg>
      ),
    },
    {
      title: "Nutrition Plans",
      description: "Customized meal plans for optimal results",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          className="w-12 h-12 text-secondary"
          viewBox="0 0 16 16"
        >
          <path d="M10 .5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5.5.5 0 0 1-.5.5.5.5 0 0 0-.5.5V2a.5.5 0 0 0 .5.5h5A.5.5 0 0 0 11 2v-.5a.5.5 0 0 0-.5-.5.5.5 0 0 1-.5-.5" />
          <path d="M4.085 1H3.5A1.5 1.5 0 0 0 2 2.5v12A1.5 1.5 0 0 0 3.5 16h9a1.5 1.5 0 0 0 1.5-1.5v-12A1.5 1.5 0 0 0 12.5 1h-.585q.084.236.085.5V2a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 4 2v-.5q.001-.264.085-.5" />
          <path d="M9.98 5.356 11.372 10h.128a.5.5 0 0 1 0 1H11a.5.5 0 0 1-.479-.356l-.94-3.135-1.092 5.096a.5.5 0 0 1-.968.039L6.383 8.85l-.936 1.873A.5.5 0 0 1 5 11h-.5a.5.5 0 0 1 0-1h.191l1.362-2.724a.5.5 0 0 1 .926.08l.94 3.135 1.092-5.096a.5.5 0 0 1 .968-.039Z" />
        </svg>
      ),
    },
    {
      title: "Online Coaching",
      description: "Virtual training and support anytime, anywhere",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          className="w-12 h-12 text-secondary"
          viewBox="0 0 16 16"
        >
          <path d="M13.5 3a.5.5 0 0 1 .5.5V11H2V3.5a.5.5 0 0 1 .5-.5zm-11-1A1.5 1.5 0 0 0 1 3.5V12h14V3.5A1.5 1.5 0 0 0 13.5 2zM0 12.5h16a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 12.5" />
        </svg>
      ),
    },
  ];

  return (
    <div
      id="plan"
      className="relative py-14 bg-primary flex flex-col items-center scroll-mt-24"
    >
      {/* HEADER (always visible) */}
      <div className="flex items-center gap-4 mb-12 flex-wrap justify-center">
        <div className="w-24 border-t border-secondary"></div>
        <h2 className="text-secondary text-4xl font-semibold text-center">
          Premium Coaching Services
        </h2>
        <div className="w-24 border-t border-secondary"></div>
      </div>

      {/* Animated cards */}
      <motion.div
        className="relative w-full max-w-4xl"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Neon racing border */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <motion.rect
            x="0"
            y="0"
            width="100"
            height="100"
            rx="4"
            ry="4"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="0.6"
            className="text-secondary"
            strokeDasharray="15 10"
            animate={{ strokeDashoffset: [0, -120] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </svg>

        {/* Card */}
        <div className="text-secondary border border-secondary/50 rounded-2xl p-6 w-full flex flex-col md:flex-row">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center relative py-6 md:py-0 md:px-6"
            >
              <div>{feature.icon}</div>

              <h3 className="text-xl font-semibold mt-4 text-center text-gray-300">
                {feature.title}
              </h3>

              <p className="text-sm mt-2 text-center text-gray-400">
                {feature.description}
              </p>

              {idx < 2 && (
                <div className="hidden md:block absolute top-4 right-0 h-[calc(100%-1rem)] w-px bg-secondary"></div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
