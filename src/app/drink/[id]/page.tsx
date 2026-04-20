import Image from 'next/image';
import Link from 'next/link';
import { drinks } from '@/data/drinks';
import { categories, stores } from '@/data/mock';
import StoreCard from '@/components/StoreCard';
import DrinkReviewForm from '@/components/DrinkReviewForm';

export function generateStaticParams() {
  return drinks.map(d => ({ id: d.id }));
}

export default function DrinkPage({ params }: { params: { id: string } }) {
  const drink = drinks.find(d => d.id === params.id);

  if (!drink) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <p className="text-gray-500">술을 찾을 수 없습니다.</p>
      <Link href="/" className="text-point text-sm mt-4 inline-block">홈으로</Link>
    </div>
  );

  const cat = categories.find(c => c.slug === drink.category);
  const relStores = stores.filter(s => s.categories.includes(drink.category)).slice(0, 4);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden mb-6">
        {drink.image && <Image src={drink.image} alt={drink.name} fill className="object-cover" sizes="800px" priority />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          {cat && <Link href={`/category/${cat.slug}`} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 backdrop-blur text-white/80 inline-block mb-2">{cat.name}</Link>}
          <h1 className="text-2xl md:text-3xl font-bold text-white font-serif">{drink.name}</h1>
          <p className="text-[13px] text-white/60 mt-1">{drink.tagline}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-6 flex-wrap">
        {drink.abv && <span className="text-[12px] px-3 py-1 rounded-full bg-bg-card border border-white/[0.06] text-gray-400">도수 {drink.abv}</span>}
        {drink.origin && <span className="text-[12px] px-3 py-1 rounded-full bg-bg-card border border-white/[0.06] text-gray-400">{drink.origin}</span>}
      </div>

      <DrinkReviewForm drinkName={drink.name} category={drink.category} initialReviews={drink.reviews} />

      {relStores.length > 0 && (
        <section>
          <h2 className="text-[15px] font-bold text-gray-100 mb-4">구매할 수 있는 곳</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">{relStores.map(s => <div key={s.id} className="shrink-0 w-[260px]"><StoreCard store={s} /></div>)}</div>
        </section>
      )}
    </div>
  );
}
