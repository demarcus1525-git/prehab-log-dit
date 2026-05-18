export interface ClinicalLogicTree {
  category: string;
  steps: Record<string, DiagnosticStep>;
}

export interface DiagnosticStep {
  id: string;
  question: string;
  options: {
    text: string;
    nextStep: string;
  }[];
}

export interface Prescription {
  diagnosisCode: string;
  name: string;
  clinicalTest: string; // 도출 근거가 된 임상 평가법 (예: Neer Test)
  focusMuscle: string;
  muscleId: string;
  
  // 일반 환자용 운동
  exerciseVideo: string;
  youtubeQuery: string;
  
  // 전문가용 임상 기법 (관절 가동술 등)
  professionalVideo: string;
  professionalQuery: string;

  proTip: string;
  nutrition: {
    target: string;
    recommendation: string;
    keyword: string;
  };
  evidence: string;
}
