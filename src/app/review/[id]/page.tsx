'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { categories, stores } from '@/data/mock';
import { drinkImages, categoryImages } from '@/lib/images';
import { getReviewById } from '@/lib/reviewStore';
import CommentSection from '@/components/CommentSection';
import StoreCard from '@/components/StoreCard';
import { Review } from '@/lib/types';

export default function ReviewDetail({ params }: { params: { id: string } }) {
  const [review, setReview] = useState<Review | null | undefined>(undefined);

  useEffect(() => {
    const r = getReviewById(params.id);
    setReview(r || null);
  }, [params.id]);

  if (review === undefined) return <div className="py-20 text-center text-gray-500">불러오는 중...</div>;
  if (!review) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <p className="text-gray-500">리뷰를 찾을 수 없습니다.</p>
      <Link href="/" className="text-point text-sm mt-4 inline-block">홈으로</Link>
    </div>
  );

  const cat = categories.find(c => c.slug === review.category);
  const img = drinkImages[review.id] || categoryImages[review.category] || '';
  const relStores = stores.filter(s => s.categories.includes(review.category)).slice(0, 4);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {img && (
        <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-6">
          <Image src={img} alt={review.drinkName} fill className="object-cover" sizes="800px" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-2 mb-2">
              {cat && <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 backdrop-blur text-white/80">{cat.name}</span>}
              {review.isHongPick && <span className="text-[10px] px-2 py-0.5 rounded bg-point text-white font-bold">홍술's Pick</span>}
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-white font-serif leading-snug">{review.title}</h1>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 mb-6 px-1">
        <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <span key={s} className={`text-sm ${s<=review.rating?'text-point':'text-gray-700'}`}>★</span>)}</div>
        <span className="text-[12px] text-gray-400">{review.drinkName}</span>
        <span className="text-[12px] text-gray-500">{review.author} · {review.createdAt}</span>
      </div>

      <div className="card-luxury p-6 mb-6">
        <p className="text-[14px] text-gray-300 leading-[1.9] whitespace-pre-line">{review.content}</p>
      </div>

      {review.hongFeedback && (
        <div className="bg-gradient-to-r from-point/15 via-point/8 to-transparent border border-point/20 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-point flex items-center justify-center text-sm text-white font-bold">홍</div>
            <div>
              <h3 className="text-[14px] font-bold text-point">홍술의 한마디</h3>
              <p className="text-[10px] text-gray-500">주인장 피드백</p>
            </div>
          </div>
          <p className="text-[14px] text-gray-300 leading-[1.8]">{review.hongFeedback}</p>
        </div>
      )}

      {relStores.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-bold text-gray-100">이 술을 파는 곳</h2>
            <Link href="/stores" className="text-[12px] text-point hover:underline">더보기</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 lg:grid lg:grid-cols-2 lg:overflow-visible">
            {relStores.map(s => <div key={s.id} className="shrink-0 w-[260px] lg:w-auto"><StoreCard store={s} /></div>)}
          </div>
        </section>
      )}

      <div className="divider-pink mb-8" />
      <CommentSection reviewId={review.id} initialComments={review.comments} />
    </div>
  );
}
