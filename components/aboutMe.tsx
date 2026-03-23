export default function AboutMe() {
  const certifications = [
    "NASM Certified Personal Trainer",
    "Liverpool Certified Nutritionist",
  ];

  const stats = [
    { number: "3+", label: "Years Experience" },
    { number: "20+", label: "PT Clients" },
    { number: "50+", label: "Coaching Sessions" },
    { number: "35+", label: "Online Clients" },
  ];

  return (
    <section className="bg-primary py-20 px-6" id="aboutme">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-secondary">
          About Me
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-10" />

        {/* About Text */}
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            Hi, I’m{" "}
            <span className="text-secondary font-semibold">Anas Ghnaim</span>, a
            high-performance fitness coach with
            <span className="text-secondary font-semibold"> 3+ years </span>
            of training experience.
          </p>

          <p>
            I’ve grown from hands-on coaching into leadership roles within
            PT-focused gym environments, combining real-world experience with
            evidence-based training.
          </p>

          <p>
            As a natural athlete and coach, I’ve worked with clients both
            in-person and online, helping them build strength, improve physique,
            and create sustainable habits.
          </p>

          <p>
            I also create fitness content, reaching over
            <span className="text-secondary font-semibold"> 300K+ views </span>,
            sharing practical, no-BS advice on training and lifestyle.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 border border-secondary/20 rounded-2xl p-6 hover:scale-105 transition"
            >
              <h3 className="text-3xl font-bold text-secondary">
                {stat.number}
              </h3>

              <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
        {/* Certifications */}
        <div className="mt-20">
          <h3 className="text-secondary text-2xl md:text-3xl font-semibold text-center mb-12">
            Certifications
          </h3>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="
        group
        relative
        bg-white/3
        border border-secondary/20
        rounded-3xl
        p-8
        flex flex-col items-center
        text-center
        backdrop-blur
        hover:scale-105
        hover:border-secondary/60
        transition
        duration-300
        "
              >
                {/* glow effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-secondary/5 blur-xl"></div>

                {/* badge icon */}
                <div
                  className="
          relative
          w-16 h-16
          flex items-center justify-center
          rounded-full
          bg-secondary/10
          border border-secondary/30
          mb-6
          group-hover:bg-secondary/20
          transition
          "
                >
                  <svg
                    className="w-8 h-8 text-secondary"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3 7h7l-5.5 4.2L18 21l-6-4-6 4 1.5-7.8L2 9h7z" />
                  </svg>
                </div>

                {/* certificate name */}
                <p className="relative text-gray-200 font-medium text-lg leading-relaxed">
                  {cert}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
