import {
  Card,
  CardBody,
  Typography,
  Button,
} from "@material-tailwind/react";

interface AboutCardProp {
  title: string;
  subTitle: string;
  description: string;
}

export function AboutCard({ title, description, subTitle }: AboutCardProp) {
  return (
    <Card shadow={false}>
      <CardBody className="h-[453px] p-5 flex flex-col justify-center items-center rounded-2xl bg-gray-900 ">
        <Typography variant="h3" className="text-gray-900 font-semibold">
          {subTitle}
        </Typography>
        <Typography variant="h3" className="text-gray-900 font-semibold">
          {title}
        </Typography>
        <Typography
          color="white"
          className="mt-2 mb-10 text-base w-full lg:w-8/12 text-center font-normal"
        >
          {description}
        </Typography>
        <Button color="white" size="sm">
          view details
        </Button>
      </CardBody>
    </Card>
  );
}


export default AboutCard;
