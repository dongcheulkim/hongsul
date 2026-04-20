import Link from 'next/link';
import Image from 'next/image';
import { Review } from '@/lib/types';
import { categories } from '@/data/mock';
import { drinkImages, categoryImages } from '@/lib/images';

export default function ReviewCard({ review, showCategory = true }: { review: Review; showCategory?: boolean }) {
  const category = categories.find((c) => c.slug === review.category);
  const tagline = review.title.includes('—') ? review.title.split('—')[1].trim() : review.title;
  const img = drinkImages[review.id] || categoryImages[review.category] || '';

  return (
    <Link href={`/review/${review.id}`} className="block">
      <article className="card-luxury active:scale-[0.98] transition-transform flex overflow-hidden">
        <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 bg-[#1a1a1a]">
          {img && <Image src={img} alt={review.drinkName} fill className="object-cover" sizes="96px" unoptimized />}
        </div>
        <div className="flex-1 min-w-0 px-3.5 py-3 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 mb-0.5">
            {showCategory && category && <span className="text-[10px] text-point-faint">{category.name}</span>}
            <h3 className="text-[14px] font-semibold text-gray-100 truncate">{review.drinkName}</h3>
            {review.isHongPick && (
              <span className="shrink-0 text-[8px] px-1.5 py-0.5 rounded bg-point text-white font-bold">PICK</span>
            )}
          </div>
          <p className="text-[11px] text-gray-500 truncate mb-1.5">{tagline}</p>
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
              <span key={s} className={`text-[10px] ${s <= review.rating ? 'text-point' : 'text-gray-700'}`}>★</span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
