"use client";

import { Card, CardBody, Typography } from "@material-tailwind/react";

export function StatsCard({ value, title }: { value: string; title: string }) {
  return (
    <Card className="bg-secondary border border-white/10 text-center">
      <CardBody>
        <Typography variant="h3" className="text-accent">
          {value}
        </Typography>
        <Typography className="text-gray-400 mt-2">
          {title}
        </Typography>
      </CardBody>
    </Card>
  );
}
