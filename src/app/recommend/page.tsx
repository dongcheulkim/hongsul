'use client';
import { useState } from 'react';
import Link from 'next/link';
import { recommendations } from '@/data/recommend';
import { categories } from '@/data/mock';
import { findDrinkByName } from '@/data/drinks';
import { CategorySlug } from '@/lib/types';
import { pickCollections } from '@/data/picks';

type Tab = 'beginner' | 'heavy' | 'hangover';
const tabs: { key: Tab; label: string; icon: string; desc: string }[] = [
  { key: 'beginner', label: '술찌 추천', icon: '', desc: '입문자를 위한 술' },
  { key: 'heavy', label: '주당 추천', icon: '', desc: '애주가를 위한 술' },
  { key: 'hangover', label: '숙취 보조', icon: '', desc: '숙취해소 가이드' },
];

export default function RecommendPage() {
  const [active, setActive] = useState<Tab>('beginner');
  const [catFilter, setCatFilter] = useState<CategorySlug | 'all'>('all');

  const filtered = recommendations.filter(r => r.type === active);

  // 카테고리 필터 적용 (숙취 보조는 카테고리 없으므로 필터 무시)
  const filteredItems = filtered.map(rec => ({
    ...rec,
    items: catFilter === 'all' || active === 'hangover'
      ? rec.items
      : rec.items.filter(item => item.category === catFilter),
  })).filter(rec => rec.items.length > 0);

  // 현재 탭에서 사용 가능한 카테고리 목록
  const availableCats = new Set<string>();
  filtered.forEach(rec => rec.items.forEach(item => { if (item.category) availableCats.add(item.category); }));

  // 카테고리별 drink 데이터에서 매칭되는 술 찾기
  function findDrink(name: string) {
    return findDrinkByName(name);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-100 font-serif">추천 가이드</h1>
        <p className="text-[13px] text-gray-500 mt-1">홍술이 직접 골라주는 맞춤 추천</p>
      </div>

      {/* 홍술 기획 추천 */}
      <section className="mb-6">
        <h2 className="text-[14px] font-bold text-gray-200 mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-point rounded-full" />
          홍술 기획 추천
        </h2>
        <div className="grid grid-cols-3 gap-1.5">
          {pickCollections.map(col => (
            <Link key={col.id} href={`/hongpick/${col.id}`}
              className="card-luxury px-2.5 py-2 group active:scale-[0.97] transition-transform text-center">
              <span className="text-[10px] font-medium text-gray-300 group-hover:text-point transition-colors line-clamp-1">{col.title.replace(' TOP 8','').replace('집에서 ','')}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="divider-pink mb-6" />

      {/* 타입 탭 */}
      <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
        {tabs.map(t => (
          <button key={t.key} onClick={() => { setActive(t.key); setCatFilter('all'); }}
            className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${active === t.key ? 'bg-point text-white' : 'bg-bg-card border border-white/[0.06] text-gray-400'}`}>
            <div className="text-left">
              <div className="text-[13px]">{t.label}</div>
              <div className={`text-[10px] ${active === t.key ? 'text-white/60' : 'opacity-50'}`}>{t.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* 카테고리 필터 (숙취 보조 탭에서는 숨김) */}
      {active !== 'hangover' && (
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar mb-6 pb-1">
          <button onClick={() => setCatFilter('all')}
            className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${catFilter === 'all' ? 'bg-white/10 text-gray-200 border border-white/20' : 'text-gray-500 border border-transparent'}`}>
            전체
          </button>
          {categories.filter(c => availableCats.has(c.slug)).map(c => (
            <button key={c.slug} onClick={() => setCatFilter(c.slug)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${catFilter === c.slug ? 'bg-white/10 text-gray-200 border border-white/20' : 'text-gray-500 border border-transparent'}`}>
              {c.name}
            </button>
          ))}
        </div>
      )}

      {/* 추천 목록 */}
      <div className="space-y-6">
        {filteredItems.map(rec => (
          <section key={rec.id} className="animate-fade-up">
            <div className="mb-3">
              <h2 className="text-[15px] font-semibold text-gray-100">{rec.title}</h2>
              <p className="text-[12px] text-gray-500 mt-0.5">{rec.description}</p>
            </div>
            <div className="space-y-2">
              {rec.items.map((item, i) => {
                const matchedDrink = findDrink(item.name);
                const catInfo = item.category ? categories.find(c => c.slug === item.category) : null;

                return (
                  <div key={i} className="card-luxury p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-point/10 flex items-center justify-center shrink-0 mt-0.5"><span className="text-[11px] text-point font-bold">{i+1}</span></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                          <h3 className="text-[14px] font-semibold text-gray-100">{item.name}</h3>
                          {catInfo && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/[0.06] text-gray-500">{catInfo.name}</span>
                          )}
                        </div>
                        <p className="text-[12px] text-gray-400 leading-relaxed">{item.description}</p>

                        {/* 매칭되는 술이 있으면 리뷰 수/별점 + 링크 */}
                        {matchedDrink && matchedDrink.reviewCount > 0 && (
                          <Link href={`/drink/${matchedDrink.id}`} className="inline-flex items-center gap-2 mt-2 group">
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map(s => (
                                <span key={s} className={`text-[9px] ${s <= Math.round(matchedDrink.avgRating) ? 'text-point' : 'text-gray-700'}`}>★</span>
                              ))}
                            </div>
                            <span className="text-[10px] text-gray-500">{matchedDrink.avgRating} ({matchedDrink.reviewCount}개 리뷰)</span>
                            <span className="text-[10px] text-point opacity-0 group-hover:opacity-100 transition-opacity">보기 →</span>
                          </Link>
                        )}

                        {matchedDrink && matchedDrink.reviewCount === 0 && (
                          <Link href={`/drink/${matchedDrink.id}`} className="inline-block mt-2 text-[10px] text-gray-600 hover:text-point transition-colors">
                            첫 리뷰 작성하기 →
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-[14px]">해당 카테고리의 추천이 없어요</p>
            <button onClick={() => setCatFilter('all')} className="text-[12px] text-point mt-2">전체 보기</button>
          </div>
        )}
      </div>

      {/* 홍술 팁 */}
      <div className="mt-8 bg-point/10 border border-point/20 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-point/20 flex items-center justify-center text-[11px] text-point font-bold">H</div>
          <span className="text-[13px] font-semibold text-point">홍술의 팁</span>
        </div>
        {active === 'beginner' && <p className="text-[13px] text-gray-400 leading-relaxed">처음엔 도수 낮고 달콤한 술부터 시작하세요. 자신의 속도로 즐기는 게 중요합니다. 무리하지 마세요!</p>}
        {active === 'heavy' && <p className="text-[13px] text-gray-400 leading-relaxed">진짜 술을 즐기려면 천천히 음미하며 마시는 습관이 중요합니다. 양보다 질!</p>}
        {active === 'hangover' && <p className="text-[13px] text-gray-400 leading-relaxed">가장 좋은 숙취 해소법은 적당히 마시는 것. 그래도 마셨다면 수분 보충이 핵심!</p>}
      </div>
    </div>
  );
}
