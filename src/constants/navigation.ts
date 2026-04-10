import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { label: "상품 관리", href: "/dashboard/products", icon: Package },
  { label: "주문 관리", href: "/dashboard/orders", icon: ShoppingCart },
  { label: "회원 관리", href: "/dashboard/users", icon: Users },
  { label: "설정", href: "/dashboard/settings", icon: Settings },
];
