import { Filter, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProductsFilter() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* 검색 영역 */}
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="상품명 또는 카테고리 검색..."
          className="pl-9"
        />
      </div>

      {/* 액션 버튼 영역 */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" />
          필터
        </Button>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          상품 등록
        </Button>
      </div>
    </div>
  );
}
