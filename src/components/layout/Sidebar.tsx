import { Store } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import SidebarNav from "./SidebarNav";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      {/* 로고 영역 */}
      <div className="flex h-16 items-center gap-2 px-6 border-b">
        <Store className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold">커머스 어드민</span>
      </div>

      {/* 메뉴 네비게이션 */}
      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>

      <Separator />

      {/* 하단 사용자 정보 */}
      <div className="flex items-center gap-3 px-6 py-4">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
            관
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-sm font-medium">관리자</span>
          <span className="text-xs text-muted-foreground">admin@example.com</span>
        </div>
      </div>
    </aside>
  );
}
