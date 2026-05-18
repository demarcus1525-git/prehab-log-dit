"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BookOpen, Utensils, PlayCircle, AlertTriangle, ExternalLink, Stethoscope } from 'lucide-react';
import { Prescription } from '@/data/rehab';
import Link from 'next/link';

export default function PrescriptionResult({ data, onReset }: { data: Prescription, onReset: () => void }) {
  const isSevere = data.diagnosisCode.includes("Severe") || data.diagnosisCode === "위험 신호 (Red Flag)" || data.diagnosisCode.includes("Red Flag");

  const renderNutritionRecommendation = (text: string, keyword: string) => {
    if (!keyword) return text;
    const parts = text.split(new RegExp(`(${keyword})`, 'gi'));
    return (
      <>
        {parts.map((part, index) => 
          part.toLowerCase() === keyword.toLowerCase() ? (
            <Link key={index} href={`/nutrition?q=${encodeURIComponent(keyword)}`} className="text-emerald-600 font-extrabold underline decoration-emerald-300 underline-offset-2 hover:text-emerald-500 transition-colors">
              {part}
            </Link>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-4 md:p-6 bg-white shadow-2xl rounded-3xl border border-blue-50"
    >
      <div className="flex justify-between items-start mb-6 border-b pb-6">
        <div>
          <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">맞춤형 재활 처방전</h2>
          <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">분석 결과: {data.name}</h1>
          <p className="text-slate-500 mt-2 font-mono text-xs">국제질병분류 진단 코드: {data.diagnosisCode}</p>
        </div>
        <div className="bg-blue-50 p-3 rounded-2xl border border-blue-100 flex items-center gap-2">
           <Activity className="text-blue-600 animate-pulse" size={20} />
           <span className="text-blue-700 font-bold text-xs hidden md:inline">정밀 분석 완료</span>
        </div>
      </div>

      {isSevere && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
          <AlertTriangle className="text-red-500 mt-0.5 shrink-0" size={20} />
          <div>
            <h4 className="font-bold text-red-700 text-sm mb-1">전문의 진료 권장 (위험 신호)</h4>
            <p className="text-xs text-red-600">증상이 심각하여 즉각적인 영상의학적 검사 및 전문의 진료가 필요합니다. 무리한 운동을 멈추고 병원을 방문하세요.</p>
          </div>
        </div>
      )}

      {/* 임상 평가법 출처 표시 */}
      <div className="mb-6 bg-slate-800 text-white p-4 rounded-2xl flex items-center gap-3 shadow-md">
        <Stethoscope className="text-blue-300 shrink-0" size={24} />
        <div>
          <h4 className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1">적용된 이학적 임상 검사 (Physical Examination)</h4>
          <p className="text-sm font-medium">{data.clinicalTest}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* 해부학 이미지 (Google Image Search Link) */}
          <a 
            href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(data.focusMuscle + ' 해부학')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200 relative overflow-hidden group hover:border-blue-300 transition-colors block"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
             <div className="text-center p-6 z-10">
               <span className="text-blue-electric font-bold text-lg mb-2 block">{data.focusMuscle}</span>
               <p className="text-slate-400 text-xs">[인체 모형 타겟 부위]</p>
             </div>
             <motion.div 
               whileHover={{ scale: 1.05 }}
               className="absolute bottom-4 right-4 bg-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm border border-slate-200 text-blue-600 flex items-center gap-1"
             >
               해부학적 구조 검색 <ExternalLink size={12} />
             </motion.div>
          </a>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={16} className="text-slate-600" />
              <span className="text-[10px] font-bold text-slate-700 uppercase">학술적 근거</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed italic">
              {data.evidence}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          
          {/* 듀얼 영상 시스템: 일반 운동 vs 전문가 기법 */}
          <div className="grid grid-cols-2 gap-3">
            {/* 1. 일반 재활 운동 */}
            <a 
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(data.youtubeQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square bg-slate-900 hover:bg-slate-800 transition-colors rounded-2xl relative overflow-hidden group shadow-lg flex flex-col items-center justify-center p-4 text-center"
            >
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
               <motion.div whileHover={{ scale: 1.1 }} className="z-10 mb-2">
                 <PlayCircle size={36} className="text-red-500 drop-shadow-lg" />
               </motion.div>
               <span className="text-white font-bold text-xs z-10 leading-snug mb-1">{data.exerciseVideo}</span>
               <span className="absolute bottom-2 text-[9px] font-bold text-slate-300 bg-white/20 px-2 py-0.5 rounded-full z-10">
                 ▶ 자가 재활 운동
               </span>
            </a>

            {/* 2. 전문가 임상 기법 */}
            <a 
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(data.professionalQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square bg-indigo-900 hover:bg-indigo-800 transition-colors rounded-2xl relative overflow-hidden group shadow-lg flex flex-col items-center justify-center p-4 text-center"
            >
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
               <motion.div whileHover={{ scale: 1.1 }} className="z-10 mb-2">
                 <BookOpen size={32} className="text-indigo-300 drop-shadow-lg" />
               </motion.div>
               <span className="text-indigo-100 font-bold text-xs z-10 leading-snug mb-1">{data.professionalVideo}</span>
               <span className="absolute bottom-2 text-[9px] font-bold text-indigo-200 bg-black/40 px-2 py-0.5 rounded-full z-10">
                 ★ 물리치료사 전문 기법
               </span>
            </a>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-5 rounded-2xl text-white shadow-blue-200 shadow-xl relative overflow-hidden mt-2">
            <div className="absolute top-[-20px] right-[-20px] opacity-10">
              <Activity size={120} />
            </div>
            <h4 className="text-[10px] font-bold mb-2 flex items-center gap-2 tracking-widest text-blue-200">
              물리치료사 전문 소견
            </h4>
            <p className="text-sm font-medium leading-relaxed">
              "{data.proTip}"
            </p>
          </div>

          <div className="p-4 border border-emerald-100 bg-emerald-50 rounded-2xl mt-2">
            <h4 className="text-[10px] font-bold text-emerald-700 mb-2 flex items-center gap-1.5 tracking-wide">
              <Utensils size={14} /> 영양 시너지 효과: {data.nutrition.target}
            </h4>
            <p className="text-xs text-emerald-800 leading-snug font-medium">
              {renderNutritionRecommendation(data.nutrition.recommendation, data.nutrition.keyword)}
            </p>
            <p className="text-[9px] text-emerald-600 mt-2 opacity-80">* 밑줄 친 식재료를 클릭하면 맞춤 레시피를 검색합니다.</p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center border-t border-slate-100 pt-6">
        <button 
          onClick={onReset}
          className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors"
        >
          처음으로 돌아가기
        </button>
      </div>
    </motion.div>
  );
}
