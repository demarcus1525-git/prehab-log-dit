import { ClinicalLogicTree, Prescription } from "./rehab";

export const shoulderLogic: ClinicalLogicTree = {
  category: "어깨 관절",
  steps: {
    s1: { id: "s1", question: "1. 평소 가만히 있을 때 어깨 통증의 정도는 어느 정도인가요?", options: [{ text: "통증 없음 또는 뻐근함", nextStep: "s2" }, { text: "가만히 있어도 쑤시고 아픔", nextStep: "s2" }] },
    s2: { id: "s2", question: "2. 아픈 쪽 어깨로 누워 잘 때 통증 때문에 잠에서 깬 적이 있나요?", options: [{ text: "전혀 없다", nextStep: "s3" }, { text: "가끔 또는 자주 깬다 (야간통)", nextStep: "s3" }] },
    s3: { id: "s3", question: "3. 높은 선반에 있는 물건을 꺼낼 때 통증이 발생하나요?", options: [{ text: "거의 아프지 않다", nextStep: "s4" }, { text: "팔을 올릴 때 심하게 아프다", nextStep: "s4" }] },
    s4: { id: "s4", question: "4. 등 뒤로 손을 돌려 허리춤을 만지거나 속옷 끈을 푸는 동작이 힘든가요?", options: [{ text: "문제없이 가능하다", nextStep: "s5" }, { text: "통증이 있거나 뻣뻣해서 안 닿는다", nextStep: "s5" }] },
    s5: { id: "s5", question: "5. 머리를 빗거나 감을 때 팔을 올리기 힘든가요?", options: [{ text: "수월하다", nextStep: "s6" }, { text: "힘들거나 다른 팔로 돕는다", nextStep: "s6" }] },
    s6: { id: "s6", question: "6. 무거운 물건을 들어 올릴 때 팔에 힘이 빠지는 느낌이 드나요?", options: [{ text: "힘은 정상이다", nextStep: "s7" }, { text: "힘이 툭 빠지거나 들어올릴 수 없다", nextStep: "s7" }] },
    s7: { id: "s7", question: "7. 팔을 옆으로 들어 올릴 때 특정 각도에서만 유독 아픈가요?", options: [{ text: "그렇지 않다", nextStep: "s8" }, { text: "특정 각도에서 심하게 아프다", nextStep: "s8" }] },
    s8: { id: "s8", question: "8. 어깨에서 뼈가 갈리는 소리와 함께 통증이 동반되나요?", options: [{ text: "소리는 나지만 아프진 않다", nextStep: "s9" }, { text: "소리와 함께 날카로운 통증이 있다", nextStep: "s9" }] },
    s9: { id: "s9", question: "9. 다른 사람이 내 팔을 위로 올려줄 때 끝까지 올라가나요?", options: [{ text: "아프긴 해도 끝까지 올라간다", nextStep: "s10_A" }, { text: "뻣뻣하게 굳어서 다른 사람이 올려도 안 올라간다", nextStep: "result_frozen_shoulder" }] },
    s10_A: { id: "s10_A", question: "10. 종합적으로 판단할 때, 팔에 힘이 빠지는 증상이 찌르는 듯한 통증보다 더 심각한가요?", options: [{ text: "아니요, 특정 자세에서의 찌르는 통증이 주원인입니다", nextStep: "result_impingement" }, { text: "네, 통증도 있지만 팔을 들어올릴 근력 자체가 부족합니다", nextStep: "result_rotator_cuff" }] }
  }
};

