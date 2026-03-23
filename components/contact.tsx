"use client";

import { useState } from "react";
import { Instagram, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-primary py-20 px-6" id="contact">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary">
          Start Your Transformation
        </h2>

        <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-6" />

        <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12">
          Ready to take control of your fitness and build the best version of
          yourself? Reach out and let's start your transformation journey
          together.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="inline-block mt-6 bg-secondary text-primary font-semibold px-8 py-4 rounded-full hover:scale-105 transition"
        >
          Apply for Coaching
        </button>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-6">
          <div className="bg-primary border border-secondary/30 rounded-2xl p-8 max-w-lg w-full relative">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-secondary hover:text-white text-xl"
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold text-secondary text-center mb-8">
              Choose How To Contact Me
            </h3>

            <div className="space-y-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/ghnaim_fitness/"
                target="_blank"
                className="flex items-center gap-4 border border-secondary/30 rounded-xl p-4 hover:bg-secondary/10 transition"
              >
                <Instagram className="text-secondary w-7 h-7" />

                <div>
                  <h4 className="text-gray-200 font-semibold">Instagram</h4>
                  <p className="text-gray-400 text-sm">Message me directly</p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/962788640391"
                target="_blank"
                className="flex items-center gap-4 border border-secondary/30 rounded-xl p-4 hover:bg-secondary/10 transition"
              >
                <MessageCircle className="text-secondary w-7 h-7" />

                <div>
                  <h4 className="text-gray-200 font-semibold">WhatsApp</h4>
                  <p className="text-gray-400 text-sm">
                    Chat with me instantly
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:ghnaimanas20@gmail.com"
                className="flex items-center gap-4 border border-secondary/30 rounded-xl p-4 hover:bg-secondary/10 transition"
              >
                <Mail className="text-secondary w-7 h-7" />

                <div>
                  <h4 className="text-gray-200 font-semibold">Email</h4>
                  <p className="text-gray-400 text-sm">
                    Send a detailed inquiry
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
