import { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "로그인 | 커머스 백오피스",
};

export default function LoginPage() {
  return <LoginForm />;
}
