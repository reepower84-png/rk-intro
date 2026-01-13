import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "로켓콜 - 방문 보장형 프리미엄 확정 DB",
  description: "방문 확정 고객 콜 서비스를 제공하는 로켓콜입니다. 부동산, 보험, 병원, 프랜차이즈, 정책자금, 변호사, 자동차 딜러 등 다양한 분야의 확정 DB를 제공합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
