"use client";

import { Card, CardBody, Typography } from "@material-tailwind/react";

export function ServiceCard({ title }: { title: string }) {
  return (
    <Card className="bg-card border border-white/10 shadow-lg">
      <CardBody className="text-center">
        <Typography variant="h6" className="text-white">
          {title}
        </Typography>
        <Typography className="text-sm text-gray-400 mt-2">
          Modern healthcare solutions with expert care.
        </Typography>
      </CardBody>
    </Card>
  );
}
