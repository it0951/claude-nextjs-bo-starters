"use client";

import { useState } from "react";
import { Menu, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import SidebarNav from "./SidebarNav";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="md:hidden inline-flex items-center justify-center rounded-lg h-8 w-8 hover:bg-muted transition-colors"
        aria-label="메뉴 열기"
      >
        <Menu className="h-5 w-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0" showCloseButton={false}>
        {/* 로고 영역 */}
        <div className="flex h-16 items-center gap-2 px-6 border-b">
          <Store className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">커머스 어드민</span>
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto"
            onClick={() => setOpen(false)}
            aria-label="닫기"
          >
            <span className="text-lg leading-none">&times;</span>
          </Button>
        </div>

        {/* 메뉴 */}
        <div
          className="flex-1 overflow-y-auto py-4"
          onClick={() => setOpen(false)}
        >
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
      </SheetContent>
    </Sheet>
  );
}
