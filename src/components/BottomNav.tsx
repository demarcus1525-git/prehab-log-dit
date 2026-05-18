"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Activity, Apple, BookOpen } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 px-4 py-3 flex justify-between items-center z-50 md:hidden pb-safe">
      <Link href="/" className={`flex flex-col items-center gap-1 flex-1 ${pathname === "/" ? "text-blue-electric" : "text-slate-400"}`}>
        <Home size={22} />
        <span className="text-[10px] font-bold">홈</span>
      </Link>
      <Link href="/diagnosis" className={`flex flex-col items-center gap-1 flex-1 ${pathname?.startsWith("/diagnosis") ? "text-blue-electric" : "text-slate-400"}`}>
        <Activity size={22} />
        <span className="text-[10px] font-bold">진단/처방</span>
      </Link>
      <Link href="/nutrition" className={`flex flex-col items-center gap-1 flex-1 ${pathname?.startsWith("/nutrition") ? "text-blue-electric" : "text-slate-400"}`}>
        <Apple size={22} />
        <span className="text-[10px] font-bold">영양/식단</span>
      </Link>
      <Link href="/evidence" className={`flex flex-col items-center gap-1 flex-1 ${pathname?.startsWith("/evidence") ? "text-indigo-600" : "text-slate-400"}`}>
        <BookOpen size={22} />
        <span className="text-[10px] font-bold">임상 근거</span>
      </Link>
    </nav>
  );
}
