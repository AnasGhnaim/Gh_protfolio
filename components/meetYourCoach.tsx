export default function MeetYourCoach() {
  return (
    <section className="bg-primary py-20 px-6" id="coach">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary">
            Meet Your Coach
          </h2>

          <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-6" />

          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Get to know the philosophy behind the coaching. In this short video
            I explain how my training and nutrition systems help clients
            transform their bodies sustainably.
          </p>
        </div>

        {/* Video */}
        <div className="relative max-w-4xl mx-auto">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-secondary/20 blur-xl rounded-xl opacity-40"></div>

          {/* Video container */}
          <div className="relative overflow-hidden rounded-2xl border border-secondary/30 shadow-2xl">
            <video controls className="w-full h-full object-cover">
              <source src="/coach-intro.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
