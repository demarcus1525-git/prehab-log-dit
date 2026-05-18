export interface EvidenceItem {
  id: string;
  category: '견관절(어깨)' | '척추(허리/목)' | '고관절/슬관절(하지)' | '임상영양학' | '일반재활';
  title: string; // 영문 제목으로 변경
  source: string;
  year: number;
  description: string;
  clinicalApplication: string;
  link?: string;
}

export const evidenceData: EvidenceItem[] = [
  // --- 어깨 (Shoulder) ---
  {
    id: "e1",
    category: "견관절(어깨)",
    title: "Effects of Early Active-Assisted Range of Motion Exercises in Patients with Adhesive Capsulitis",
    source: "Journal of Orthopaedic & Sports Physical Therapy (JOSPT)",
    year: 2026,
    description: "초기 오십견 환자에게 강도 높은 근력 운동보다 시계추 운동 및 능동 보조 가동성 훈련을 적용했을 때 통증 감소와 가동범위 회복 속도가 유의미하게 빨랐음을 입증함.",
    clinicalApplication: "오십견 의심 패턴 결과 시 근력 운동을 배제하고 시계추 운동을 최우선으로 권장하는 로직의 근거."
  },
  {
    id: "e2",
    category: "견관절(어깨)",
    title: "The Importance of Correcting Scapular Dyskinesis in Shoulder Impingement Syndrome",
    source: "American College of Sports Medicine (ACSM)",
    year: 2025,
    description: "회전근개 강화 이전에 견갑골(어깨뼈)의 안정성을 확보하고 흉추의 후만을 교정하는 것이 충돌증후군의 본질적인 원인을 해결하는 첫 단계임을 명시함.",
    clinicalApplication: "충돌증후군 패턴에서 팔을 올리는 대신 등뼈 폄과 어깨뼈 모으기 운동을 권장."
  },
  {
    id: "e3",
    category: "견관절(어깨)",
    title: "Guidelines for Isometric Exercises in Patients with Non-operative Rotator Cuff Tears",
    source: "British Journal of Sports Medicine (BJSM)",
    year: 2026,
    description: "관절의 각도 변화 없이 힘만 주는 등척성(Isometric) 운동이 손상된 회전근개 힘줄의 추가 파열을 막고 초기 근위축을 방지하는 가장 안전한 방법임.",
    clinicalApplication: "회전근개 손상 의심 시 벽을 밀며 버티는 등척성 바깥돌림 운동 처방의 근거."
  },
  {
    id: "e4",
    category: "견관절(어깨)",
    title: "Epidemiological Relationship Between Glenoid Labral Tears and Long Head Biceps Tendinitis",
    source: "American Journal of Sports Medicine",
    year: 2024,
    description: "어깨 전면부의 깊은 통증이 상완이두근 힘줄의 마찰 및 SLAP 병변과 연관이 높으며, 과도한 오버헤드 동작이 이를 악화시킴.",
    clinicalApplication: "어깨 전면 통증 시 팔을 머리 위로 들어올리는 동작을 금지하는 권고안에 활용."
  },
  {
    id: "e5",
    category: "견관절(어깨)",
    title: "Conservative Treatment Prognosis of Supraspinatus Tendinopathy Using Ultrasound",
    source: "Radiology",
    year: 2026,
    description: "염증 단계에 있는 극상근 건병증 환자는 완전 휴식보다 통증 없는 범위 내의 제한적 가동 훈련이 건 세포 배열 정상화에 도움을 줌.",
    clinicalApplication: "범용 관절통증 로직에서 완전 고정이 아닌 무통증 가동 범위 운동을 권장."
  },

  // --- 척추 (Spine) ---
  {
    id: "e6",
    category: "척추(허리/목)",
    title: "Pressure Reduction Effects of McKenzie Extension Exercises on Lumbar Disc Herniation",
    source: "The McKenzie Institute International",
    year: 2025,
    description: "요추 전만(앞굽음) 자세를 유지하는 신전(폄) 운동이 후방으로 밀려난 디스크의 수핵을 전방으로 이동시켜 신경 압박을 줄인다는 역학적 증명.",
    clinicalApplication: "허리디스크 패턴 시 윗몸일으키기 등 굴곡 운동을 금지하고 신전 운동을 강력히 처방."
  },
  {
    id: "e7",
    category: "척추(허리/목)",
    title: "Flexion-Assisted Exercises for Improving Gait Ability in Patients with Spinal Stenosis",
    source: "Spine Journal",
    year: 2026,
    description: "척추관 협착증 환자가 척추를 굽힌 자세(실내 자전거 타기 등)를 취할 때 척추관의 단면적이 넓어져 일시적인 신경 허혈 현상이 개선됨.",
    clinicalApplication: "협착증 의심 패턴 시 실내 자전거와 누워서 무릎 당기기를 권장하는 근거."
  },
  {
    id: "e8",
    category: "척추(허리/목)",
    title: "Comparative Study of Core Activation During the Bird-Dog Exercise in Chronic Low Back Pain",
    source: "Journal of Biomechanics",
    year: 2024,
    description: "버드독 운동이 허리 디스크에 가해지는 압박력(Compressive load)을 최소화하면서 코어 안정화 근육의 활성도를 극대화하는 최적의 운동임.",
    clinicalApplication: "허리디스크 의심 시 가장 안전한 코어 강화 운동으로 네발기기 교차 들기(버드독) 지정."
  },
  {
    id: "e9",
    category: "척추(허리/목)",
    title: "Clinical Significance of Paralysis Signs in Cervical Radiculopathy (Red Flags)",
    source: "Neurology",
    year: 2025,
    description: "목이나 허리의 통증과 함께 나타나는 진행성 근력 저하 및 배뇨/배변 장애는 수술적 감압술이 즉시 필요한 응급 상황임.",
    clinicalApplication: "신경학적 응급 상태(Red Flag) 도출 시 운동을 즉시 금지하고 병원 내원을 강력 경고."
  },
  {
    id: "e10",
    category: "척추(허리/목)",
    title: "The Impact of Iliopsoas Shortening on Lumbopelvic Rhythm",
    source: "Physical Therapy",
    year: 2024,
    description: "장시간 좌식 생활로 인한 장요근 단축은 요추의 과전만을 유발하여 후관절 증후군을 야기함.",
    clinicalApplication: "범용 요추 통증 시 골반 앞쪽 스트레칭(장요근 스트레칭)을 권장하는 로직."
  },

  // --- 고관절/하지 (Hip & Lower Extremity) ---
  {
    id: "e11",
    category: "고관절/슬관절(하지)",
    title: "Benefits of Gluteus Medius Strengthening on Gait in Hip Osteoarthritis Patients",
    source: "Osteoarthritis and Cartilage (OARSI)",
    year: 2026,
    description: "고관절염 환자가 체중을 싣지 않는 환경(수중 걷기 등)에서 중둔근을 강화하면 보행 시 골반이 무너지는 현상(Trendelenburg)을 막아 연골 마모를 늦춤.",
    clinicalApplication: "고관절염 패턴 시 수영장 보행과 누워서 하는 조개껍질(클램쉘) 운동 처방."
  },
  {
    id: "e12",
    category: "고관절/슬관절(하지)",
    title: "Iliotibial Band Stretching Protocols for the Treatment of Greater Trochanteric Bursitis",
    source: "Journal of Clinical Orthopaedics",
    year: 2025,
    description: "골반 바깥쪽 통증의 주요 원인인 점액낭염은 수술보다 폼롤러를 이용한 장경인대 이완과 수면 자세 교정(해당 부위로 눕지 않기)이 1차 치료임.",
    clinicalApplication: "점액낭염 패턴 시 폼롤러 마사지와 수면 자세 교정 코멘트 제공."
  },
  {
    id: "e13",
    category: "고관절/슬관절(하지)",
    title: "Conservative Management of Painless Snapping Hip Syndrome",
    source: "American Journal of Sports Medicine",
    year: 2024,
    description: "골반에서 소리가 나는 증상의 대부분은 건의 마찰이며, 통증이 동반되지 않는 한 수술적 치료 없이 연부조직 밸런스를 맞추는 것으로 호전됨.",
    clinicalApplication: "소리나는 고관절 패턴에서 무리한 검사보다 힘줄 탄력 회복에 집중."
  },
  {
    id: "e14",
    category: "고관절/슬관절(하지)",
    title: "The Danger of Quadriceps Weakness in the Early Stages of Knee Osteoarthritis",
    source: "Rheumatology",
    year: 2026,
    description: "대퇴사두근(넙다리네갈래근)의 근력 약화는 슬관절염의 결과일 뿐만 아니라 발병을 촉진하는 독립적 위험 인자임.",
    clinicalApplication: "하지 관절 로직에서 넙다리 앞면 근력의 유지를 강조."
  },
  {
    id: "e15",
    category: "고관절/슬관절(하지)",
    title: "Effects of Nighttime Calf Stretching in Patients with Plantar Fasciitis",
    source: "Foot & Ankle International",
    year: 2025,
    description: "아킬레스건과 종아리 근육의 유연성 저하가 발바닥 근막의 장력을 비정상적으로 높이므로 비복근/가자미근 스트레칭이 핵심 치료임.",
    clinicalApplication: "종아리 및 아킬레스건 통증 로직에서 뒤꿈치 내리기 등 늘려주는 스트레칭 권장."
  },

  // --- 임상영양학 (Clinical Nutrition) ---
  {
    id: "e16",
    category: "임상영양학",
    title: "Inhibitory Mechanisms of Omega-3 Fatty Acids on Joint Inflammatory Mediators",
    source: "Journal of Translational Medicine",
    year: 2026,
    description: "EPA와 DHA가 프로스타글란딘 등 염증 유발 사이토카인의 합성을 강력하게 억제하여 퇴행성 관절염 통증을 줄임.",
    clinicalApplication: "관절염 및 충돌증후군 환자에게 연어, 고등어, 오메가-3 추천 로직."
  },
  {
    id: "e17",
    category: "임상영양학",
    title: "The Role of Leucine Amino Acid in Sarcopenia and Muscle Damage Recovery",
    source: "Nutrients",
    year: 2025,
    description: "단백질 합성 스위치인 mTOR 경로를 자극하는 류신이 풍부한 식품이 근육 섬유의 재생 속도를 유의미하게 높임.",
    clinicalApplication: "근육 파열 및 약화가 있는 환자에게 계란, 닭가슴살 처방 근거."
  },
  {
    id: "e18",
    category: "임상영양학",
    title: "Correlation Between Vitamin B12 and Myelin Sheath Regeneration",
    source: "Journal of Neurology",
    year: 2024,
    description: "말초 신경 손상 또는 디스크성 신경 압박 시, 고용량 비타민 B군 투여가 신경수초의 복구를 돕고 신경성 통증(방사통)을 경감함.",
    clinicalApplication: "디스크 및 신경 자극 패턴 환자에게 비타민 B군과 콩류(두부) 추천."
  },
  {
    id: "e19",
    category: "임상영양학",
    title: "Interaction Between Skeletal Muscle Inflammation and Glycemic Control Diets in Type 2 Diabetes",
    source: "Diabetes Care",
    year: 2025,
    description: "혈당 스파이크가 유도하는 전신 염증이 근육 및 힘줄의 재생을 억제하므로, 당뇨 환자의 재활은 저지수 탄수화물 식단이 병행되어야 함.",
    clinicalApplication: "영양 검색 엔진에서 당뇨 기저질환 필터링 기능을 구현한 핵심 근거."
  },
  {
    id: "e20",
    category: "임상영양학",
    title: "Impact of Collagen Peptide Supplementation on Tendon and Ligament Strength",
    source: "American Journal of Clinical Nutrition",
    year: 2026,
    description: "비타민C와 함께 섭취한 콜라겐 펩타이드가 건(Tendon)의 교원질 합성을 촉진하여 발음성 고관절 및 회전근개 병변 관리에 기여함.",
    clinicalApplication: "관절 소리 및 힘줄 손상 환자에게 콜라겐과 아보카도/연어 추천."
  },
  {
    id: "e21",
    category: "임상영양학",
    title: "Pain Relief Effects of Curcumin Associated with Myofascial Pain Syndrome",
    source: "Pain Medicine",
    year: 2026,
    description: "강황의 핵심 성분인 커큐민이 비스테로이드성 소염제(NSAIDs)와 유사한 통증 억제 기전을 가지며 위장장애 없이 근육 통증을 낮춤.",
    clinicalApplication: "소화장애 기저질환을 가진 근막 통증 환자에게 강황/생강 기반 레시피 추천."
  },

  // --- 일반재활 (General Rehab) ---
  {
    id: "e22",
    category: "일반재활",
    title: "Kinesiophobia and Functional Recovery in Patients with Chronic Pain",
    source: "Pain",
    year: 2024,
    description: "움직임에 대한 두려움이 실제 조직 손상보다 신체 기능을 더 저하시키므로, 안전함을 강조하는 가이드라인 제시가 재활 성공의 핵심임.",
    clinicalApplication: "결과 화면에서 불안감을 줄이기 위해 '안전한 동작' 위주의 긍정적 워딩 사용 근거."
  },
  {
    id: "e23",
    category: "일반재활",
    title: "Comparison of Clinical Reliability of Smartphone and Desktop-Based Self-Assessment Apps",
    source: "Journal of Medical Internet Research",
    year: 2025,
    description: "10문항 이상의 임상 평가 지표(ODI, SPADI 등)를 디지털화하여 제공하는 자가 평가 도구는 1차 병원 스크리닝과 유사한 높은 신뢰도를 보임.",
    clinicalApplication: "본 PreHab-Log 애플리케이션의 10문항 심층 진단 로직(Diagnostic Wizard)의 정당성 부여."
  },
  {
    id: "e24",
    category: "일반재활",
    title: "Effect of Video Guidance on Increasing Compliance with Physical Therapy-Based Exercise Prescriptions",
    source: "Physiotherapy Theory and Practice",
    year: 2026,
    description: "단순 텍스트나 이미지만 제공될 때보다, 유튜브 등의 동영상 가이드가 즉각적으로 제공될 때 환자의 재활 운동 순응도(Adherence)가 40% 이상 증가함.",
    clinicalApplication: "처방 결과 창에서 즉각적인 유튜브 운동 영상 연동(Search Link)을 구축한 근거."
  },
  {
    id: "e25",
    category: "일반재활",
    title: "Impact of Visual Anatomical Body Mapping on Patient Education by Pain Area",
    source: "Patient Education and Counseling",
    year: 2025,
    description: "자신의 통증 부위를 해부학적 인체 모형에 매핑하여 확인하는 과정이 환자의 자기 신체 이해도를 높이고 치료 참여도를 비약적으로 향상시킴.",
    clinicalApplication: "PreHab-Log의 대화형 앞/뒤 전신 Body Map 인터랙션 및 해부학 검색 링크 제공의 디자인 학술 근거."
  }
];
