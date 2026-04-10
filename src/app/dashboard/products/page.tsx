import { Metadata } from "next";
import ProductsFilter from "@/components/products/ProductsFilter";
import ProductsTable from "@/components/products/ProductsTable";

export const metadata: Metadata = {
  title: "상품 관리 | 커머스 백오피스",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">상품 관리</h2>
        <p className="text-muted-foreground">등록된 상품을 조회하고 관리하세요.</p>
      </div>

      {/* 검색 및 필터 */}
      <ProductsFilter />

      {/* 상품 목록 테이블 */}
      <ProductsTable />

      {/* 페이지네이션 */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>총 5개 상품</span>
        <div className="flex items-center gap-2">
          <span>1 / 1 페이지</span>
        </div>
      </div>
    </div>
  );
}
