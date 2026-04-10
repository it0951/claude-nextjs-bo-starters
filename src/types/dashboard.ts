import { LucideIcon } from "lucide-react";

export interface StatsCardData {
  title: string;
  value: string;
  change: string;
  changeType: "increase" | "decrease";
  icon: LucideIcon;
}
