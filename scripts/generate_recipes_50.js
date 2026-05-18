const fs = require('fs');
const path = require('path');

const proteins = [
  { name: "계란", badFor: ["신장"], benefit: "류신 아미노산이 손상된 근육 조직의 빠른 합성을 돕습니다." },
  { name: "닭가슴살", badFor: [], benefit: "고단백질이 장기간 고정으로 인한 근위축(Atrophy)을 방지합니다." },
  { name: "연어", badFor: ["통풍"], benefit: "오메가-3가 관절 내 활막 염증을 강력하게 억제합니다." },
  { name: "소고기 우둔살", badFor: ["통풍", "고지혈증"], benefit: "철분과 아연이 심한 근육 파열 환자의 조직 재생을 촉진합니다." },
  { name: "두부", badFor: [], benefit: "이소플라본이 연골 세포를 보호하고 요산 수치를 높이지 않습니다." },
  { name: "새우", badFor: ["알레르기"], benefit: "키토산과 칼슘이 뼈와 연골의 무기질화를 돕습니다." },
  { name: "오징어", badFor: ["고지혈증"], benefit: "타우린 성분이 수술 후 만성 피로와 근육 피로 물질을 분해합니다." },
  { name: "닭안심", badFor: [], benefit: "소화기관에 부담을 주지 않으며 단백질을 효율적으로 공급합니다." },
  { name: "흰살생선", badFor: ["통풍"], benefit: "저지방 고단백질로 급성 염증기의 대사 회복을 지원합니다." },
  { name: "돼지 안심", badFor: ["고지혈증"], benefit: "비타민 B1이 풍부하여 신경통 완화와 피로 해소에 탁월합니다." }
];

const veggies = [
  { name: "시금치", badFor: ["신장"], benefit: "마그네슘이 근막의 비정상적인 긴장을 풀어줍니다." },
  { name: "방울토마토", badFor: ["신장", "소화장애"], benefit: "라이코펜이 강력한 항산화제로 작용하여 체내 활성산소를 제거합니다." },
  { name: "양배추", badFor: [], benefit: "비타민 U가 위점막을 보호하며 소염 작용을 돕습니다." },
  { name: "브로콜리", badFor: [], benefit: "설포라판이 연골 파괴 효소를 억제합니다." },
  { name: "양파", badFor: ["소화장애"], benefit: "케르세틴이 미세 혈관의 노폐물을 제거하고 혈류를 개선합니다." },
  { name: "당근", badFor: [], benefit: "베타카로틴이 조직 점막의 상처 치유를 촉진합니다." },
  { name: "표고버섯", badFor: [], benefit: "베타글루칸 성분이 수술 후 면역력을 비약적으로 상승시킵니다." },
  { name: "파프리카", badFor: [], benefit: "풍부한 비타민 C가 콜라겐 합성을 통해 인대와 힘줄을 튼튼하게 합니다." },
  { name: "마늘", badFor: ["소화장애"], benefit: "알리신 성분이 천연 항생제 역할을 하여 국소 염증을 줄여줍니다." },
  { name: "아보카도", badFor: ["비만"], benefit: "불포화지방산이 뻣뻣해진 관절의 윤활 작용을 돕습니다." }
];

const bases = [
  { name: "현미밥", badFor: ["소화장애"], benefit: "저당 탄수화물로 혈당 스파이크 없이 안정적인 에너지를 공급합니다." },
  { name: "통밀면", badFor: ["알레르기"], benefit: "풍부한 식이섬유가 체내 독소 배출과 혈관 청소를 돕습니다." },
  { name: "두부면", badFor: [], benefit: "밀가루를 완벽히 대체하여 염증성 사이토카인 분비를 차단합니다." },
  { name: "백미", badFor: ["당뇨병", "비만"], benefit: "빠른 탄수화물 소화 흡수로 극심한 소모성 질환의 즉각적인 에너지원이 됩니다." },
  { name: "단호박", badFor: [], benefit: "복합 탄수화물로 부종 완화와 혈액 순환에 탁월합니다." },
  { name: "고구마", badFor: ["당뇨병"], benefit: "풍부한 칼륨이 나트륨 배출을 돕고 혈압을 안정화시킵니다." }
];

