import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 py-20">
      {/* Background Image */}
      <Image
        src="/images/newHero.png"
        alt="Fitness Coach"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      {/* Content */}
      <div className="max-w-3xl w-full">
        <span className="text-secondary uppercase tracking-widest text-sm font-semibold">
          Online Fitness Coaching
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-4 leading-tight">
          Transform Your Body
          <span className="text-secondary"> in 90 Days</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed">
          Personalized training and nutrition programs designed to help busy
          professionals get leaner, stronger, and more confident.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <a
            href="#contact"
            className="bg-secondary text-primary font-semibold px-8 py-4 rounded-full hover:scale-105 transition duration-300"
          >
            Start Your Transformation
          </a>

          <a
            href="#transformation"
            className="border border-secondary text-secondary font-semibold px-8 py-4 rounded-full hover:bg-secondary hover:text-primary transition duration-300"
          >
            View Transformations
          </a>
        </div>
      </div>
    </section>
  );
}
