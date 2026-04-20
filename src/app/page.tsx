import Link from 'next/link';
import Image from 'next/image';
import { reviews, bannerAds, categories } from '@/data/mock';
import { gatherings } from '@/data/recommend';
import { categoryImages, heroImage } from '@/lib/images';
import BannerAd from '@/components/BannerAd';
import LatestReviews from '@/components/LatestReviews';

export default function HomePage() {
  const inlineAd = bannerAds.find(a => a.position === 'inline');
  const sidebarAd = bannerAds.find(a => a.position === 'sidebar');
  const footerAd = bannerAds.find(a => a.position === 'footer');
  const hongPickCount = reviews.filter(r => r.isHongPick).length;
  const latest = [...reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 10);
  const openG = gatherings.filter(g => g.status === 'open').slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto">
      {/* ── Hero Section ── */}
      <section className="relative h-[280px] md:h-[380px] mx-4 mt-4 rounded-2xl overflow-hidden">
        <Image src={heroImage} alt="HONGSUL" fill className="object-cover" priority sizes="(max-width:768px) 100vw, 1200px" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
          <p className="text-point text-xs font-bold tracking-widest uppercase mb-2">Premium Liquor Community</p>
          <h1 className="text-2xl md:text-4xl font-bold text-white font-serif leading-tight">
            전세계 주류를<br />한 곳에서 만나다
          </h1>
          <p className="text-gray-400 text-sm mt-2 max-w-md">60종 이상의 글로벌 주류 리뷰, 전문가 추천, 커뮤니티 모임</p>
          <div className="flex gap-2 mt-4">
            <Link href="/write" className="px-5 py-2.5 bg-point text-white text-[13px] font-semibold rounded-full hover:opacity-90 transition">리뷰 작성하기</Link>
            <Link href="/recommend" className="px-5 py-2.5 bg-white/10 backdrop-blur text-white text-[13px] rounded-full border border-white/20 hover:bg-white/20 transition">추천 받기</Link>
          </div>
        </div>
      </section>

      {/* ── Category Grid ── */}
      <section className="mt-8 px-4">
        <h2 className="text-lg font-bold text-gray-100 mb-4">카테고리</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {categories.map(cat => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}
              className="group relative h-28 md:h-36 rounded-2xl overflow-hidden">
              <Image src={categoryImages[cat.slug]} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="200px" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10 group-hover:from-black/80 transition-all" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-point text-[13px] font-bold">{cat.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Quick Links ── */}
      <section className="mt-6 px-4">
        <div className="grid grid-cols-3 gap-2">
          <Link href="/recommend" className="card-luxury p-4 flex flex-col items-center gap-1.5 text-center">
            <span className="text-[13px] text-point font-bold">추천 가이드</span>
            <span className="text-[10px] text-gray-500">술찌 · 주당 · 숙취</span>
          </Link>
          <Link href="/gathering" className="card-luxury p-4 flex flex-col items-center gap-1.5 text-center">
            <span className="text-[13px] text-point font-bold">커뮤니티 모임</span>
            <span className="text-[10px] text-gray-500">시음회 · 투어</span>
          </Link>
          <Link href="/stores" className="card-luxury p-4 flex flex-col items-center gap-1.5 text-center">
            <span className="text-[13px] text-point font-bold">매장 찾기</span>
            <span className="text-[10px] text-gray-500">보틀샵 · 바</span>
          </Link>
        </div>
      </section>

      <div className="divider-pink mt-8 mx-4" />

      {/* ── Main Grid ── */}
      <div className="mt-8 lg:grid lg:grid-cols-3 lg:gap-8 lg:px-4">
        <div className="lg:col-span-2">
          {/* Latest Reviews */}
          <section className="px-4 lg:px-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-100">최신 리뷰</h2>
              <span className="text-[11px] text-gray-500">{reviews.length}개의 리뷰</span>
            </div>
            <LatestReviews />
          </section>

          <div className="px-4 lg:px-0 mt-4">{inlineAd && <BannerAd ad={inlineAd} variant="inline" />}</div>

          {/* Gatherings */}
          <section className="px-4 lg:px-0 mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-100">다가오는 모임</h2>
              <Link href="/gathering" className="text-[12px] text-point hover:underline transition">전체보기</Link>
            </div>
            {openG.length === 0 ? (
              <div className="card-luxury p-8 text-center">
                <p className="text-gray-500 text-[14px] mb-2">아직 모임이 없어요</p>
                <p className="text-gray-600 text-[12px]">첫 번째 모임을 만들어보세요!</p>
              </div>
            ) : (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {openG.map(g => (
                <Link key={g.id} href="/gathering" className="shrink-0 w-[280px] card-luxury p-5">
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-point text-white font-semibold">모집중</span>
                    <span className="text-[10px] text-gray-500">{g.date}</span>
                  </div>
                  <h3 className="text-[14px] font-semibold text-gray-100 line-clamp-1 mb-1">{g.title}</h3>
                  <p className="text-[12px] text-gray-500 line-clamp-1 mb-3">{g.location}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">{g.tags.slice(0,2).map(t => <span key={t} className="text-[9px] px-2 py-0.5 rounded-full bg-white/[0.04] text-gray-500">#{t}</span>)}</div>
                    <span className="text-[11px] text-gray-500">{g.currentMembers}/{g.maxMembers}명</span>
                  </div>
                </Link>
              ))}
            </div>
            )}
          </section>

          {/* Hong Pick CTA */}
          <div className="px-4 lg:px-0 mt-8">
            <Link href="/hongpick" className="block relative rounded-2xl overflow-hidden group">
              <div className="bg-gradient-to-r from-point/20 via-point/10 to-transparent border border-point/20 p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-point flex items-center justify-center text-xl text-white shadow-lg shadow-point/30">H</div>
                  <div>
                    <p className="text-[16px] font-bold text-white">홍술 추천 {hongPickCount}개</p>
                    <p className="text-[12px] text-gray-400 mt-0.5">주인장이 직접 선별하고 피드백을 남긴 리뷰</p>
                  </div>
                </div>
                <svg className="w-5 h-5 text-point group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block space-y-4">
          {sidebarAd && <BannerAd ad={sidebarAd} variant="sidebar" />}

          <div className="card-luxury p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-point flex items-center justify-center text-xl text-white">H</div>
              <div>
                <h3 className="text-sm font-bold text-gray-100">홍술</h3>
                <p className="text-[11px] text-gray-500">주인장 · 주류 전문 리뷰어</p>
              </div>
            </div>
            <p className="text-[12px] text-gray-400 leading-relaxed">전세계 술을 직접 마시고 솔직한 피드백을 남깁니다. 여러분의 후기도 기다리고 있어요.</p>
          </div>

          <div className="card-luxury p-6">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-4">카테고리별 리뷰</h3>
            {categories.map(cat => {
              const count = reviews.filter(r => r.category === cat.slug).length;
              const max = Math.max(...categories.map(c => reviews.filter(r => r.category === c.slug).length), 1);
              return (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className="flex items-center gap-2.5 py-2 group">
                  <span className="text-[12px] text-gray-400 w-16 group-hover:text-point transition-colors">{cat.name}</span>
                  <div className="flex-1 h-1.5 bg-white/[0.04] rounded-full overflow-hidden"><div className="h-full bg-point/25 rounded-full" style={{width:`${(count/max)*100}%`}} /></div>
                  <span className="text-[11px] text-gray-600 w-6 text-right">{count}</span>
                </Link>
              );
            })}
          </div>

          {footerAd && <BannerAd ad={footerAd} variant="footer" />}
        </aside>
      </div>
    </div>
  );
}
