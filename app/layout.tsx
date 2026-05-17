import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "스터디",
  description: "고등학생을 위한 5등급제 학습 코칭 및 공부 자료 커뮤니티",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <ThemeProvider />
        <header className="border-b bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link className="text-xl font-bold text-blue-700" href="/">
              스터디
            </Link>
            <div className="flex items-center gap-4">
              <nav className="hidden items-center gap-5 text-sm text-slate-600 md:flex">
                <Link href="/grades">성적 입력</Link>
                <Link href="/coaching">학습 코칭</Link>
                <Link href="/planner">플래너</Link>
                <Link href="/community">커뮤니티</Link>
                <Link href="/dashboard">대시보드</Link>
              </nav>
              <ThemeSwitcher />
            </div>
          </div>
        </header>
        <main className="mx-auto min-h-[calc(100vh-73px)] max-w-6xl px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
