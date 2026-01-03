"use client";

import { Button, Typography } from "@material-tailwind/react";

export function CTA() {
  return (
    <section className="bg-secondary py-20 text-center">
      <Typography variant="h4" className="text-white">
        Need Immediate Medical Assistance?
      </Typography>

      <Typography className="mt-3 text-gray-400">
        Our medical experts are ready to help you 24/7.
      </Typography>

      <Button className="mt-6 bg-accent">
        Contact Us
      </Button>
    </section>
  );
}
