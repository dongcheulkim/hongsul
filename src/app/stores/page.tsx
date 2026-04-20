'use client';
import { useState } from 'react';
import { stores, categories, bannerAds } from '@/data/mock';
import StoreCard from '@/components/StoreCard';
import BannerAd from '@/components/BannerAd';
import { CategorySlug } from '@/lib/types';

export default function StoresPage() {
  const [filter, setFilter] = useState<CategorySlug|'all'>('all');
  const sideAd = bannerAds.find(a => a.position === 'sidebar');
  const list = filter==='all' ? stores : stores.filter(s=>s.categories.includes(filter));

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-bg-card border border-white/[0.06] flex items-center justify-center text-2xl">M</div>
        <div><h1 className="text-lg font-bold text-point font-serif">매장 찾기</h1><p className="text-[12px] text-point-faint">술을 직접 구매하거나 즐길 수 있는 곳</p></div>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-5 pb-1">
        <button onClick={()=>setFilter('all')} className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${filter==='all'?'bg-point text-white':'bg-bg-card border border-white/[0.06] text-point-faint'}`}>전체</button>
        {categories.map(c=>(
          <button key={c.slug} onClick={()=>setFilter(c.slug)} className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${filter===c.slug?'bg-point text-white':'bg-bg-card border border-white/[0.06] text-point-faint'}`}>{c.name}</button>
        ))}
      </div>
      <div className="lg:grid lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3">{list.map(s=><StoreCard key={s.id} store={s} />)}</div>
        <aside className="hidden lg:block space-y-4">
          {sideAd && <BannerAd ad={sideAd} variant="sidebar" />}
          <div className="card-luxury p-5">
            <h3 className="text-xs font-semibold text-point mb-2">매장 등록</h3>
            <p className="text-[12px] text-point-faint leading-relaxed mb-3">주류 매장을 운영하고 계시다면 홍술에 등록하세요.</p>
            <a href="mailto:store@hongsul.com" className="block text-center text-[12px] px-4 py-2 bg-point text-white rounded-full hover:opacity-80 transition-all">등록 문의</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
