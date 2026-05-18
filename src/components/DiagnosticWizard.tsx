"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClinicalLogicTree, Prescription } from '@/data/rehab';
import { prescriptionData } from '@/data/logic';

interface Props {
  logicTree: ClinicalLogicTree;
  onComplete: (result: Prescription) => void;
}

export default function DiagnosticWizard({ logicTree, onComplete }: Props) {
  const firstKey = Object.keys(logicTree.steps)[0];
  const [currentStepId, setCurrentStepId] = useState(firstKey);
  const [history, setHistory] = useState<string[]>([]);
  
  useEffect(() => {
    setCurrentStepId(Object.keys(logicTree.steps)[0]);
    setHistory([]);
  }, [logicTree]);

  const currentStep = logicTree.steps[currentStepId];

  const allKeys = Object.keys(logicTree.steps);
  const currentIndex = allKeys.indexOf(currentStepId);
  const progressPercentage = Math.max(10, ((currentIndex + 1) / allKeys.length) * 100);

  const handleOptionClick = (nextStep: string) => {
    if (nextStep.startsWith("result_")) {
      const result = prescriptionData[nextStep];
      if (result) {
        onComplete(result);
      }
    } else {
      setHistory([...history, currentStepId]);
      setCurrentStepId(nextStep);
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(history.slice(0, -1));
      setCurrentStepId(prev);
    }
  };

  if (!currentStep) return null;

  return (
    <div className="w-full max-w-xl mx-auto mt-4">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{logicTree.category} 평가</span>
          <span className="text-[10px] font-bold text-slate-400 tracking-widest">설문 {currentIndex + 1} / {allKeys.length}</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-electric"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStepId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-slate-100 min-h-[300px] flex flex-col"
        >
          <h2 className="text-xl font-bold text-slate-800 mb-8 leading-snug break-keep">
            {currentStep.question}
          </h2>

          <div className="space-y-4 mt-auto">
            {currentStep.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionClick(opt.nextStep)}
                className="w-full text-left p-4 rounded-2xl border-2 border-slate-100 hover:border-blue-electric hover:bg-blue-50 transition-all group active:scale-[0.98]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-700 group-hover:text-blue-700">{opt.text}</span>
                  <span className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <button 
              onClick={handleBack}
              className="mt-6 text-sm text-slate-400 hover:text-slate-600 text-center font-medium"
            >
              이전 질문으로
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
