import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TimeWise - 智能日程管理",
  description: "简洁优雅的日历与任务管理应用",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
