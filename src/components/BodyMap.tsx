"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface BodyMapProps {
  onSelectPart: (partId: string, partName: string) => void;
}

export default function BodyMap({ onSelectPart }: BodyMapProps) {
  const [view, setView] = useState<'front' | 'back'>('front');
  const [hovered, setHovered] = useState<{id: string, name: string} | null>(null);

  const handleZone = (id: string, name: string) => {
    return {
      onClick: () => onSelectPart(id, name),
      onMouseEnter: () => setHovered({ id, name }),
      onMouseLeave: () => setHovered(null),
      className: "cursor-pointer transition-all duration-200"
    };
  };

  const isH = (id: string) => hovered?.id === id;
  const getFill = (id: string) => isH(id) ? "#007AFF" : "#bfdbfe";

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden">
      
      <div className="flex justify-between items-center w-full mb-6">
        <div>
          <h3 className="font-bold text-slate-800 text-lg">어디가 불편하신가요?</h3>
          <p className="text-xs text-slate-500">인체 모형에서 통증 부위를 터치하세요.</p>
        </div>
        <button 
          onClick={() => setView(view === 'front' ? 'back' : 'front')}
          className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full text-xs font-bold transition-colors shadow-sm"
        >
          <RotateCcw size={14} />
          {view === 'front' ? '뒷면 보기' : '앞면 보기'}
        </button>
      </div>
      
      <div className="relative w-64 h-[450px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full absolute inset-0 flex items-center justify-center"
          >
            <svg viewBox="0 0 200 450" className="w-full h-full drop-shadow-lg">
              {view === 'front' ? (
                // --- FRONT VIEW ---
                <>
                  {/* Silhouette Base */}
                  <path d="M100 20 C80 20, 80 60, 100 60 C120 60, 120 20, 100 20 Z" fill="#e2e8f0" />
                  <path d="M90 60 L110 60 L110 80 L90 80 Z" fill="#e2e8f0" />
                  <path d="M60 80 L140 80 C150 120, 140 180, 120 220 L80 220 C60 180, 50 120, 60 80 Z" fill="#f1f5f9" />
                  <path d="M60 80 C40 100, 30 150, 40 200 L55 200 C45 150, 55 100, 60 80 Z" fill="#e2e8f0" />
                  <path d="M140 80 C160 100, 170 150, 160 200 L145 200 C155 150, 145 100, 140 80 Z" fill="#e2e8f0" />
                  <path d="M80 220 C70 280, 60 360, 70 400 L85 400 C80 300, 95 240, 95 220 Z" fill="#e2e8f0" />
                  <path d="M120 220 C130 280, 140 360, 130 400 L115 400 C120 300, 105 240, 105 220 Z" fill="#e2e8f0" />
                  <path d="M70 400 L85 400 L90 420 L65 420 Z" fill="#e2e8f0" />
                  <path d="M130 400 L115 400 L110 420 L135 420 Z" fill="#e2e8f0" />

                  {/* ZONES */}
                  <g {...handleZone('neck_front', '목 앞면')}>
                    <rect x="90" y="60" width="20" height="20" fill={getFill('neck_front')} opacity={isH('neck_front')?0.8:0.3} rx="5"/>
                  </g>
                  <g {...handleZone('chest', '가슴 (대흉근)')}>
                    <path d="M70 85 Q100 105 130 85 L130 115 Q100 125 70 115 Z" fill={getFill('chest')} opacity={isH('chest')?0.8:0.3}/>
                  </g>
                  <g {...handleZone('shoulder', '어깨 (전면)')}>
                    <circle cx="55" cy="95" r="12" fill={getFill('shoulder')} opacity={isH('shoulder')?0.8:0.4}/>
                    <circle cx="145" cy="95" r="12" fill={getFill('shoulder')} opacity={isH('shoulder')?0.8:0.4}/>
                  </g>
                  <g {...handleZone('abdomen', '복부 (코어)')}>
                    <rect x="75" y="125" width="50" height="60" fill={getFill('abdomen')} opacity={isH('abdomen')?0.8:0.3} rx="10"/>
                  </g>
                  <g {...handleZone('hip', '사타구니/고관절')}>
                    <path d="M75 195 Q100 220 125 195 L115 220 Q100 230 85 220 Z" fill={getFill('hip')} opacity={isH('hip')?0.8:0.4}/>
                  </g>
                  <g {...handleZone('thigh_front', '넙다리 앞면 (대퇴사두근)')}>
                    <rect x="70" y="230" width="22" height="70" fill={getFill('thigh_front')} opacity={isH('thigh_front')?0.8:0.3} rx="8"/>
                    <rect x="108" y="230" width="22" height="70" fill={getFill('thigh_front')} opacity={isH('thigh_front')?0.8:0.3} rx="8"/>
                  </g>
                  <g {...handleZone('knee', '무릎')}>
                    <circle cx="80" cy="315" r="10" fill={getFill('knee')} opacity={isH('knee')?0.8:0.4}/>
                    <circle cx="120" cy="315" r="10" fill={getFill('knee')} opacity={isH('knee')?0.8:0.4}/>
                  </g>
                  <g {...handleZone('shin', '정강이')}>
                    <rect x="72" y="335" width="16" height="55" fill={getFill('shin')} opacity={isH('shin')?0.8:0.3} rx="5"/>
                    <rect x="112" y="335" width="16" height="55" fill={getFill('shin')} opacity={isH('shin')?0.8:0.3} rx="5"/>
                  </g>
                  <g {...handleZone('ankle_front', '발목/발등')}>
                    <rect x="68" y="400" width="20" height="15" fill={getFill('ankle_front')} opacity={isH('ankle_front')?0.8:0.4} rx="3"/>
                    <rect x="112" y="400" width="20" height="15" fill={getFill('ankle_front')} opacity={isH('ankle_front')?0.8:0.4} rx="3"/>
                  </g>
                </>
              ) : (
                // --- BACK VIEW ---
                <>
                  <path d="M100 20 C80 20, 80 60, 100 60 C120 60, 120 20, 100 20 Z" fill="#cbd5e1" />
                  <path d="M90 60 L110 60 L110 80 L90 80 Z" fill="#cbd5e1" />
                  <path d="M60 80 L140 80 C150 120, 140 180, 120 220 L80 220 C60 180, 50 120, 60 80 Z" fill="#e2e8f0" />
                  <path d="M60 80 C40 100, 30 150, 40 200 L55 200 C45 150, 55 100, 60 80 Z" fill="#cbd5e1" />
                  <path d="M140 80 C160 100, 170 150, 160 200 L145 200 C155 150, 145 100, 140 80 Z" fill="#cbd5e1" />
                  <path d="M80 220 C70 280, 60 360, 70 400 L85 400 C80 300, 95 240, 95 220 Z" fill="#cbd5e1" />
                  <path d="M120 220 C130 280, 140 360, 130 400 L115 400 C120 300, 105 240, 105 220 Z" fill="#cbd5e1" />
                  <path d="M70 400 L85 400 L90 420 L65 420 Z" fill="#cbd5e1" />
                  <path d="M130 400 L115 400 L110 420 L135 420 Z" fill="#cbd5e1" />

                  {/* ZONES */}
                  <g {...handleZone('neck_back', '뒷목 (경추)')}>
                    <rect x="90" y="55" width="20" height="25" fill={getFill('neck_back')} opacity={isH('neck_back')?0.8:0.3} rx="5"/>
                  </g>
                  <g {...handleZone('upper_back', '등 (견갑골/승모근)')}>
                    <path d="M70 85 Q100 105 130 85 L125 130 Q100 140 75 130 Z" fill={getFill('upper_back')} opacity={isH('upper_back')?0.8:0.3}/>
                  </g>
                  <g {...handleZone('spine', '허리 (요추)')}>
                    <rect x="75" y="135" width="50" height="50" fill={getFill('spine')} opacity={isH('spine')?0.8:0.4} rx="8"/>
                  </g>
                  <g {...handleZone('glutes', '엉덩이 (둔근)')}>
                    <path d="M70 190 Q100 180 130 190 L130 225 Q100 240 70 225 Z" fill={getFill('glutes')} opacity={isH('glutes')?0.8:0.3}/>
                  </g>
                  <g {...handleZone('thigh_back', '넙다리 뒷면 (햄스트링)')}>
                    <rect x="70" y="235" width="22" height="70" fill={getFill('thigh_back')} opacity={isH('thigh_back')?0.8:0.3} rx="8"/>
                    <rect x="108" y="235" width="22" height="70" fill={getFill('thigh_back')} opacity={isH('thigh_back')?0.8:0.3} rx="8"/>
                  </g>
                  <g {...handleZone('calf', '종아리 (비복근)')}>
                    <rect x="70" y="320" width="20" height="60" fill={getFill('calf')} opacity={isH('calf')?0.8:0.3} rx="10"/>
                    <rect x="110" y="320" width="20" height="60" fill={getFill('calf')} opacity={isH('calf')?0.8:0.3} rx="10"/>
                  </g>
                  <g {...handleZone('heel', '발뒤꿈치/아킬레스건')}>
                    <rect x="72" y="385" width="14" height="25" fill={getFill('heel')} opacity={isH('heel')?0.8:0.4} rx="4"/>
                    <rect x="114" y="385" width="14" height="25" fill={getFill('heel')} opacity={isH('heel')?0.8:0.4} rx="4"/>
                  </g>
                </>
              )}
            </svg>
          </motion.div>
        </AnimatePresence>

        {/* Hover Tooltip Overlay */}
        {hovered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 bg-blue-700 text-white px-5 py-2.5 rounded-full text-base font-extrabold shadow-xl pointer-events-none z-10 whitespace-nowrap border-2 border-white/20"
          >
            선택 부위: {hovered.name}
          </motion.div>
        )}
      </div>
    </div>
  );
}
