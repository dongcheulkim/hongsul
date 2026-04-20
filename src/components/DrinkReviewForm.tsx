'use client';

import { useState, useEffect } from 'react';
import { addReview, getReviewsByDrinkName } from '@/lib/reviewStore';
import { useAuth } from '@/lib/auth';
import { Review, CategorySlug } from '@/lib/types';

export default function DrinkReviewForm({ drinkName, category, initialReviews }: { drinkName: string; category: CategorySlug; initialReviews: Review[] }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(0);
  const [userReviews, setUserReviews] = useState<Review[]>([]);

  useEffect(() => { setUserReviews(getReviewsByDrinkName(drinkName)); }, [drinkName]);

  const allReviews = [...initialReviews, ...userReviews];
  const ratings = allReviews.map(r => r.rating);
  const avgRating = ratings.length > 0 ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10 : 0;
  const dist = [0, 0, 0, 0, 0];
  ratings.forEach(r => { if (r >= 1 && r <= 5) dist[r - 1]++; });
  const maxDist = Math.max(...dist, 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !rating) { alert('별점과 내용을 입력해주세요.'); return; }
    const newReview = addReview({
      title: `${drinkName} 리뷰`, drinkName, category, rating,
      content: content.trim(), author: user?.nickname || '익명',
    });
    setUserReviews(prev => [newReview, ...prev]);
    setContent(''); setRating(0);
  };

  return (
    <>
      {/* 별점 요약 */}
      <div className="card-luxury p-6 mb-6">
        <h2 className="text-[15px] font-bold text-gray-100 mb-4">리뷰 요약</h2>
        <div className="flex gap-6 items-start">
          <div className="text-center shrink-0">
            <div className="text-4xl font-bold text-point">{avgRating > 0 ? avgRating : '-'}</div>
            <div className="flex gap-0.5 justify-center mt-1">{[1,2,3,4,5].map(s => <span key={s} className={`text-sm ${s<=Math.round(avgRating)?'text-point':'text-gray-700'}`}>★</span>)}</div>
            <p className="text-[11px] text-gray-500 mt-1">{allReviews.length}개의 리뷰</p>
          </div>
          <div className="flex-1 space-y-1.5">
            {[5,4,3,2,1].map(star => (
              <div key={star} className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500 w-4 text-right">{star}</span>
                <span className="text-[10px] text-point">★</span>
                <div className="flex-1 h-2 bg-white/[0.04] rounded-full overflow-hidden"><div className="h-full bg-point/40 rounded-full" style={{ width: `${(dist[star-1]/maxDist)*100}%` }} /></div>
                <span className="text-[10px] text-gray-600 w-5 text-right">{dist[star-1]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 리뷰 작성 */}
      <div className="card-luxury p-6 mb-6">
        <h2 className="text-[15px] font-bold text-gray-100 mb-4">리뷰 작성하기</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <p className="text-[12px] text-gray-500 mb-1.5">별점</p>
            <div className="flex gap-1.5">{[1,2,3,4,5].map(s => (<button key={s} type="button" onClick={()=>setRating(s)} className={`text-2xl transition-colors ${s<=rating?'text-point':'text-gray-700'}`}>★</button>))}{rating>0&&<span className="text-[12px] text-gray-500 self-center ml-1">{rating}점</span>}</div>
          </div>
          <textarea placeholder="이 술에 대한 솔직한 후기를 남겨주세요..." value={content} onChange={e=>setContent(e.target.value)} rows={4}
            className="w-full bg-bg-muted/50 border border-white/[0.06] rounded-xl px-3.5 py-2.5 text-[13px] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-point/30 resize-none transition-colors" />
          <button type="submit" className="w-full py-3 bg-point text-white text-[14px] font-semibold rounded-xl active:opacity-80 transition-all">리뷰 등록하기</button>
        </form>
      </div>

      {/* 리뷰 목록 */}
      <div className="mb-8">
        <h2 className="text-[15px] font-bold text-gray-100 mb-4">후기 <span className="text-point">{allReviews.length}</span></h2>
        {allReviews.length===0 && <div className="text-center py-10 card-luxury"><p className="text-gray-500 text-[14px]">아직 리뷰가 없어요</p></div>}
        <div className="space-y-3">
          {allReviews.map(r => (
            <div key={r.id} className="card-luxury p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-bg-muted flex items-center justify-center text-[11px] text-gray-400 font-bold">{r.author[0]}</div>
                  <span className="text-[13px] font-medium text-gray-200">{r.author}</span>
                </div>
                <span className="text-[10px] text-gray-600">{r.createdAt}</span>
              </div>
              <div className="flex gap-0.5 mb-2">{[1,2,3,4,5].map(s => <span key={s} className={`text-[11px] ${s<=r.rating?'text-point':'text-gray-700'}`}>★</span>)}</div>
              <p className="text-[13px] text-gray-300 leading-[1.7]">{r.content}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
