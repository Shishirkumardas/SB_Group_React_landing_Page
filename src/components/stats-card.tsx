
import { Typography, Card } from "@material-tailwind/react";
interface StatsCardProps {
  count: string;
  title: string;
}

export function StatsCard({ count, title }: StatsCardProps) {
  return (
    <Card color="transparent" shadow={false}>
      <Typography variant="h3" className="text-gray-900 font-semibold">

        {count}
      </Typography>
      <Typography variant="h3" className="text-gray-900 font-semibold">
        {title}
      </Typography>
    </Card>
  );
}


export default StatsCard;
