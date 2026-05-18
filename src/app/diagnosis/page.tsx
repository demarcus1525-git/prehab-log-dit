"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BodyMap from '@/components/BodyMap';
import DiagnosticWizard from '@/components/DiagnosticWizard';
import PrescriptionResult from '@/components/PrescriptionResult';
import { shoulderLogic, spineLogic, hipLogic, getGenericLogic } from '@/data/logic';
import { ClinicalLogicTree, Prescription } from '@/data/rehab';
import { Activity, ArrowLeft } from 'lucide-react';

export default function DiagnosisPage() {
  const [selectedPart, setSelectedPart] = useState<{id: string, name: string} | null>(null);
  const [result, setResult] = useState<Prescription | null>(null);

  const getLogicTree = (): ClinicalLogicTree | null => {
    if (!selectedPart) return null;
    if (selectedPart.id === 'shoulder') return shoulderLogic;
    if (selectedPart.id === 'spine') return spineLogic;
    if (selectedPart.id === 'hip') return hipLogic;
    
    // For all newly added parts, generate the generic robust 10-step logic
    return getGenericLogic(selectedPart.name);
  };

  const handleReset = () => {
    setResult(null);
    setSelectedPart(null);
  };

  return (
    <div className="min-h-full py-4 pb-20">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-800">
            <Activity className="text-blue-electric" /> 자가 진단 및 처방
          </h1>
          <p className="text-slate-500 text-[11px] mt-1">앞/뒤 인체 모형에서 부위를 상세하게 선택하세요.</p>
        </div>
        {(selectedPart || result) && (
          <button onClick={handleReset} className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors text-xs font-bold bg-white p-2 px-3 rounded-full shadow-sm border border-slate-200 active:scale-95">
            <ArrowLeft size={14} /> 처음으로
          </button>
        )}
      </div>

      {!selectedPart ? (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <BodyMap onSelectPart={(id, name) => setSelectedPart({id, name})} />
        </motion.div>
      ) : !result ? (
        <DiagnosticWizard logicTree={getLogicTree()!} onComplete={setResult} />
      ) : (
        <PrescriptionResult data={result} onReset={handleReset} />
      )}
    </div>
  );
}
