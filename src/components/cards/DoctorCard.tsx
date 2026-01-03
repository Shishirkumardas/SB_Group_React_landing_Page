import Image from "next/image";
import { Card, CardBody, Typography } from "@material-tailwind/react";

interface Props {
  name: string;
  specialization: string;
  img: string;
}

export function DoctorCard({ name, specialization, img }: Props) {
  return (
    <Card className="bg-white shadow-md rounded-xl">
      <div className="relative h-64">
        <Image src={img} alt={name} fill className="object-cover rounded-t-xl" />
      </div>
      <CardBody className="text-center">
        <Typography variant="h6">{name}</Typography>
        <Typography className="text-sm text-gray-500">
          {specialization}
        </Typography>
      </CardBody>
    </Card>
  );
}