const methods = [
  { action: "볶음", time: "15분" },
  { action: "찜", time: "25분" },
  { action: "구이", time: "20분" },
  { action: "샐러드", time: "10분" },
  { action: "죽", time: "35분" },
  { action: "수프", time: "30분" }
];

const allConditions = ['비만', '고혈압', '소화장애', '당뇨병', '신장', '고지혈증', '통풍', '빈혈', '알레르기'];

function generateRecipes(count) {
  const recipes = [];
  let idCounter = 1;
  
  // Set to keep track of generated titles to ensure variety
  const usedTitles = new Set();
  
  while(recipes.length < count) {
    const p = proteins[Math.floor(Math.random() * proteins.length)];
    const v = veggies[Math.floor(Math.random() * veggies.length)];
    const b = bases[Math.floor(Math.random() * bases.length)];
    const m = methods[Math.floor(Math.random() * methods.length)];
    
    const title = `임상 특화 ${p.name} ${v.name} ${m.action}`;
    
    if (usedTitles.has(title)) continue; // skip duplicates
    usedTitles.add(title);
    
    const ingredients = [p.name, v.name, b.name];
    const badConditions = new Set([...p.badFor, ...v.badFor, ...b.badFor]);
    const safeConditions = allConditions.filter(c => !badConditions.has(c));
    
    const pWeight = Math.floor(Math.random() * 10 + 10) * 10;
    const vWeight = Math.floor(Math.random() * 5 + 3) * 10;
    const bWeight = Math.floor(Math.random() * 5 + 10) * 10;
    
    const instructions = [
      `1. 주재료인 ${p.name} ${pWeight}g을 흐르는 물에 가볍게 씻어 손질합니다.`,
      `2. ${v.name} ${vWeight}g과 ${b.name} ${bWeight}g을 정량에 맞춰 준비합니다.`,
      `3. 기저질환을 고려하여 나트륨 섭취를 최소화하고 천연 향신료로 간을 합니다.`,
      `4. 약불에서 ${m.time} 동안 천천히 조리하여 영양소 파괴를 막습니다.`
    ];
    
    let warning = "";
    if (badConditions.has("신장")) warning += "신장 질환자는 칼륨/인이 많은 재료에 주의하세요. ";
    if (badConditions.has("통풍")) warning += "통풍 환자는 퓨린 함량이 높은 재료를 피해야 합니다. ";
    if (badConditions.has("고지혈증")) warning += "혈관 질환자는 포화지방 섭취에 유의하세요. ";
    if (badConditions.has("당뇨병")) warning += "당뇨 환자는 혈당 스파이크에 주의가 필요합니다. ";
    if (badConditions.has("소화장애")) warning += "위장이 약한 분은 식이섬유나 향신료에 주의하세요. ";
    if (badConditions.has("알레르기")) warning += "알레르기 유발 가능성이 있는 항원이 포함되어 있습니다. ";
    
    const rehabBenefit = `${p.benefit} 또한, ${v.benefit}`;
    const estimatedCost = Math.floor(Math.random() * 70 + 30) * 100; // 3000 to 10000
    
    recipes.push({
      id: `r${idCounter++}`,
      title,
      ingredients,
      safeConditions,
      prepTime: m.time,
      instructions,
      warning: warning.trim() || undefined,
      rehabBenefit,
      estimatedCost
    });
  }
  return recipes;
}

const numRecipes = 50;
const recipes = generateRecipes(numRecipes);

let tsOutput = `export interface Recipe {
  id: string;
  title: string;
  ingredients: string[]; 
  safeConditions: string[]; // '비만', '고혈압', '소화장애', '당뇨병', '신장', '고지혈증', '통풍', '빈혈', '알레르기'
  prepTime: string;
  instructions: string[];
  warning?: string;
  rehabBenefit: string;
  estimatedCost: number;
}

export const recipeData: Recipe[] = ${JSON.stringify(recipes, null, 2)};
`;

const targetPath = path.join(__dirname, '..', 'src', 'data', 'recipes.ts');
fs.writeFileSync(targetPath, tsOutput, 'utf8');
console.log(`Generated ${numRecipes} recipes and saved to ${targetPath}`);
