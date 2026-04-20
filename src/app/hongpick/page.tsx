import Link from 'next/link';
import { reviews, bannerAds } from '@/data/mock';
import ReviewCard from '@/components/ReviewCard';
import BannerAd from '@/components/BannerAd';

export default function HongPickPage() {
  const picks = reviews.filter(r => r.isHongPick);
  const sideAd = bannerAds.find(a => a.position === 'sidebar');

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-100 font-serif mb-3">홍술's Pick</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-point flex items-center justify-center text-sm text-white font-bold">홍</div>
            <div>
              <p className="text-[13px] font-semibold text-gray-200">홍술</p>
              <p className="text-[10px] text-gray-500">주인장</p>
            </div>
          </div>
          <div className="w-px h-8 bg-white/[0.06]" />
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-sm text-white font-bold">메</div>
            <div>
              <p className="text-[13px] font-semibold text-gray-200">메빈</p>
              <p className="text-[10px] text-gray-500">홍술의 친구</p>
            </div>
          </div>
        </div>
        <p className="text-[12px] text-gray-500 mt-3">둘이서 직접 마시고 선별한 리뷰</p>
      </div>

      {/* Review Picks */}
      <div className="lg:grid lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2">
          {picks.length > 0 ? (
            <div className="space-y-2">{picks.map(r => <ReviewCard key={r.id} review={r} />)}</div>
          ) : (
            <div className="card-luxury p-10 text-center">
              <p className="text-gray-500 text-[14px] mb-2">아직 선별된 리뷰가 없어요</p>
              <p className="text-gray-600 text-[12px]">홍술과 메빈이 리뷰를 선별하면 여기에 표시됩니다</p>
            </div>
          )}
        </div>

        <aside className="hidden lg:block space-y-4">
          {sideAd && <BannerAd ad={sideAd} variant="sidebar" />}
          <div className="card-luxury p-6">
            <h3 className="text-xs font-bold text-point uppercase tracking-wider mb-3">홍술's Pick이란?</h3>
            <ul className="space-y-3 text-[12px] text-gray-400">
              <li className="flex items-start gap-2"><span className="text-point mt-0.5">✦</span> 홍술 & 메빈이 직접 선별한 리뷰</li>
              <li className="flex items-start gap-2"><span className="text-point mt-0.5">✦</span> 전문 피드백과 추가 팁 제공</li>
              <li className="flex items-start gap-2"><span className="text-point mt-0.5">✦</span> 메인 페이지 우선 노출</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
