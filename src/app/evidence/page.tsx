"use client";
import React, { useState } from 'react';
import { BookOpen, FileText, Calendar, ExternalLink } from 'lucide-react';
import { evidenceData } from '@/data/evidence';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['전체', '견관절(어깨)', '척추(허리/목)', '고관절/슬관절(하지)', '임상영양학', '일반재활'];

export default function EvidencePage() {
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const filteredEvidence = evidenceData
    .filter(item => selectedCategory === '전체' ? true : item.category === selectedCategory)
    .sort((a, b) => b.year - a.year);

  return (
    <div className="py-4 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-800">
          <BookOpen className="text-indigo-600" /> 학술 근거 라이브러리
        </h1>
        <p className="text-slate-500 text-sm mt-1">PreHab-Log의 알고리즘과 처방을 뒷받침하는 25개의 공식 임상 논문 및 가이드라인입니다.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === category
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        <AnimatePresence>
          {filteredEvidence.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm hover:shadow-md transition-all relative"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-md">
                  {item.category}
                </span>
                <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <Calendar size={12} /> {item.year}
                </span>
              </div>
              
              <h3 className="font-extrabold text-slate-800 text-sm md:text-base leading-tight mb-2 group-hover:text-indigo-700 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-xs font-medium text-slate-500 mb-4 pb-4 border-b border-slate-100 italic">
                출처: {item.source}
              </p>

              <div className="space-y-3">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <FileText size={12} /> 연구 요약
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {item.description}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <BookOpen size={12} /> 앱 내 임상 적용
                  </h4>
                  <p className="text-xs text-emerald-800 leading-relaxed font-bold bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                    {item.clinicalApplication}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
