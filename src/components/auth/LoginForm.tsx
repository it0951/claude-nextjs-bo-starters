"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginFormState {
  email: string;
  password: string;
  isLoading: boolean;
  showPassword: boolean;
  error: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [state, setState] = useState<LoginFormState>({
    email: "",
    password: "",
    isLoading: false,
    showPassword: false,
    error: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState((prev) => ({ ...prev, isLoading: true, error: "" }));

    // 목업 인증 (실제 환경에서는 API 호출로 교체)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (state.email === "admin@example.com" && state.password === "password") {
      router.push("/dashboard");
    } else {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "이메일 또는 비밀번호가 올바르지 않습니다.",
      }));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm">
        {/* 로고 */}
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Store className="h-6 w-6 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold">커머스 백오피스</h2>
          <p className="text-sm text-muted-foreground">관리자 계정으로 로그인하세요</p>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">로그인</CardTitle>
            <CardDescription>
              테스트 계정: admin@example.com / password
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* 이메일 */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  value={state.email}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  required
                  autoComplete="email"
                />
              </div>

              {/* 비밀번호 */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">비밀번호</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={state.showPassword ? "text" : "password"}
                    placeholder="비밀번호를 입력하세요"
                    value={state.password}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, password: e.target.value }))
                    }
                    required
                    autoComplete="current-password"
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full w-10 px-3 hover:bg-transparent"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        showPassword: !prev.showPassword,
                      }))
                    }
                  >
                    {state.showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              {/* 오류 메시지 */}
              {state.error && (
                <p className="text-sm text-destructive">{state.error}</p>
              )}

              {/* 로그인 버튼 */}
              <Button type="submit" className="w-full" disabled={state.isLoading}>
                {state.isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    로그인 중...
                  </>
                ) : (
                  "로그인"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
