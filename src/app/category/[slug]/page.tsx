import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { categories, bannerAds } from '@/data/mock';
import { getDrinksByCategory } from '@/data/drinks';
import { categoryImages } from '@/lib/images';
import BannerAd from '@/components/BannerAd';

export function generateStaticParams() { return categories.map(c => ({ slug: c.slug })); }

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = categories.find(c => c.slug === params.slug);
  if (!cat) notFound();
  const drinkList = getDrinksByCategory(params.slug as any);
  const sideAd = bannerAds.find(a => a.position === 'sidebar');
  const img = categoryImages[cat.slug];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Hero */}
      <div className="relative h-40 md:h-52 rounded-2xl overflow-hidden mb-6">
        <Image src={img} alt={cat.name} fill className="object-cover" sizes="1200px" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
          <h1 className="text-xl md:text-2xl font-bold text-point font-serif">{cat.name}</h1>
          <p className="text-[12px] text-white/60 mt-1">{cat.description} · {drinkList.length}종</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-6">
        <Link href="/" className="shrink-0 px-3.5 py-1.5 rounded-full text-[12px] bg-bg-card border border-white/[0.06] text-gray-500">전체</Link>
        {categories.map(c => (
          <Link key={c.slug} href={`/category/${c.slug}`}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${c.slug===params.slug?'bg-point text-white':'bg-bg-card border border-white/[0.06] text-gray-500'}`}>
            {c.name}
          </Link>
        ))}
      </div>

      <div className="lg:grid lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2">
          {/* Drink Grid - 쿠팡 스타일 */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {drinkList.map(drink => (
              <Link key={drink.id} href={`/drink/${drink.id}`} className="card-luxury overflow-hidden group">
                {/* 이미지 */}
                <div className="relative h-32 md:h-40 bg-bg-muted">
                  {drink.image && <Image src={drink.image} alt={drink.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="250px" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {drink.reviewCount > 0 && drink.avgRating >= 4.5 && (
                    <span className="absolute top-2 left-2 text-[8px] px-1.5 py-0.5 bg-point text-white rounded font-bold">BEST</span>
                  )}
                </div>
                {/* 정보 */}
                <div className="p-3">
                  <h3 className="text-[13px] font-semibold text-gray-100 line-clamp-1">{drink.name}</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-1">{drink.tagline}</p>
                  {drink.abv && <p className="text-[10px] text-point-faint mt-1">{drink.abv} · {drink.origin}</p>}

                  {/* 별점 + 리뷰수 */}
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="flex gap-px">
                      {[1,2,3,4,5].map(s => (
                        <span key={s} className={`text-[10px] ${s <= Math.round(drink.avgRating) ? 'text-point' : 'text-gray-700'}`}>★</span>
                      ))}
                    </div>
                    {drink.reviewCount > 0 ? (
                      <span className="text-[10px] text-gray-500">{drink.avgRating} ({drink.reviewCount})</span>
                    ) : (
                      <span className="text-[10px] text-gray-600">리뷰 없음</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <aside className="hidden lg:block space-y-4">
          {sideAd && <BannerAd ad={sideAd} variant="sidebar" />}
          <div className="card-luxury p-6">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-4">인기 {cat.name}</h3>
            {[...drinkList].sort((a,b) => b.avgRating - a.avgRating).slice(0, 5).map((d, i) => (
              <Link key={d.id} href={`/drink/${d.id}`} className="flex items-center gap-2 py-1.5 group">
                <span className="text-[11px] text-gray-600 w-4">{i + 1}</span>
                <span className="text-[12px] text-gray-400 flex-1 truncate group-hover:text-point transition-colors">{d.name}</span>
                <span className="text-[10px] text-gray-500">{d.avgRating > 0 ? `★ ${d.avgRating}` : '-'}</span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
