import Image from "next/image";
import { Edit, MoreHorizontal, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockProducts } from "@/constants/mockData";
import ProductStatusBadge from "./ProductStatusBadge";

export default function ProductsTable() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <input type="checkbox" className="h-4 w-4 rounded border" />
            </TableHead>
            <TableHead>상품명</TableHead>
            <TableHead className="hidden md:table-cell">카테고리</TableHead>
            <TableHead className="text-right">가격</TableHead>
            <TableHead className="hidden sm:table-cell text-right">재고</TableHead>
            <TableHead className="text-center">상태</TableHead>
            <TableHead className="hidden lg:table-cell">등록일</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockProducts.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <input type="checkbox" className="h-4 w-4 rounded border" />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="relative h-9 w-9 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <span className="font-medium text-sm">{product.name}</span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                {product.category}
              </TableCell>
              <TableCell className="text-right text-sm">
                ₩{product.price.toLocaleString()}
              </TableCell>
              <TableCell className="hidden sm:table-cell text-right text-sm">
                {product.stock.toLocaleString()}
              </TableCell>
              <TableCell className="text-center">
                <ProductStatusBadge status={product.status} />
              </TableCell>
              <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">
                {product.createdAt}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className="inline-flex items-center justify-center h-8 w-8 rounded-lg hover:bg-muted transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label="메뉴 열기"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      수정
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      삭제
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