export const spineLogic: ClinicalLogicTree = {
  category: "요추 (허리)",
  steps: {
    l1: { id: "l1", question: "1. 허리 통증이 주로 어디에 집중되어 있나요?", options: [{ text: "허리 주변만 아프다", nextStep: "l2" }, { text: "엉덩이나 다리까지 타고 내려간다 (방사통)", nextStep: "l2" }] },
    l2: { id: "l2", question: "2. 허리를 앞으로 숙일 때 통증이 심해지나요?", options: [{ text: "오히려 편해지거나 비슷하다", nextStep: "l3" }, { text: "극심하게 아프다", nextStep: "l3" }] },
    l3: { id: "l3", question: "3. 반대로 허리를 뒤로 젖힐 때 통증이 심해지나요?", options: [{ text: "별로 안 아프다", nextStep: "l4" }, { text: "뒤로 젖힐 때 아프다", nextStep: "l4" }] },
    l4: { id: "l4", question: "4. 아침에 일어날 때 허리가 뻣뻣하지만 움직이면 좀 나아지나요?", options: [{ text: "항상 아프다", nextStep: "l5" }, { text: "아침에 뻣뻣하고 활동하면 풀린다", nextStep: "l5" }] },
    l5: { id: "l5", question: "5. 의자에 오래 앉아 있을 때 허리 통증이 악화되나요?", options: [{ text: "앉아 있으면 편하다", nextStep: "l6" }, { text: "앉아 있으면 아파서 일어나야 한다", nextStep: "l6" }] },
    l6: { id: "l6", question: "6. 걷거나 서 있을 때 다리가 저려 쉬어야 하나요?", options: [{ text: "계속 걸을 수 있다", nextStep: "l7" }, { text: "조금만 걸어도 쉬어야 한다", nextStep: "l7" }] },
    l7: { id: "l7", question: "7. 기침이나 재채기를 할 때 허리에 찌릿하는 통증이 있나요?", options: [{ text: "없다", nextStep: "l8" }, { text: "기침할 때 허리가 울린다", nextStep: "l8" }] },
    l8: { id: "l8", question: "8. 똑바로 누워서 한쪽 다리를 뻗은 채 위로 들어 올릴 때 당기는 통증이 있나요?", options: [{ text: "잘 올라간다", nextStep: "l9" }, { text: "당기고 저려서 올리기 힘들다", nextStep: "l9" }] },
    l9: { id: "l9", question: "9. 최근 들어 다리의 감각이 무뎌지거나 발가락 힘이 빠지는 증상이 있나요?", options: [{ text: "감각과 힘은 정상이다", nextStep: "l10_A" }, { text: "힘이 빠지고 감각이 둔하다", nextStep: "result_spine_emergency" }] },
    l10_A: { id: "l10_A", question: "10. 어느 자세에서 가장 통증이 완화되나요?", options: [{ text: "누워서 무릎을 굽히고 있을 때", nextStep: "result_disc" }, { text: "허리를 숙이고 앉아 있거나 기대어 섰을 때", nextStep: "result_stenosis" }] }
  }
};

export const hipLogic: ClinicalLogicTree = {
  category: "골반 및 고관절",
  steps: {
    h1: { id: "h1", question: "1. 걸을 때 사타구니 안쪽이 아픈가요?", options: [{ text: "아니다", nextStep: "h2" }, { text: "그렇다", nextStep: "h2" }] },
    h2: { id: "h2", question: "2. 계단을 오를 때 통증이 심해지나요?", options: [{ text: "아니다", nextStep: "h3" }, { text: "그렇다", nextStep: "h3" }] },
    h3: { id: "h3", question: "3. 양반다리를 할 때 통증이나 제한이 있나요?", options: [{ text: "아니다", nextStep: "h4" }, { text: "다리를 벌리기 힘들다", nextStep: "h4" }] },
    h4: { id: "h4", question: "4. 아침에 고관절이 뻣뻣한 조조강직 증상이 있나요?", options: [{ text: "아니다", nextStep: "h5" }, { text: "그렇다", nextStep: "h5" }] },
    h5: { id: "h5", question: "5. 걸을 때 무의식적으로 절뚝거리게 되나요?", options: [{ text: "정상 보행", nextStep: "h6" }, { text: "절뚝거린다", nextStep: "h6" }] },
    h6: { id: "h6", question: "6. 차에서 밖으로 다리를 뻗을 때 아픈가요?", options: [{ text: "아니다", nextStep: "h7" }, { text: "그렇다", nextStep: "h7" }] },
    h7: { id: "h7", question: "7. 바지나 양말을 신기 위해 발을 만질 때 고관절이 걸리는 느낌이 있나요?", options: [{ text: "아니다", nextStep: "h8" }, { text: "걸린다", nextStep: "h8" }] },
    h8: { id: "h8", question: "8. 옆으로 누워 잘 때 골반 바깥쪽 뼈 부위가 아픈가요?", options: [{ text: "아니다", nextStep: "h9" }, { text: "바깥 뼈 부위가 몹시 아프다", nextStep: "h9" }] },
    h9: { id: "h9", question: "9. 고관절에서 걸을 때마다 '뚝뚝' 소리가 나나요?", options: [{ text: "안 난다", nextStep: "h10_A" }, { text: "소리가 난다", nextStep: "result_snapping_hip" }] },
    h10_A: { id: "h10_A", question: "10. 주된 통증 부위가 어디에 더 가깝습니까?", options: [{ text: "사타구니 안쪽 (연골 마모 의심)", nextStep: "result_hip_oa" }, { text: "골반 바깥쪽 뼈", nextStep: "result_trochanteric_bursitis" }] }
  }
};

