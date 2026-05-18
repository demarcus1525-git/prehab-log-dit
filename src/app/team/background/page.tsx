import Link from 'next/link';
import { ChevronLeft, PenTool, Bot, Code, Compass, Heart, CheckCircle2 } from 'lucide-react';

export default function BackgroundPage() {
  return (
    <div className="pb-20 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/" className="p-2 bg-white rounded-full shadow-sm hover:bg-slate-50 transition-colors">
          <ChevronLeft size={20} className="text-slate-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">PreHab-Log 개발 배경</h1>
          <p className="text-xs font-bold text-blue-500 tracking-wide uppercase mt-1">Project Origins & History</p>
        </div>
      </div>

      {/* 핵심 요약 */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl text-white shadow-xl">
        <Heart className="text-red-400 mb-3" size={28} />
        <h2 className="text-xl font-bold leading-snug mb-2">
          "근거는 확실하게, 관리는 간편하게. 탁성공론 (卓成功論)"
        </h2>
        <p className="text-sm text-slate-400 font-medium leading-relaxed">
          무분별한 정보의 바다 속에서, 근거가 있는 정보를 간단하고 편리하게 볼 수 있게 하기 위해 PreHab-Log 프로젝트가 시작되었습니다.
        </p>
      </div>

      <div className="grid gap-4 mt-8">
        
        {/* Section 1: 초기 웹사이트 디자인 스케치 */}
        <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
              <PenTool size={16} />
            </div>
            <h3 className="font-extrabold text-slate-800">1. 초기 웹사이트 디자인 스케치</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed font-medium">
            PreHab-Log 팀이 최초로 구상했던 초기 UI/UX 디자인 와이어프레임입니다. 기획 단계의 뼈대를 확인할 수 있습니다.
          </p>
          <a 
            href="https://stitch.withgoogle.com/projects/15871335915496309839?pli=1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-orange-100 text-orange-700 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-200 transition-colors w-full sm:w-auto"
          >
            Google Stitch 디자인 시안 보기 ↗
          </a>
        </section>

        {/* Section 2: 방향성 분석 AI 컨설턴트 보고서 */}
        <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
              <Bot size={16} />
            </div>
            <h3 className="font-extrabold text-slate-800 text-lg">2. 20년 차 분석가 AI 방향성 컨설팅</h3>
          </div>
          
          <div className="space-y-8 text-sm font-medium">
            
            {/* PART 1 */}
            <div>
              <div className="bg-purple-900 text-purple-100 px-4 py-2 rounded-t-xl font-extrabold flex items-center gap-2">
                📂 [PART 1] 지식의 현장 이식: "탁상공론을 뒤집는 첫걸음"
              </div>
              <div className="bg-slate-50 border border-slate-200 border-t-0 rounded-b-xl p-5 space-y-5">
                
                <div className="border-l-2 border-purple-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">01. 전략적 동반자 관계 구축 (The Persona)</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "단순한 조언자가 아니라, 내 아이디어를 사업적으로 검토하고 안 되는 건 안 된다고 찌르는 20년 차 베테랑 투자자의 시선이 필요하다."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "좋은 기획은 개발자의 코딩이 아니라 기획자의 '질문'에서 시작된다." 아이디어를 넘어 Market Fit, Scalability, Technical Feasibility를 제시하며 '비즈니스용 프로젝트'로 체급 격상.</p>
                  <p className="text-purple-700 bg-purple-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 단순한 웹 제작을 넘어, 사용자의 Pain Point를 해결하고 수익을 창출할 수 있는 '플랫폼' 관점 도입.</p>
                </div>

                <div className="border-l-2 border-purple-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">02. 전공 지식의 IT 최적화 (Winning Strategy)</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "물리치료과 대회에서 1등 상금을 가져올 수 있는, 임상적으로 의미 있으면서도 IT 기술이 돋보이는 아이디어를 찾아내라."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "물리치료사의 손(Skill)을 디지털(Logic)로 치환하라." 흔한 운동 앱 대신 '근거 기반 자가진단'과 '영양 가이드'의 결합 제안.</p>
                  <p className="text-purple-700 bg-purple-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 아이템의 정체성을 '운동 정보 앱'에서 '전문가 설계 기반의 전인적 재활 시스템'으로 확정.</p>
                </div>

                <div className="border-l-2 border-purple-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">03. 4대 핵심 아키텍처의 확립 (System Architecture)</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "사용자가 웹에 접속했을 때 혼란을 겪지 않도록, 4가지 파트로 나누어 직관적인 구조를 짜고 싶다."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> 영양(성분 치환), 운동(다이렉트 액션), 근거(학술적 신뢰도), 팀(투명성)으로 이어지는 4대 탭의 완벽한 구조화 설계.</p>
                  <p className="text-purple-700 bg-purple-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 정보의 나열이 아닌, '진단→처방→영양→근거'로 이어지는 환자 여정(Patient Journey) 중심 레이아웃 완성.</p>
                </div>

                <div className="border-l-2 border-purple-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">04. 임상적 의사결정 로직 설계 (Clinical Reasoning)</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "아픈 부위를 선택했을 때 어떤 과정을 거쳐야 전문적으로 보일까?"</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "치료사의 머릿속 '감별 진단'을 알고리즘화하라." Yes/No 로직(Decision Tree) 및 극심한 통증 시 병원을 권고하는 'Red Flag' 로직 포함.</p>
                  <p className="text-purple-700 bg-purple-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 데이터가 스스로 판단을 내리는 '지능형 자가진단 엔진' 기초 로직 확보.</p>
                </div>

              </div>
            </div>

            {/* PART 2 */}
            <div>
              <div className="bg-indigo-900 text-indigo-100 px-4 py-2 rounded-t-xl font-extrabold flex items-center gap-2">
                📂 [PART 2] 브랜드의 영혼과 직관적 경험: "탁성공론, 성공의 지도를 그리다"
              </div>
              <div className="bg-slate-50 border border-slate-200 border-t-0 rounded-b-xl p-5 space-y-5">
                
                <div className="border-l-2 border-indigo-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">05. 브랜드 네이밍의 반전: "탁상공론을 뒤집다"</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "팀원 이름(천대성, 탁현)을 따서 팀명을 '탁성공론'으로 지었어. 부정적인 '탁상공론'을 뒤집어보고 싶어."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> 책상 위 헛된 논의가 아닌, 탁월한(卓) 성공(成功)을 위한 실전적 이론(論)으로 재정의.</p>
                  <p className="text-indigo-700 bg-indigo-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 팀의 정체성을 '학생 모임'에서 "우리는 결과로 증명한다"는 철학의 '문제 해결형 스타트업'으로 전환.</p>
                </div>

                <div className="border-l-2 border-indigo-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">06. 사용자 서사의 확장</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "운동을 좋아하는데 어디를 피할지, 영양도 챙기고 싶은데 돈도 없어. 이런 내 고민에서 시작했어."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "개인의 스토리를 페르소나로 격상하라." 운동, 정보, 비용의 장벽을 정의하고 '통증 우회 내비게이션' 은유 도입.</p>
                  <p className="text-indigo-700 bg-indigo-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: '있으면 좋은 앱'에서 '운동 지속을 위해 반드시 필요한 필수재'로 포지셔닝.</p>
                </div>

                <div className="border-l-2 border-indigo-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">07. 서비스 정체성의 완성: "Pre-Hab(예방적 재활)"</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "재활이라는 느낌보다는, 아픈 부위를 미리 보호하며 예방하는 느낌을 주고 싶어."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "의료 3.0의 핵심, Pre-Hab(프리헵)으로 승부하라." 다치기 전 관리하는 'PreHab-Log'로 서비스명 확정.</p>
                  <p className="text-indigo-700 bg-indigo-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 타겟 시장을 '환자'에서 '자기 관리에 진심인 모든 운동인'으로 확대.</p>
                </div>

                <div className="border-l-2 border-indigo-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">08. 비주얼과 UX의 정밀 타격</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "어떻게 심사위원들의 눈을 단번에 사로잡을 수 있을까?"</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "전문성은 디테일에서 나온다." 해부학적 'Body Map'과 Medical-grade Teal & White 컬러 제안, '근거 중심' 마크 배치.</p>
                  <p className="text-indigo-700 bg-indigo-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: '예쁜 디자인'이 아닌, '데이터의 권위가 느껴지는 디자인'으로 웹사이트 완성도 폭발.</p>
                </div>

              </div>
            </div>

            {/* PART 3 */}
            <div>
              <div className="bg-emerald-900 text-emerald-100 px-4 py-2 rounded-t-xl font-extrabold flex items-center gap-2">
                📂 [PART 3] 플랫폼의 완성 및 비즈니스 모델: "데이터와 수익의 선순환 설계"
              </div>
              <div className="bg-slate-50 border border-slate-200 border-t-0 rounded-b-xl p-5 space-y-5">
                
                <div className="border-l-2 border-emerald-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">09. Web-First 전략과 기술적 확장성</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "구현이 쉬운 웹으로 먼저 시작하고, 나중에 앱으로 출시하는 방향을 생각 중이야."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "린(Lean)한 스타트업의 정석." QR코드로 즉시 접속 가능한 웹의 장점을 극대화하고, 향후 네이티브 앱 전환 로드맵 수립.</p>
                  <p className="text-emerald-700 bg-emerald-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 초기 리소스를 분산하지 않고 웹의 완성도에 집중하여 'Live 시연의 확실한 임팩트' 확보.</p>
                </div>

                <div className="border-l-2 border-emerald-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">10. 지능형 영양 큐레이션 엔진</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "계란을 검색하면 내 기저질환에 맞는 레시피가 나오게 하고 싶어."</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "큐레이션이 곧 기술력이다." 유명 레시피를 전공자 시각으로 재해석(Filtering)하여 기저질환별 AI 분석 로직 기획.</p>
                  <p className="text-emerald-700 bg-emerald-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 단순 정보 제공에서 '기저질환자 전용 맞춤형 식단 솔루션'으로 가치 고도화.</p>
                </div>

                <div className="border-l-2 border-emerald-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">11. 커뮤니티 기반의 수익 생태계</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "사용자가 레시피를 평가받고, 돈도 벌 수 있게 하면 어떨까?"</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "사용자가 개발자가 되는 생태계(UGC)." 레시피당 예상 비용을 산출하여 식재료 구매 연계(Commerce)의 가능성 오픈.</p>
                  <p className="text-emerald-700 bg-emerald-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 일방적인 정보 제공 앱에서 '사용자가 머물며 수익을 창출하는 커머스 플랫폼'으로 모델 확장.</p>
                </div>

                <div className="border-l-2 border-emerald-300 pl-3">
                  <h4 className="font-bold text-slate-800 mb-1">12. 광고 모델의 유연성과 B2B 확장성</h4>
                  <p className="text-slate-600 mb-2"><strong>User Challenge:</strong> "광고를 넣게 되면 특정 식품을 상단에 노출해주는 방식은 어떨까?"</p>
                  <p className="text-slate-600 mb-2"><strong>Insight:</strong> "화이트 라벨링 광고 전략." 식품업체 협업 시 질환 데이터를 결합한 '신뢰 기반 마케팅' 구조 설계.</p>
                  <p className="text-emerald-700 bg-emerald-50 p-2 rounded-lg text-xs font-bold">🎯 Strategic Pivot: 단순 앱 개발을 넘어 '기업 협업이 가능한 B2B 헬스케어 마케팅 채널'로서의 가치 창출.</p>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Section 3: 15년차 풀스택 개발자 AI 보고서 */}
        <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
              <Code size={16} />
            </div>
            <h3 className="font-extrabold text-slate-800 text-lg">3. PreHab-Log 프로젝트 전체 개발 과정 총정리</h3>
          </div>
          
          <div className="space-y-8 text-sm text-slate-700 font-medium">
            
            {/* 프로젝트 개요 */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h4 className="font-extrabold text-slate-800 mb-2">📘 프로젝트 개요</h4>
              <p className="text-slate-600 leading-relaxed">
                PreHab-Log는 병원 밖에서 발생하는 재활의 공백을 해결하기 위해 기획된 웹 기반 재활 솔루션이다. 단순한 건강 정보 제공 앱이 아니라, 실제 물리치료 임상 로직과 최신 웹 기술을 결합한 AI 기반 임상 의사결정형 재활 플랫폼을 목표로 개발되었다.<br/><br/>
                본 프로젝트는 AI를 단순 생성 도구로 사용하는 수준을 넘어, 기획 → 알고리즘 설계 → UI/UX → 데이터 구조 → 배포 전략까지 전 과정에서 AI와 협업하여 완성한 <span className="font-bold text-blue-600">Modern AI-Assisted Development</span> 사례로 정리할 수 있다.
              </p>
            </div>

            <div className="space-y-6">
              
              {/* Phase 1 */}
              <div className="border-l-4 border-blue-400 pl-4 py-1">
                <h4 className="font-extrabold text-slate-800 mb-3 text-base">1️⃣ 프로젝트 기획 및 전략 수립 (Phase 1)</h4>
                <div className="space-y-3 text-slate-600">
                  <p><strong className="text-slate-800">🔹 프로젝트 시작 배경:</strong> 병원 치료 이후 환자들이 집에서 올바른 재활을 지속하지 못하는 문제에 주목하여, 누구나 쉽게 접근 가능한 웹 기반 재활 서비스를 기획하였다.</p>
                  <p><strong className="text-slate-800">🔹 AI 심사 기준 분석:</strong> 단순 기능 구현보다 "심사위원이 어떤 기준으로 평가할 것인가"를 중점적으로 분석하여 논리적 일관성, 기술적 정교함, 임상적 신뢰성, 사용자 경험(UX), 확장 가능성, 예외 상황 처리 능력을 핵심 목표로 설정하였다. 이를 통해 "임상적 판단 구조를 가진 전문 솔루션"이라는 방향성을 확립하였다.</p>
                  <p><strong className="text-slate-800">🔹 플랫폼 전략:</strong> 접근성이 높고, 발표 시연이 쉬우며, QR 코드 즉시 접속이 가능한 웹 기반(Web-first, App-later) 전략을 채택하였다.</p>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="border-l-4 border-indigo-400 pl-4 py-1">
                <h4 className="font-extrabold text-slate-800 mb-3 text-base">2️⃣ 임상 의사결정 알고리즘 설계 (Phase 2)</h4>
                <div className="space-y-3 text-slate-600">
                  <p><strong className="text-slate-800">🔹 데이터 기반 질환 선정:</strong> 질병관리청 및 심평원(HIRA) 통계를 참고하여 한국인 호발 질환인 어깨(오십견, 회전근개) 및 허리(디스크, 협착증)를 핵심 타겟으로 설정.</p>
                  <p><strong className="text-slate-800">🔹 임상 로직 구조화:</strong> 실제 임상에서 사용하는 감별 진단(Clinical Decision Tree) 구조를 알고리즘화.<br/>
                     - <span className="font-bold">어깨:</span> 능동/수동 제한 모두 있으면 오십견, 능동만 제한 시 회전근개 문제로 판별.<br/>
                     - <span className="font-bold">허리:</span> 다리 방사통+굴곡 시 통증(디스크), 신전 시 통증+보행 불편(협착증)으로 판별.
                  </p>
                  <p><strong className="text-slate-800">🔹 Red Flag 시스템:</strong> 의료 윤리성을 위해 심한 마비, 대소변 장애 등 발생 시 "즉시 병원 방문 권고"를 띄우는 위험 신호 스크리닝 삽입.</p>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="border-l-4 border-emerald-400 pl-4 py-1">
                <h4 className="font-extrabold text-slate-800 mb-3 text-base">3️⃣ UI/UX 및 디자인 시스템 구축 (Phase 3)</h4>
                <div className="space-y-3 text-slate-600">
                  <p><strong className="text-slate-800">🔹 디자인 컨셉:</strong> Medical Dashboard 테마로 Electric Blue(#007AFF)와 White Layout을 적용하여 신뢰감, 전문성, 직관성 확보.</p>
                  <p><strong className="text-slate-800">🔹 3-Click Solution UX:</strong> 통증 부위 선택 → 증상 체크 → 결과 확인, 단 3번의 인터랙션으로 처방 획득.</p>
                  <p><strong className="text-slate-800">🔹 The Prescription:</strong> 진단 결과(ICD-10), 운동 영상, 물리치료사 팁, 영양 시너지, 논문을 통합한 '실제 처방전 같은 경험' 제공.</p>
                </div>
              </div>

              {/* Phase 4 */}
              <div className="border-l-4 border-amber-400 pl-4 py-1">
                <h4 className="font-extrabold text-slate-800 mb-3 text-base">4️⃣ 기술적 고도화 및 인터랙션 구현 (Phase 4)</h4>
                <div className="space-y-3 text-slate-600">
                  <p><strong className="text-slate-800">🔹 Interactive Body Map:</strong> SVG를 활용해 클릭 시 실시간으로 근육이 강조되는 시각적 상호작용 구현. 확대/축소 시 품질 저하가 없으며 무릎, 목 등으로 확장 가능한 구조.</p>
                  <p><strong className="text-slate-800">🔹 모듈형 아키텍처:</strong> 질환/운동 데이터를 JSON 기반으로 구조화하여 유지보수와 AI 추천 시스템 연동성을 극대화.</p>
                  <p><strong className="text-slate-800">🔹 사용 기술 스택:</strong> Next.js 14, Tailwind CSS, Framer Motion, Vercel 배포. (Vibe Coding/AI-Assisted 방식으로 일주일 만에 MVP 완성)</p>
                </div>
              </div>

              {/* Phase 5 */}
              <div className="border-l-4 border-rose-400 pl-4 py-1">
                <h4 className="font-extrabold text-slate-800 mb-3 text-base">5️⃣ 데이터 인텔리전스 및 학술 근거 강화 (Phase 5)</h4>
                <div className="space-y-3 text-slate-600">
                  <p><strong className="text-slate-800">🔹 영양 시너지 시스템:</strong> 운동과 영양 데이터를 연결. (오메가3→염증 감소, 콜라겐→조직 회복 등 맞춤 매칭)</p>
                  <p><strong className="text-slate-800">🔹 학술적 신뢰성 확보:</strong> ACSM 가이드라인 및 PubMed 논문을 결과 하단에 배치하여 단순 AI 정보가 아닌 근거 기반 시스템임을 강조.</p>
                </div>
              </div>

              {/* Phase 6 & 7 */}
              <div className="border-l-4 border-teal-400 pl-4 py-1">
                <h4 className="font-extrabold text-slate-800 mb-3 text-base">6️⃣ 배포 및 시연 전략 & 7️⃣ AI 협업 개발 방식</h4>
                <div className="space-y-3 text-slate-600">
                  <p><strong className="text-slate-800">🔹 실시간 배포 및 PWA:</strong> Vercel을 활용해 즉시 공유 가능한 구조를 구축하고 홈 화면 설치가 가능한 PWA 구조 검토.</p>
                  <p><strong className="text-slate-800">🔹 AI 파트너십:</strong> AI는 심사 전략, 로직 구조화, 데이터 설계를 담당하고, 팀은 물리치료 도메인 지식, 임상 기준, 프로젝트 방향성을 담당하는 "도메인 전문가 + AI 개발 협업" 형태로 진행.</p>
                </div>
              </div>

            </div>

            {/* 총평 */}
            <div className="bg-slate-800 p-6 rounded-2xl shadow-md mt-10 text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10">
                <Code size={100} />
              </div>
              <h4 className="font-extrabold text-blue-300 mb-3 flex items-center gap-2 text-lg">
                👨‍💻 최종 총평
              </h4>
              <div className="space-y-4 text-slate-300 leading-relaxed text-sm font-medium">
                <p>
                  PreHab-Log는 단순 건강 정보 웹사이트가 아니라: <br/>
                  <span className="text-white">임상적 판단 구조, 근거 기반 재활 데이터, 인터랙티브 UI, 확장 가능한 아키텍처, AI 기반 개발 전략</span>이 결합된 차세대 재활 플랫폼 MVP이다.
                </p>
                <p>
                  특히 <strong className="text-blue-200">SVG 기반 인터랙티브 바디맵, Clinical Decision Tree, The Prescription UX, JSON 모듈 아키텍처</strong>는 프로젝트의 핵심 기술 자산이며, 향후 실제 서비스 및 사업화 가능성까지 고려된 구조라는 점에서 높은 완성도를 가진 프로젝트라고 정리할 수 있다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: 팀의 방향성 및 계기 */}
        <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden mb-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
              <Compass size={16} />
            </div>
            <h3 className="font-extrabold text-slate-800 text-lg">4. 앱 개발 계기와 앞으로의 방향성</h3>
          </div>
          
          <div className="space-y-6 text-sm text-slate-700 font-medium">
            
            {/* 1. 동기 */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h4 className="font-extrabold text-slate-800 mb-2 text-base border-b border-slate-200 pb-2">🎯 개발의 시작: 상금에서 시대적 고민으로</h4>
              <p className="leading-relaxed mt-3">
                처음 앱 개발을 생각하게 된 가장 직접적인 계기는 대회의 상금이었습니다. 하지만 프로젝트를 준비하면서 단순히 결과물을 만드는 것 이상의 의미가 있다는 것을 깨달았습니다. AI 기술의 발전으로 전문직의 영역조차 빠르게 변화하고 위협받는 시대 속에서, 단순히 지식을 암기하는 것보다 <strong className="text-emerald-600">"새로운 기술을 활용하여 문제를 해결하고 창의적으로 결과물을 만들어내는 경험"</strong> 자체가 앞으로의 삶에 큰 도움이 될 것이라 판단했고, 이에 공감한 조원들이 모여 프로젝트가 시작되었습니다.
              </p>
              <p className="leading-relaxed mt-3">
                또한 '자유주제'라는 대회의 방향성은 우리에게 현실적인 고민을 안겨주었습니다. 우리 팀이 특정 분야에서 압도적인 전문성을 가졌다고 확신하기 어려웠기에, 완전히 새로운 것을 창조하기보다는 <strong className="text-emerald-600">"우리가 배우고 있는 전공지식과 현실적인 필요성을 결합하는 방향"</strong>이 가장 적절하다는 결론에 도달하여 현재의 물리치료 및 재활 기반 플랫폼으로 방향을 정하게 되었습니다.
              </p>
            </div>

            {/* 2. 문제 정의 */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h4 className="font-extrabold text-slate-800 mb-2 text-base border-b border-slate-200 pb-2">💡 문제 정의: 정보의 홍수 속 '정확한 방향성'의 부재</h4>
              <p className="leading-relaxed mt-3">
                운동을 하다 보면 누구나 통증이나 불편함을 겪지만, 시간적·경제적 이유로 병원을 바로 찾지 못하는 경우가 많습니다. 사람들은 유튜브나 AI 검색에 의존하지만, 원하는 정보를 찾는 데 오랜 시간이 걸리고 자신의 상태에 정확히 맞는 정보인지 판단하기 어렵다는 명확한 한계가 존재했습니다.
              </p>
              <p className="leading-relaxed mt-3">
                우리는 이 문제를 해결하고자 했습니다. 비록 완전한 의학적 진단을 내릴 수는 없지만, 안전을 위한 예외 처리(Red Flag) 시스템을 포함한 상태에서 <strong className="text-emerald-600">"사용자의 불편 부위와 증상을 세분화하여, 그에 맞는 운동 방향과 피해야 할 동작을 안내하는 시스템"</strong>을 만드는 것이 본 프로젝트의 최우선 목적이었습니다.
              </p>
            </div>

            {/* 3. 비전 및 로드맵 */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h4 className="font-extrabold text-slate-800 mb-2 text-base border-b border-slate-200 pb-2">🚀 앞으로의 로드맵: 플랫폼 확장 및 비즈니스 모델</h4>
              <ul className="space-y-4 mt-3">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                  <div>
                    <strong className="text-slate-800 block mb-1">1. 개인 브랜딩 및 콘텐츠 직접 제작</strong>
                    단순히 외부 영상을 연결하는 것을 넘어, 조원들이 직접 운동/요리 영상을 제작하고 얼굴을 공개하며 콘텐츠를 운영할 계획입니다. 이는 향후 실제 센터 운영이나 병원 취업 시 강력한 포트폴리오와 신뢰도 구축의 기반이 될 것입니다.
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                  <div>
                    <strong className="text-slate-800 block mb-1">2. O2O 재활 네트워크 구축 (상담 및 방문 연결)</strong>
                    단순 추천 알고리즘 고도화를 넘어, 사용자가 플랫폼 내에서 치료사와 카카오톡 등으로 직접 상담하고 실제 센터 방문이나 방문 재활 서비스로까지 연결되는 O2O(Online to Offline) 네트워크를 구상 중입니다. 플랫폼 소속 전문가들이 활동하는 재활 생태계가 목표입니다.
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                  <div>
                    <strong className="text-slate-800 block mb-1">3. 영양 커머스 연계</strong>
                    조원들이 관련 자격증을 취득하여 기저질환자를 위한 현실적인 건강 식단 콘텐츠를 제작하고, 나아가 추천 건강식품 구매 링크를 연동하여 트래픽을 수익화하는 모델로 확장할 예정입니다.
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                  <div>
                    <strong className="text-slate-800 block mb-1">4. Web-First 전략에서 App 확장으로</strong>
                    초기부터 무거운 앱을 개발하여 보안 및 유지보수 리스크를 안기보다는, 접근성과 확장성을 위해 1차적으로 웹사이트(Web-first)로 방향을 설정했습니다. 이후 트래픽과 데이터가 충분히 축적되면 무료/유료 프리미엄 버전으로 나누어진 정식 앱(App) 서비스로 진화할 것입니다.
                  </div>
                </li>
              </ul>
            </div>
            
          </div>
        </section>

      </div>
    </div>
  );
}
