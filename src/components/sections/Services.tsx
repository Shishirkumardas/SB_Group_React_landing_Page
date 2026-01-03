"use client";

import { Typography } from "@material-tailwind/react";
import { ServiceCard } from "../cards/ServiceCard";

export function Services() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <Typography variant="h3" className="mb-12 text-center">
          Our Medical Services
        </Typography>

        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard title="Cardiology" />
          <ServiceCard title="Neurology" />
          <ServiceCard title="Emergency Care" />
        </div>
      </div>
    </section>
  );
}
