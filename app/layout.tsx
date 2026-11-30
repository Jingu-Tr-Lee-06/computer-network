import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://informatics-study.vercel.app"),
  title: "정보 임용 연구소",
  description: "정보 임용 준비를 위한 웹 서브노트 및 네트워크 실시간 시뮬레이션 랩",
  openGraph: {
    title: "정보 임용 연구소",
    description: "정보 임용 준비를 위한 웹 서브노트 및 네트워크 실시간 시뮬레이션 랩",
    url: "https://informatics-study.vercel.app",
    siteName: "정보 임용 연구소",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "정보 임용 연구소",
    description: "정보 임용 준비를 위한 웹 서브노트 및 네트워크 실시간 시뮬레이션 랩",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}