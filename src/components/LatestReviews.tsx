'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getReviews } from '@/lib/reviewStore';
import { Review } from '@/lib/types';

export default function LatestReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    setReviews(getReviews().slice(0, 10));
  }, []);

  if (reviews.length === 0) {
    return (
      <div className="card-luxury p-8 text-center">
        <p className="text-gray-500 text-[14px] mb-2">아직 리뷰가 없어요</p>
        <p className="text-gray-600 text-[12px]">첫 번째 리뷰를 작성해보세요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {reviews.map(r => (
        <Link key={r.id} href={`/review/${r.id}`} className="block">
          <div className="card-luxury px-4 py-3.5 active:scale-[0.98] transition-transform flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <h3 className="text-[14px] font-semibold text-gray-100 truncate">{r.drinkName}</h3>
              </div>
              <p className="text-[11px] text-gray-500 truncate">{r.title}</p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => <span key={s} className={`text-[10px] ${s<=r.rating?'text-point':'text-gray-700'}`}>★</span>)}
              </div>
              <span className="text-[10px] text-gray-600">{r.author}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
