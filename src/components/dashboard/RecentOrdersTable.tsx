import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockOrders } from "@/constants/mockData";
import { OrderStatus } from "@/types/order";

const orderStatusMap: Record<OrderStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "대기", variant: "outline" },
  processing: { label: "처리중", variant: "secondary" },
  shipped: { label: "배송중", variant: "default" },
  delivered: { label: "완료", variant: "default" },
  cancelled: { label: "취소", variant: "destructive" },
};

export default function RecentOrdersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">최근 주문</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>주문번호</TableHead>
              <TableHead>고객명</TableHead>
              <TableHead className="hidden sm:table-cell">상품명</TableHead>
              <TableHead className="text-right">금액</TableHead>
              <TableHead className="text-right">상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockOrders.map((order) => {
              const statusInfo = orderStatusMap[order.status];
              return (
                <TableRow key={order.id}>
                  <TableCell className="font-medium text-xs">{order.id}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {order.productName}
                  </TableCell>
                  <TableCell className="text-right">
                    ₩{order.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