export const getGenericLogic = (partName: string): ClinicalLogicTree => {
  return {
    category: `${partName} 통증 평가`,
    steps: {
      g1: { id: "g1", question: `1. ${partName} 부위의 통증이 언제 시작되었나요?`, options: [{ text: "최근에 갑자기 (급성)", nextStep: "g2" }, { text: "3개월 이상 지속됨 (만성)", nextStep: "g2" }] },
      g2: { id: "g2", question: `2. 통증 발생 전 부딪히거나 넘어지는 등의 외상이 있었나요?`, options: [{ text: "아니요", nextStep: "g3" }, { text: "네", nextStep: "g3" }] },
      g3: { id: "g3", question: `3. 가만히 쉬고 있을 때도 ${partName} 부위가 욱신거리나요?`, options: [{ text: "움직일 때만 주로 아프다", nextStep: "g4" }, { text: "가만히 있어도 쑤신다", nextStep: "g4" }] },
      g4: { id: "g4", question: `4. 아침에 일어났을 때 유독 해당 부위가 뻣뻣하게 굳는 느낌이 있나요?`, options: [{ text: "아니다", nextStep: "g5" }, { text: "그렇다", nextStep: "g5" }] },
      g5: { id: "g5", question: `5. 해당 부위가 시각적으로 붓거나 만졌을 때 열감이 있나요?`, options: [{ text: "없다", nextStep: "g6" }, { text: "붓고 뜨겁다", nextStep: "g6" }] },
      g6: { id: "g6", question: `6. 힘을 주어 움직일 때 특정 근육결을 따라 당기는 느낌이 드나요?`, options: [{ text: "아니다", nextStep: "g7" }, { text: "그렇다", nextStep: "g7" }] },
      g7: { id: "g7", question: `7. 통증 부위를 손가락으로 누르면 몹시 아픈 압통점(Trigger point)이 있나요?`, options: [{ text: "없다", nextStep: "g8" }, { text: "누르면 몹시 아프다", nextStep: "g8" }] },
      g8: { id: "g8", question: `8. 스트레칭으로 해당 부위를 늘려주면 통증이 오히려 줄어드나요?`, options: [{ text: "늘리면 더 아프다", nextStep: "g9" }, { text: "늘리면 시원해진다", nextStep: "g9" }] },
      g9: { id: "g9", question: `9. 통증과 함께 감각이 둔해지거나 찌릿찌릿 저린 느낌이 동반되나요?`, options: [{ text: "없다", nextStep: "g10" }, { text: "저리다 (신경 압박 증상)", nextStep: "result_generic_nerve" }] },
      g10: { id: "g10", question: `10. 전반적인 통증의 원인이 관절(뼈) 깊은 곳의 문제 같나요, 아니면 피부 아래 겉근육 문제 같나요?`, options: [{ text: "관절/뼈 등 깊은 곳", nextStep: "result_generic_joint" }, { text: "표면의 근육/힘줄 결", nextStep: "result_generic_muscle" }] }
    }
  };
};

