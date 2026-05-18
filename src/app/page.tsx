import Link from 'next/link';
import { Activity, Apple, BookOpen, ChevronRight, ShieldCheck, Users, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-6 pb-20">
      <div className="bg-gradient-to-br from-blue-electric to-blue-800 p-8 rounded-3xl text-white shadow-xl shadow-blue-200/50 relative overflow-hidden">
        <div className="absolute top-[-20px] right-[-20px] opacity-10">
          <Activity size={150} />
        </div>
        <h1 className="text-3xl font-extrabold mb-3 leading-tight tracking-tight">근거 중심<br/>맞춤형 재활 가이드</h1>
        <p className="text-blue-100 mb-8 text-sm font-medium leading-relaxed">
          해부학적 모형을 통한 자가 진단과<br/>
          최신 임상 논문에 기반한 안전한 운동 처방.
        </p>
        <Link 
          href="/diagnosis"
          className="bg-white text-blue-electric px-6 py-3.5 rounded-full font-extrabold text-sm hover:bg-slate-50 transition-colors inline-flex items-center gap-2 shadow-lg active:scale-95"
        >
          진단 시작하기 <ChevronRight size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Link href="/nutrition" className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all group flex flex-col items-start justify-between min-h-[140px]">
          <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-4 group-hover:scale-110 transition-transform">
            <Apple size={20} />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 mb-1">기저질환 식단</h3>
            <p className="text-[10px] text-slate-400 font-medium">당뇨, 다이어트 맞춤 처방</p>
          </div>
        </Link>
        <Link href="/evidence" className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all group flex flex-col items-start justify-between min-h-[140px]">
          <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 mb-4 group-hover:scale-110 transition-transform">
            <BookOpen size={20} />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 mb-1">임상 논문 근거</h3>
            <p className="text-[10px] text-slate-400 font-medium">JOSPT, ACSM 기반</p>
          </div>
        </Link>
      </div>

      <div className="bg-slate-900 p-6 rounded-3xl text-white flex items-center justify-between shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck size={16} className="text-emerald-400" />
            <h3 className="text-xs font-bold text-slate-300">의료 비대면 솔루션</h3>
          </div>
          <p className="text-sm font-bold leading-snug text-slate-100">
            실제 임상 물리치료 및<br/>전문의 가이드라인 준수
          </p>
        </div>
      </div>

      {/* Middle Ad Banner Placeholder */}
      <div className="w-full bg-slate-900 border border-slate-800 py-6 rounded-2xl flex justify-center items-center my-6 shadow-lg">
        <div className="w-full max-w-[320px] h-[100px] bg-slate-800 rounded-xl flex flex-col items-center justify-center text-white border-2 border-dashed border-slate-700">
          <span className="text-sm font-black uppercase tracking-widest text-yellow-400 mb-1">Sponsor Space</span>
          <span className="text-[11px] font-bold text-slate-300">프리미엄 중앙 배너 광고 영역</span>
        </div>
      </div>

      {/* Team Info Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
          <Users size={120} />
        </div>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
            <Users size={16} />
          </div>
          <h2 className="text-sm font-extrabold text-slate-800 tracking-wide">PreHab-Log 프로젝트 팀</h2>
        </div>
        
        {/* 개발 배경 링크 */}
        <Link 
          href="/team/background"
          className="block bg-gradient-to-r from-slate-50 to-white hover:from-blue-50 hover:to-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-4 transition-colors group/link"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Heart size={14} className="text-red-400" /> 개발 배경 스토리
            </h3>
            <ChevronRight size={16} className="text-slate-300 group-hover/link:text-blue-500 transition-colors" />
          </div>
          <p className="text-sm font-extrabold text-slate-800 leading-snug">
            "근거는 확실하게, 관리는 간편하게.<br/>탁성공론 (卓成功論)의 시작"
          </p>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">클릭하여 개발 과정 사진 및 상세 스토리 보기</p>
        </Link>

        {/* 팀원 프로필 링크 */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Team Members</h3>
          <div className="flex flex-wrap gap-2">
            <Link 
              href="/team/cheon" 
              className="flex-1 bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md px-3 py-2.5 rounded-xl text-center transition-all group/member"
            >
              <div className="w-10 h-10 bg-slate-100 rounded-full mx-auto mb-2 flex items-center justify-center group-hover/member:bg-blue-50">
                <span className="text-sm font-extrabold text-slate-500 group-hover/member:text-blue-600">천</span>
              </div>
              <span className="text-xs font-bold text-slate-700 block">천대성</span>
              <span className="text-[9px] text-slate-400 font-medium">프로필 보기</span>
            </Link>
            
            <Link 
              href="/team/tak" 
              className="flex-1 bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md px-3 py-2.5 rounded-xl text-center transition-all group/member"
            >
              <div className="w-10 h-10 bg-slate-100 rounded-full mx-auto mb-2 flex items-center justify-center group-hover/member:bg-blue-50">
                <span className="text-sm font-extrabold text-slate-500 group-hover/member:text-blue-600">탁</span>
              </div>
              <span className="text-xs font-bold text-slate-700 block">탁현</span>
              <span className="text-[9px] text-slate-400 font-medium">프로필 보기</span>
            </Link>
          </div>
        </div>

      </div>

      {/* Legal Disclaimer (고소 방지용 면책 조항) */}
      <div className="mt-8 text-center px-4 bg-slate-50 rounded-2xl py-4 border border-slate-200 shadow-sm">
        <p className="text-[10px] text-slate-500 font-bold mb-1">⚠️ 의학적 면책 조항 (Legal Disclaimer)</p>
        <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
          본 애플리케이션(PreHab-Log)에서 제공하는 자가 진단 결과 및 의학적 정보는 참고용이며 100% 정확한 정보가 아닙니다.<br/>
          정확한 질병의 진단과 치료를 위해서는 반드시 병원을 방문하여 <span className="font-bold text-slate-500">전문의(의사)의 진료</span>를 받으셔야 합니다.
        </p>
      </div>
    </div>
  );
}
