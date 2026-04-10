import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCardData } from "@/types/dashboard";

interface StatsCardProps {
  data: StatsCardData;
}

export default function StatsCard({ data }: StatsCardProps) {
  const { title, value, change, changeType, icon: Icon } = data;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        <div className="mt-1 flex items-center gap-1">
          {changeType === "increase" ? (
            <TrendingUp className="h-3 w-3 text-emerald-500" />
          ) : (
            <TrendingDown className="h-3 w-3 text-red-500" />
          )}
          <span
            className={`text-xs font-medium ${
              changeType === "increase" ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {change}
          </span>
          <span className="text-xs text-muted-foreground">전월 대비</span>
        </div>
      </CardContent>
    </Card>
  );
}