export const prescriptionData: Record<string, Prescription> = {
  result_frozen_shoulder: { 
    diagnosisCode: "M75.0 의심", 
    name: "유착성 관절낭염 (오십견) 패턴", 
    clinicalTest: "도출 근거: Apley Scratch Test (가동범위 제한 확인), 수동관절가동범위(PROM) 제한",
    focusMuscle: "관절주머니 (관절낭)", 
    muscleId: "shoulder", 
    exerciseVideo: "시계추 운동, 능동 보조 관절 운동", 
    youtubeQuery: "오십견 시계추 운동 재활",
    professionalVideo: "어깨 하방 활주 가동술 (Inferior Glide)",
    professionalQuery: "Shoulder inferior glide joint mobilization",
    proTip: "통증을 참아가며 억지로 꺾지 말고, 무리가 가지 않는 시계추 운동으로 가동 범위를 서서히 확보하는 것이 안전합니다.", 
    nutrition: { target: "관절 윤활 및 염증 완화", recommendation: "오메가-3와 콜라겐 펩타이드 섭취가 굳어진 결합조직에 유연성을 부여할 수 있습니다.", keyword: "오메가" }, 
    evidence: "가이드라인: 초기에는 무리한 근력 운동보다 관절 가동성 회복이 필수적입니다." 
  },
  result_rotator_cuff: { 
    diagnosisCode: "M75.1 의심", 
    name: "회전근개(둘레관절순) 손상 패턴", 
    clinicalTest: "도출 근거: Drop Arm Test (팔 떨어뜨리기 검사), Empty Can Test (빈 캔 검사 양성 반응)",
    focusMuscle: "가시위근 (극상근)", 
    muscleId: "shoulder", 
    exerciseVideo: "등척성 바깥돌림 (외회전) 운동", 
    youtubeQuery: "회전근개 파열 등척성 운동",
    professionalVideo: "극상근 심부 횡마찰 마사지 (DFM)",
    professionalQuery: "Supraspinatus deep friction massage",
    proTip: "팔을 머리 위로 드는 동작을 피하고, 팔을 몸에 붙인 상태에서 하는 등척성 운동으로 안정성을 회복하세요. 힘 빠짐이 심하면 병원을 방문하세요.", 
    nutrition: { target: "힘줄(건) 조직 합성", recommendation: "힘줄 회복을 위해 고품질 닭가슴살과 비타민C를 꾸준히 섭취하세요.", keyword: "닭가슴살" }, 
    evidence: "임상 근거: 근력 저하는 힘줄 파열의 핵심 징후일 수 있습니다." 
  },
  result_impingement: { 
    diagnosisCode: "M75.4 의심", 
    name: "어깨 부딪힘 증후군 (충돌증후군) 패턴", 
    clinicalTest: "도출 근거: Neer Impingement Test (니어 검사), Hawkins-Kennedy Test (호킨스 케네디 검사)",
    focusMuscle: "어깨뼈 (견갑골) 주변 근육", 
    muscleId: "shoulder", 
    exerciseVideo: "어깨뼈 모으기, 흉추(등뼈) 폄 스트레칭", 
    youtubeQuery: "어깨 충돌증후군 견갑골 안정화 스트레칭",
    professionalVideo: "견갑흉곽관절 가동술 (Scapulothoracic Mobilization)",
    professionalQuery: "Scapular mobilization physical therapy",
    proTip: "어깨뼈 공간이 좁아져 힘줄이 찝히는 양상입니다. 무리한 팔 올리기 운동을 피하고, 굽은 등을 펴는 스트레칭이 우선입니다.", 
    nutrition: { target: "염증 억제", recommendation: "마찰로 인한 염증을 줄이기 위해 토마토나 연어 등 항염 식품을 추천합니다.", keyword: "토마토" }, 
    evidence: "가이드라인: 어깨뼈의 비정상적 움직임(이상운동증) 교정이 선행되어야 합니다." 
  },
  result_disc: { 
    diagnosisCode: "M51 의심", 
    name: "요추 추간판(디스크) 탈출증 패턴", 
    clinicalTest: "도출 근거: 하지직거상 검사 (Straight Leg Raise Test, SLR), 굽힘 통증 유발 패턴",
    focusMuscle: "코어 및 허리 세움근 (기립근)", 
    muscleId: "spine", 
    exerciseVideo: "맥켄지 폄(신전) 운동, 네발기기 교차 들기 (버드독)", 
    youtubeQuery: "허리디스크 맥켄지 신전 운동",
    professionalVideo: "요추 후방 전방 활주 가동술 (PA Glide)",
    professionalQuery: "Lumbar spine PA glide Maitland",
    proTip: "숙일 때 아프고 다리가 저린 것은 디스크 압력 증가 징후입니다. 윗몸 일으키기를 절대 금지하고, 엎드려 상체만 가볍게 세우는 폄 운동을 하세요.", 
    nutrition: { target: "신경막 회복", recommendation: "눌린 신경의 회복을 돕는 비타민 B군과 두부(콩) 단백질이 유효합니다.", keyword: "두부" }, 
    evidence: "맥켄지 요법: 요추의 앞굽음(전만) 자세를 유지할 때 추간판 압력이 가장 낮아집니다." 
  },
  result_stenosis: { 
    diagnosisCode: "M48 의심", 
    name: "척추관 협착증 패턴", 
    clinicalTest: "도출 근거: 신경인성 간헐적 파행증(Neurogenic Claudication) 양상, 폄 통증 유발 패턴",
    focusMuscle: "배곧은근 (복근) 및 엉덩허리근 (장요근)", 
    muscleId: "spine", 
    exerciseVideo: "누워서 무릎 가슴으로 당기기, 실내 자전거 타기", 
    youtubeQuery: "척추관 협착증 누워서 하는 운동",
    professionalVideo: "요추 굴곡 변위 가동술 (Lumbar Flexion Mobilization)",
    professionalQuery: "Lumbar flexion joint mobilization",
    proTip: "걸을 때 다리가 저리고 허리를 굽히면 편해지는 전형적 양상입니다. 등산을 피하고 평지 걷기나 허리가 굽혀지는 실내 자전거가 가장 안전합니다.", 
    nutrition: { target: "신경 주변 혈류 개선", recommendation: "미세 혈류를 개선하는 생강 성분이 다리 저림 완화에 보조적 도움을 줍니다.", keyword: "생강" }, 
    evidence: "임상 지침: 협착증 환자는 척추관을 넓혀주는 굽힘(굴곡) 운동이 일시적 통증 완화에 효과적입니다." 
  },
  result_spine_emergency: { 
    diagnosisCode: "위험 신호 (Red Flag)", 
    name: "신경학적 응급 마비 의심", 
    clinicalTest: "도출 근거: 감각 소실(Dermatome 이상), 근력 저하(Myotome 이상, Foot Drop 등)",
    focusMuscle: "절대 안정 및 운동 금지", 
    muscleId: "spine", 
    exerciseVideo: "즉각적인 전문의 내원", 
    youtubeQuery: "허리디스크 마비 증상 응급실",
    professionalVideo: "절대 안정이 요구되므로 가동술 적용 금지 (Contraindication)",
    professionalQuery: "Cauda equina syndrome red flags physical therapy",
    proTip: "근력 저하 및 발목 마비 증상은 단순한 통증이 아닙니다. 이 상태에서의 자가 운동은 매우 위험하므로 즉시 병원 정밀 검사를 받으세요.", 
    nutrition: { target: "절대 안정", recommendation: "우선적으로 금식 및 전문의 지시를 따르세요.", keyword: "" }, 
    evidence: "의료 지침: 진행성 신경 마비는 수술적 개입의 절대적 고려 대상입니다." 
  },
  result_hip_oa: { 
    diagnosisCode: "M16 의심", 
    name: "고관절(엉덩관절) 골관절염 패턴", 
    clinicalTest: "도출 근거: 패트릭 검사 (FABER Test 양성), 고관절 내회전 제한 (IR ROM ↓)",
    focusMuscle: "중간볼기근 (중둔근) 및 넙다리네갈래근", 
    muscleId: "hip", 
    exerciseVideo: "누워서 옆으로 다리 벌리기 (조개껍질 운동), 물속 걷기", 
    youtubeQuery: "고관절염 중둔근 강화 클램쉘 운동",
    professionalVideo: "고관절 장축 견인 가동술 (Long Axis Distraction)",
    professionalQuery: "Hip long axis distraction mobilization",
    proTip: "사타구니 통증과 관절 굳어짐은 연골 마모의 신호일 수 있습니다. 관절에 체중 부하를 주지 않는 수영이나 물속 걷기, 누워서 근육 강화하기가 최선입니다.", 
    nutrition: { target: "연골 영양 공급", recommendation: "계란 노른자 등 비타민D 보충으로 연골 대사를 지원하세요.", keyword: "계란" }, 
    evidence: "임상 가이드라인: 관절염 진행 억제를 위해 체중 조절과 엉덩관절 벌림근 근력 강화가 필수적입니다." 
  },
  result_trochanteric_bursitis: { 
    diagnosisCode: "M70.6 의심", 
    name: "큰돌기 윤활낭염 (대전자 점액낭염) 패턴", 
    clinicalTest: "도출 근거: 오버 검사 (Ober's Test 양성 - 장경인대 단축), 대전자부 압통",
    focusMuscle: "엉덩정강근막띠 (장경인대)", 
    muscleId: "hip", 
    exerciseVideo: "부드러운 폼롤러 마사지, 엉덩이 스트레칭", 
    youtubeQuery: "장경인대 스트레칭 폼롤러",
    professionalVideo: "장경인대 근막이완술 (Myofascial Release)",
    professionalQuery: "IT band myofascial release technique",
    proTip: "골반 바깥쪽 튀어나온 뼈 주변의 염증입니다. 해당 부위로 누워 자는 것을 피하고, 무리한 걷기를 줄인 뒤 바깥쪽 허벅지를 부드럽게 이완시키세요.", 
    nutrition: { target: "항염 및 근막 이완", recommendation: "천연 소염제인 시금치(마그네슘) 섭취가 긴장을 풀어줍니다.", keyword: "시금치" }, 
    evidence: "임상 근거: 장경인대의 과도한 마찰로 유발되므로 보존적 스트레칭과 생활 습관 교정이 1차 권장됩니다." 
  },
  result_snapping_hip: { 
    diagnosisCode: "M89.8 의심", 
    name: "발음성 고관절 (튕기는 엉덩관절) 패턴", 
    clinicalTest: "도출 근거: 토마스 검사 (Thomas Test 양성 - 장요근 단축), 탄발음(Clicking) 확인",
    focusMuscle: "엉덩허리근 (장요근)", 
    muscleId: "hip", 
    exerciseVideo: "골반 앞쪽 스트레칭 (런지 자세)", 
    youtubeQuery: "장요근 스트레칭 골반 소리",
    professionalVideo: "장요근 수동 스트레칭 및 수축-이완 기법 (PNF Hold-Relax)",
    professionalQuery: "Iliopsoas PNF stretching physical therapy",
    proTip: "골반에서 소리가 나는 것은 힘줄이 뼈를 긁기 때문입니다. 통증이 없더라도 소리가 나는 동작을 반복하지 말고 골반 앞쪽 스트레칭에 집중하세요.", 
    nutrition: { target: "힘줄(건) 탄력 회복", recommendation: "연어 섭취를 늘려 힘줄의 탄성과 윤활을 도우세요.", keyword: "연어" }, 
    evidence: "재활 가이드라인: 통증 없는 탄발음은 수술 대상이 아니며 연부조직 밸런스 회복이 우선입니다." 
  },
  
  result_generic_muscle: {
    diagnosisCode: "M79.1 의심", 
    name: "근막통증증후군 / 단순 근육 뭉침 패턴", 
    clinicalTest: "도출 근거: 발통점(Trigger Point) 촉진 양성, 가동범위 제한 및 연관통 확인",
    focusMuscle: "해당 부위 근육 전반", 
    muscleId: "generic", 
    exerciseVideo: "온찜질 및 가벼운 동적 스트레칭", 
    youtubeQuery: "근육 뭉침 폼롤러 스트레칭",
    professionalVideo: "허혈성 압박법 및 근막 이완술 (Ischemic Compression)",
    professionalQuery: "Trigger point release technique physical therapy",
    proTip: "무리한 사용으로 인한 근육(근막) 긴장입니다. 폼롤러나 가벼운 마사지로 근육결을 부드럽게 이완시키세요.", 
    nutrition: { target: "근육 및 신경 이완", recommendation: "근육 경련을 막아주는 소고기 우둔살 등 철분/마그네슘 섭취를 권장합니다.", keyword: "소고기" }, 
    evidence: "일반 재활 가이드: 휴식과 가벼운 혈류량 증가 운동이 조직 회복에 도움을 줍니다."
  },
  result_generic_joint: {
    diagnosisCode: "M19 의심", 
    name: "관절염 또는 인대 손상 패턴", 
    clinicalTest: "도출 근거: 관절 스트레스 검사 양성(Joint Play Test), 부종 및 압통 확인",
    focusMuscle: "관절 주변 안정화 근육", 
    muscleId: "generic", 
    exerciseVideo: "관절 가동범위 유지 운동 (관절에 체중을 싣지 않는 운동)", 
    youtubeQuery: "관절 무리 안가는 재활 운동",
    professionalVideo: "관절 가동술 1, 2단계 (Maitland Grade I, II Mobilization)",
    professionalQuery: "Maitland grade 1 2 joint mobilization",
    proTip: "관절 내 염증이나 구조적 손상 가능성이 있습니다. 관절에 강한 충격이나 체중을 싣는 동작을 피하고, 붓기가 심하다면 냉찜질 후 내원하세요.", 
    nutrition: { target: "강력한 염증 억제", recommendation: "관절 염증 수치를 낮추는 고등어 보충이 유리합니다.", keyword: "고등어" }, 
    evidence: "관절염 치료 지침: 급성 염증기에는 체중 부하를 제한하는 것이 우선입니다."
  },
  result_generic_nerve: {
    diagnosisCode: "위험 신호 (Red Flag)", 
    name: "말초 신경 자극 및 압박 패턴", 
    clinicalTest: "도출 근거: 텐넬 징후(Tinel's Sign 양성), 신경 긴장 검사(Neurodynamic Test) 양성",
    focusMuscle: "무조건적인 휴식", 
    muscleId: "generic", 
    exerciseVideo: "전문의 진단 필수", 
    youtubeQuery: "손발 저림 원인 신경외과",
    professionalVideo: "신경 가동술 기법 (Nerve Gliding/Flossing) - 전문가의 지시 하에만 적용",
    professionalQuery: "Nerve gliding flossing physical therapy",
    proTip: "저림, 전기가 통하는 듯한 통증, 감각 둔화는 신경계 이상 징후입니다. 섣부른 스트레칭이 신경을 더 당길 수 있으므로 즉각적인 병원 검사를 받으세요.", 
    nutrition: { target: "신경 보호 작용", recommendation: "손상된 신경 세포막 회복을 돕는 두부 등 콩 단백질 섭취가 도움이 됩니다.", keyword: "두부" }, 
    evidence: "신경학적 지침: 방사통 및 감각 소실은 신경 손상의 핵심 지표입니다."
  }
};
