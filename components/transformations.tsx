"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

interface Transformation {
  title: string;
  image: string;
}

const transformations: Transformation[] = [
  { title: "Transformation 1", image: "/images/tran3.png" },
  { title: "Transformation 2", image: "/images/tran3.png" },
  { title: "Transformation 3", image: "/images/tran3.png" },
  { title: "Transformation 4", image: "/images/tran3.png" },
];

export default function Transformations() {
  const autoplay = useRef(
    Autoplay({
      delay: 1500,
      stopOnInteraction: false,
    })
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      slidesToScroll: 1,
    },
    [autoplay.current]
  );

  return (
    <section
      className="py-24 px-6 bg-primary overflow-hidden"
      id="transformation"
    >
      {/* header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary">
          Transformations
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-6" />

        <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Real transformations from real people who trusted the process
        </p>
      </div>

      {/* Carousel */}
      <div className="relative max-w-7xl mx-auto">
        {/* Edge fade effect */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-linear-to-r from-primary to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-linear-to-l from-primary to-transparent z-10" />

        <div className="overflow-hidden" ref={emblaRef}>
          {/* Track */}
          <div className="flex -ml-6">
            {transformations.map((item, index) => (
              <div
                key={index}
                className="
                pl-6
                flex-[0_0_85%]
                sm:flex-[0_0_60%]
                lg:flex-[0_0_33%]
              "
              >
                <div className="group relative rounded-3xl overflow-hidden bg-secondary border border-secondary shadow-[0_10px_40px_rgba(0,0,0,0.25)]  ">
                  {/* Image */}
                  <div className="relative h-105">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover "
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
