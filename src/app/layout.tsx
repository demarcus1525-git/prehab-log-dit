import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PreHab-Log: 근거 중심 재활 가이드 MVP",
  description: "Medical Dashboard for Physical Therapy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${inter.className} bg-slate-50 text-slate-900 pb-20 min-h-screen flex flex-col`}>
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-electric flex items-center justify-center text-white font-bold">R</div>
              <span className="font-bold text-lg text-slate-800">PreHab-Log</span>
            </div>
            <div className="text-xs text-slate-500 font-medium px-3 py-1 bg-slate-100 rounded-full">
              전문가용 대시보드
            </div>
          </div>
        </header>

        {/* Top Ad Banner Placeholder */}
        <div className="w-full bg-slate-900 border-b border-slate-800 py-3 flex items-center justify-center shadow-md">
          <div className="border-2 border-dashed border-slate-700 rounded-lg px-8 py-2 flex flex-col items-center justify-center text-white">
            <span className="text-xs font-black uppercase tracking-widest mb-1 text-yellow-400">Advertisement</span>
            <span className="text-[10px] font-bold text-slate-300">상단 배너 광고 영역 (320x50)</span>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-6">
          {children}
        </main>

        {/* Safety Disclaimer */}
        <div className="w-full bg-slate-100 text-slate-500 text-[10px] text-center p-3 border-t border-slate-200">
          본 서비스는 자가 진단 및 참고용이며 의료 진단을 대신할 수 없습니다.<br/>
          심한 통증이나 마비 증상이 있을 경우 즉시 전문의의 진료를 받으시기 바랍니다.
        </div>

        {/* Global Bottom Ad Placeholder */}
        <div className="w-full bg-slate-900 border-t border-slate-800 py-3 flex items-center justify-center mb-16 md:mb-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <div className="w-[320px] h-[50px] bg-slate-800 rounded flex flex-col items-center justify-center text-white border-2 border-dashed border-slate-700">
            <span className="text-xs font-black uppercase tracking-widest text-yellow-400 mb-0.5">Advertisement</span>
            <span className="text-[10px] font-bold text-slate-300">하단 배너 광고 영역</span>
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </body>
    </html>
  );
}
