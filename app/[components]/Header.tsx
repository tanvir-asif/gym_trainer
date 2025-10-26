"use client";
import { Outfit } from "next/font/google";

import { useState } from "react";
import { Menu } from "lucide-react";
import { ArrowUpRight } from "@deemlol/next-icons";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-stone-800 w-full px-6 md:px-24 py-6 backdrop-blur-[20px] flex flex-col items-center">
      <div className="w-full flex justify-between items-center">
        {/* Logo */}
        <div className="text-white text-lg font-bold font-['Outfit'] leading-6 tracking-tight cursor-pointer">
          Personal Trainer
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex justify-start items-center lg:gap-7 md:gap-4 cursor-pointer">
          <div className="text-red-600 hover:text-white text-base font-bold font-['Outfit']">
            Home
          </div>
          <div className="opacity-50 text-white hover:opacity-100 text-base font-normal font-['Outfit']">
            About
          </div>

          <div className="opacity-50 text-white hover:opacity-100 text-base font-normal font-['Outfit']">
            Services
          </div>
          <div className="opacity-50 text-white hover:opacity-100 text-base font-normal font-['Outfit']">
            Testimonials
          </div>

          <div className="px-4 py-2.5 bg-red-600 hover:bg-[#FF0000] rounded-lg flex justify-center items-center gap-2.5">
            <div className="text-white text-base font-bold font-['Outfit']">
              Get Started
            </div>
          </div>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <ArrowUpRight size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="flex flex-col w-full mt-4 md:hidden space-y-4 text-center">
          <div className="text-red-600 font-bold font-['Outfit']">Home</div>
          <div className="text-white opacity-80 font-['Outfit']">About</div>

          <div className="text-white opacity-80 font-['Outfit']">Services</div>
          <div className="text-white opacity-80 font-['Outfit']">
            Testimonials
          </div>

          <div className="px-4 py-2.5 bg-red-600 hover:bg-[#FF0000] rounded-lg text-white font-bold font-['Outfit']">
            Get Started
          </div>
        </div>
      )}
    </header>
  );
}
