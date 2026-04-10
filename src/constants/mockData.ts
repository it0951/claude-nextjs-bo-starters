import {
  TrendingUp,
  ShoppingCart,
  Package,
  Users,
} from "lucide-react";
import { Product } from "@/types/product";
import { Order } from "@/types/order";
import { StatsCardData } from "@/types/dashboard";

export const mockProducts: Product[] = [
  {
    id: "p001",
    name: "프리미엄 무선 이어폰",
    category: "전자기기",
    price: 89000,
    stock: 150,
    status: "active",
    imageUrl: "https://placehold.co/40x40/e2e8f0/94a3b8?text=P",
    createdAt: "2024-03-15",
  },
  {
    id: "p002",
    name: "스마트 워치 SE",
    category: "전자기기",
    price: 249000,
    stock: 0,
    status: "outOfStock",
    imageUrl: "https://placehold.co/40x40/e2e8f0/94a3b8?text=S",
    createdAt: "2024-02-20",
  },
  {
    id: "p003",
    name: "유기농 그린티 세트",
    category: "식품",
    price: 32000,
    stock: 430,
    status: "active",
    imageUrl: "https://placehold.co/40x40/e2e8f0/94a3b8?text=T",
    createdAt: "2024-04-01",
  },
  {
    id: "p004",
    name: "핸드메이드 도자기 머그",
    category: "생활용품",
    price: 45000,
    stock: 28,
    status: "inactive",
    imageUrl: "https://placehold.co/40x40/e2e8f0/94a3b8?text=M",
    createdAt: "2024-01-10",
  },
  {
    id: "p005",
    name: "요가 매트 프로",
    category: "스포츠",
    price: 68000,
    stock: 75,
    status: "active",
    imageUrl: "https://placehold.co/40x40/e2e8f0/94a3b8?text=Y",
    createdAt: "2024-03-28",
  },
];

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    customerName: "김민준",
    productName: "프리미엄 무선 이어폰",
    amount: 89000,
    status: "delivered",
    createdAt: "2024-04-08",
  },
  {
    id: "ORD-002",
    customerName: "이서연",
    productName: "요가 매트 프로",
    amount: 68000,
    status: "shipped",
    createdAt: "2024-04-09",
  },
  {
    id: "ORD-003",
    customerName: "박지호",
    productName: "유기농 그린티 세트",
    amount: 64000,
    status: "processing",
    createdAt: "2024-04-09",
  },
  {
    id: "ORD-004",
    customerName: "최수아",
    productName: "스마트 워치 SE",
    amount: 249000,
    status: "pending",
    createdAt: "2024-04-10",
  },
  {
    id: "ORD-005",
    customerName: "정도윤",
    productName: "핸드메이드 도자기 머그",
    amount: 45000,
    status: "cancelled",
    createdAt: "2024-04-07",
  },
];

export const mockStatsData: StatsCardData[] = [
  {
    title: "총 매출",
    value: "₩48,520,000",
    change: "+12.5%",
    changeType: "increase",
    icon: TrendingUp,
  },
  {
    title: "총 주문",
    value: "1,284",
    change: "+8.2%",
    changeType: "increase",
    icon: ShoppingCart,
  },
  {
    title: "등록 상품",
    value: "342",
    change: "+3.1%",
    changeType: "increase",
    icon: Package,
  },
  {
    title: "가입 회원",
    value: "8,921",
    change: "-1.4%",
    changeType: "decrease",
    icon: Users,
  },
];
