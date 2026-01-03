"use client";

import { Button } from "@material-tailwind/react";
import AnimatedText from "./AnimatedText";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-navyDeep via-navy to-[#1a2b45] pt-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <AnimatedText />

          <p className="mt-6 max-w-xl text-textMuted text-lg leading-relaxed">
            Quality, Innovation, Safety & Usefulness. Accelerating pharma
            research and bringing medical science to life.
          </p>

          <div className="mt-8 flex gap-4">
            <Button className="bg-accent">Book Appointment</Button>
            <Button
              variant="outlined"
              className="border-gray-600 text-gray-300"
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
