import { Metadata } from "next";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentOrdersTable from "@/components/dashboard/RecentOrdersTable";
import { mockStatsData } from "@/constants/mockData";

export const metadata: Metadata = {
  title: "대시보드 | 커머스 백오피스",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">대시보드</h2>
        <p className="text-muted-foreground">커머스 운영 현황을 한눈에 확인하세요.</p>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {mockStatsData.map((stat) => (
          <StatsCard key={stat.title} data={stat} />
        ))}
      </div>

      {/* 최근 주문 테이블 */}
      <RecentOrdersTable />
    </div>
  );
}
