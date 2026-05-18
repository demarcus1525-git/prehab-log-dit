"use client";
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Apple, Activity, Heart, Scale, Flame, ShieldAlert, Droplets, Baby, AlertCircle, ShoppingCart, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { recipeData } from '@/data/recipes';

const CONDITIONS = [
  { id: '비만', icon: <Scale size={16} />, label: '비만/다이어트' },
  { id: '고혈압', icon: <Heart size={16} />, label: '고혈압 (저나트륨)' },
  { id: '소화장애', icon: <Flame size={16} />, label: '소화장애 (저자극)' },
  { id: '당뇨병', icon: <Activity size={16} />, label: '당뇨병 (혈당 관리)' },
  { id: '신장', icon: <Droplets size={16} />, label: '콩팥/신장 (저칼륨·저인)' },
  { id: '고지혈증', icon: <Heart size={16} />, label: '이상지질/심혈관 (저포화지방)' },
  { id: '통풍', icon: <AlertCircle size={16} />, label: '통풍 (저퓨린)' },
  { id: '빈혈', icon: <Baby size={16} />, label: '빈혈/영양결핍' },
  { id: '알레르기', icon: <ShieldAlert size={16} />, label: '식품 알레르기/불내증' }
];

function RecipeCard({ recipe }: { recipe: any }) {
  const [isAdsOpen, setIsAdsOpen] = useState(false);

  // Generate fake ad products based on primary ingredient to simulate Coupang/Naver ads
  const primaryIngredient = recipe.ingredients[0] || '건강 식재료';
  const mainAd = {
    name: `[로켓배송] 무항생제 1등급 ${primaryIngredient} 기획전`,
    price: Math.max(Math.floor(recipe.estimatedCost * 3.5), 8900),
    rating: 4.9,
    reviews: '12,453'
  };
  
  const subAds = [
    {
      name: `[산지직송] 친환경 유기농 ${primaryIngredient} 1kg`,
      price: Math.max(Math.floor(recipe.estimatedCost * 4.2), 12500),
      rating: 4.8,
      reviews: '5,120'
    },
    {
      name: `[간편조리] ${recipe.title} 밀키트 (완제품)`,
      price: Math.max(Math.floor(recipe.estimatedCost * 5.8), 15900),
      rating: 4.7,
      reviews: '2,890'
    },
    {
      name: `[인기] 저나트륨/저당 천연 조미료 세트`,
      price: 15900,
      rating: 4.9,
      reviews: '8,740'
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-slate-800 text-lg leading-tight pr-4">{recipe.title}</h3>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-lg whitespace-nowrap border border-slate-200">
            ⏱ {recipe.prepTime}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
          💰 1회 조리 예상 재료비: 약 {recipe.estimatedCost.toLocaleString()}원 <span className="text-blue-400 font-medium">(시장 최저가)</span>
        </span>
      </div>
      
      <div className="flex flex-wrap gap-1.5 mb-4">
        {recipe.safeConditions.map((cond: string) => (
          <span key={cond} className="text-[10px] bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold border border-emerald-100">
            ✔ {cond} 허용
          </span>
        ))}
      </div>

      <div className="bg-slate-50 p-4 rounded-2xl mb-4 border border-slate-100">
        <h4 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1">
          <Apple size={14} className="text-emerald-500"/> 조리 방법 (정밀 중량)
        </h4>
        <ul className="space-y-1.5">
          {recipe.instructions.map((step: string, idx: number) => (
            <li key={idx} className="text-xs text-slate-700 leading-relaxed font-medium">{step}</li>
          ))}
        </ul>
      </div>

      {recipe.warning && (
        <div className="flex items-start gap-2 bg-red-50 p-3 rounded-xl border border-red-100 mb-4">
          <ShieldAlert size={16} className="text-red-500 mt-0.5 shrink-0" />
          <div>
            <span className="text-[10px] font-bold text-red-600 block mb-0.5">식단 주의사항</span>
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              {recipe.warning}
            </p>
          </div>
        </div>
      )}

      <div className="flex items-start gap-2 bg-blue-50/50 p-3 rounded-xl border border-blue-100/50 mb-5">
        <Activity size={16} className="text-blue-500 mt-0.5 shrink-0" />
        <div>
          <span className="text-[10px] font-bold text-blue-600 block mb-0.5">물리치료적 영양 시너지 효과</span>
          <p className="text-xs text-slate-700 font-medium leading-relaxed">
            {recipe.rehabBenefit}
          </p>
        </div>
      </div>

      {/* E-Commerce Affiliate Ad Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg mt-5">
        {/* Main Ad (Always Visible - Highest Bidder) */}
        <div 
          className="p-3 flex items-center justify-between gap-3 hover:bg-slate-800 cursor-pointer transition-colors" 
          onClick={() => setIsAdsOpen(!isAdsOpen)}
        >
          <div className="flex items-center gap-3 flex-1 overflow-hidden">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center text-yellow-400 shrink-0 border border-slate-600 shadow-inner">
              <ShoppingCart size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-black text-yellow-400 mb-0.5 flex items-center gap-1">
                <span className="bg-yellow-400 text-slate-900 px-1.5 py-[1px] rounded text-[8px] uppercase tracking-bold">AD</span>
                안전 식재료 즉시 구매
              </div>
              <h4 className="text-xs font-black text-white truncate">{mainAd.name}</h4>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] font-black text-white">{mainAd.price.toLocaleString()}원</span>
                <div className="flex items-center text-[10px] text-slate-400">
                  <Star size={10} className="text-yellow-400 fill-yellow-400 mr-0.5" />
                  {mainAd.rating} ({mainAd.reviews})
                </div>
              </div>
            </div>
          </div>
          <div className="text-slate-400 shrink-0 px-2 flex flex-col items-center">
            <span className="text-[9px] font-bold mb-1 text-slate-300">{isAdsOpen ? '닫기' : '더보기'}</span>
            {isAdsOpen ? <ChevronUp size={16} className="text-white"/> : <ChevronDown size={16} className="text-white"/>}
          </div>
        </div>

        {/* Expanded Sub Ads (Accordion) */}
        {isAdsOpen && (
          <div className="border-t border-slate-700 bg-slate-800 p-2.5 space-y-2">
            {subAds.map((ad, idx) => (
              <a 
                key={idx} 
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center justify-between p-2.5 bg-slate-900 rounded-xl border border-slate-700 hover:border-yellow-400 hover:shadow-md transition-all cursor-pointer group"
              >
                 <div className="flex-1 min-w-0 pr-2">
                   <h4 className="text-[11px] font-bold text-slate-200 group-hover:text-yellow-400 transition-colors truncate">{ad.name}</h4>
                   <div className="flex items-center gap-2 mt-0.5">
                     <span className="text-[11px] font-black text-white">{ad.price.toLocaleString()}원</span>
                     <span className="text-[9px] text-slate-400 flex items-center">
                       <Star size={8} className="text-yellow-400 fill-yellow-400 mr-0.5" />
                       {ad.rating}
                     </span>
                   </div>
                 </div>
                 <button className="text-[10px] bg-slate-700 text-white font-bold px-3 py-1.5 rounded-lg group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
                   구매하기
                 </button>
              </a>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default function NutritionPage() {
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      if (q) {
        setSearchQuery(q);
      }
    }
  }, []);

  const toggleCondition = (conditionId: string) => {
    setSelectedConditions(prev => 
      prev.includes(conditionId) 
        ? prev.filter(c => c !== conditionId)
        : [...prev, conditionId]
    );
  };

  const filteredRecipes = useMemo(() => {
    return recipeData.filter(recipe => {
      const matchesCondition = selectedConditions.every(cond => recipe.safeConditions.includes(cond));
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = query === '' || 
        recipe.title.toLowerCase().includes(query) || 
        recipe.ingredients.some(ing => ing.toLowerCase().includes(query));

      return matchesCondition && matchesSearch;
    });
  }, [selectedConditions, searchQuery]);

  return (
    <div className="py-4 pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-800">
          <Apple className="text-emerald-500" /> 기저질환 맞춤형 식단 검색
        </h1>
        <p className="text-slate-500 text-sm mt-1">9대 질환 가이드라인에 따른 안전한 식재료와 레시피를 찾아보세요.</p>
        <p className="text-[10px] text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg mt-3 inline-block font-medium">
          * 신장(저칼륨), 통풍(저퓨린), 고혈압(저나트륨) 등 엄격한 배제 식단이 적용되었습니다.
        </p>
      </div>

      {/* Conditions Filter */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200 mb-6">
        <h3 className="text-xs font-bold text-slate-400 mb-3">1단계. 가지고 계신 기저질환을 모두 선택하세요</h3>
        <div className="grid grid-cols-2 md:flex md:flex-wrap gap-2">
          {CONDITIONS.map(cond => {
            const isSelected = selectedConditions.includes(cond.id);
            return (
              <button
                key={cond.id}
                onClick={() => toggleCondition(cond.id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected 
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cond.icon}
                {cond.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
          placeholder="식재료 검색 (예: 계란, 연어, 두부...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredRecipes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <Apple size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">조건에 맞는 레시피가 없습니다.</p>
            <p className="text-xs text-slate-400 mt-1">해당 기저질환에 위험한 식재료일 수 있습니다.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            <div className="text-xs font-bold text-emerald-600 mb-2">
              총 {filteredRecipes.length}개의 맞춤 레시피가 검색되었습니다.
            </div>
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
