import { Badge } from "@/components/ui/badge";
import { ProductStatus } from "@/types/product";

interface ProductStatusBadgeProps {
  status: ProductStatus;
}

const statusConfig: Record<ProductStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  active: { label: "판매중", variant: "default" },
  inactive: { label: "비활성", variant: "secondary" },
  outOfStock: { label: "품절", variant: "destructive" },
};

export default function ProductStatusBadge({ status }: ProductStatusBadgeProps) {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
