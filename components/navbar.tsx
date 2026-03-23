"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const links = [
  { name: "About", href: "#aboutme" },
  { name: "Plan", href: "#plan" },
  { name: "Transformations", href: "#transformation" },
  // { name: "Client Feedback", href: "#feedback" },
  { name: "Meet Your Coach", href: "#coach" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border transition-all duration-300 ${
          isScrolled ? "bg-black/95 shadow-lg py-2" : "bg-black/60 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10">
          {/* Logo */}
          <Image
            src="/images/logo3.png"
            alt="logo"
            width={60}
            height={36}
            className="object-contain"
          />

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm uppercase tracking-wide text-white/80 hover:text-secondary transition"
              >
                {link.name}

                {/* underline hover effect */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* HAMBURGER (ONLY MOBILE) */}
          <button
            onClick={() => setOpen(!open)}
            className="flex lg:hidden flex-col gap-1.5 group"
          >
            <span
              className={`w-6 h-0.5 bg-secondary transition-transform duration-300 ${
                open ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-secondary transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-secondary transition-transform duration-300 ${
                open ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* OVERLAY (MOBILE ONLY) */}
      <div
        onClick={() => setOpen(false)}
        className={`lg:hidden fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* SIDEBAR (MOBILE ONLY) */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full
        w-[85%] sm:w-[70%] md:w-[420px]
        bg-primary border-l border-secondary/40 shadow-2xl
        transform transition-transform duration-500 ease-out z-50
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 text-secondary text-2xl hover:text-white transition"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 px-8 pt-10 pb-6 border-b border-secondary/30">
          <Image
            src="/images/logo3.png"
            alt="website logo"
            width={52}
            height={32}
          />

          <div className="flex flex-col">
            <h2 className="text-xl font-semibold text-secondary tracking-wider">
              Menu
            </h2>
            <h3 className="text-sm text-white/60 tracking-wide">
              Ghnaim fitness
            </h3>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col mt-10 px-8 space-y-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between
                         text-lg uppercase tracking-wide
                         py-3 px-4 rounded-xl text-white
                         bg-white/5
                         hover:bg-secondary/15
                         hover:shadow-[0_0_10px_rgba(204,154,90,0.4)]
                         transition duration-300"
            >
              <span className="group-hover:text-secondary transition">
                {link.name}
              </span>

              <span
                className="opacity-0 -translate-x-2
                group-hover:opacity-100 group-hover:translate-x-0
                transition duration-300 text-secondary text-xl"
              >
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
