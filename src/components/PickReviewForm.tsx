'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { Review } from '@/lib/types';

const PICK_REVIEWS_KEY = 'hongsul_pick_reviews';

function getPickReviews(collectionId: string): Review[] {
  if (typeof window === 'undefined') return [];
  const all = JSON.parse(localStorage.getItem(PICK_REVIEWS_KEY) || '{}');
  return all[collectionId] || [];
}

function addPickReview(collectionId: string, review: Review) {
  const all = JSON.parse(localStorage.getItem(PICK_REVIEWS_KEY) || '{}');
  if (!all[collectionId]) all[collectionId] = [];
  all[collectionId].unshift(review);
  localStorage.setItem(PICK_REVIEWS_KEY, JSON.stringify(all));
}

export default function PickReviewForm({ collectionId, collectionTitle }: { collectionId: string; collectionTitle: string }) {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [content, setContent] = useState('');
  const [reviews, setReviews] = useState<Review[]>([]);

  const isHongsulOrMebin = user && (user.nickname === '홍술' || user.nickname === '메빈');

  useEffect(() => { setReviews(getPickReviews(collectionId)); }, [collectionId]);

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    const newReview: Review = {
      id: `pr-${Date.now()}`,
      title: `${collectionTitle} 리뷰`,
      drinkName: collectionTitle,
      category: 'wine',
      rating: 5,
      content: content.trim(),
      author: user?.nickname || '',
      createdAt: new Date().toISOString().split('T')[0],
      comments: [],
      isHongPick: true,
    };
    addPickReview(collectionId, newReview);
    setReviews(prev => [newReview, ...prev]);
    setContent('');
    setShowForm(false);
  };

  return (
    <>
      {isHongsulOrMebin && (
        <button onClick={() => setShowForm(!showForm)}
          className="w-full mb-4 py-3 bg-point text-white text-[13px] font-semibold rounded-xl active:opacity-80 transition-all">
          {showForm ? '닫기' : `${user?.nickname}의 리뷰 작성하기`}
        </button>
      )}

      {showForm && isHongsulOrMebin && (
        <form onSubmit={submitReview} className="card-luxury p-5 mb-6 animate-fade-up">
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] text-white font-bold ${user?.nickname === '홍술' ? 'bg-point' : 'bg-purple-500'}`}>
              {user?.nickname === '홍술' ? '홍' : '메'}
            </div>
            <span className={`text-[13px] font-bold ${user?.nickname === '홍술' ? 'text-point' : 'text-purple-400'}`}>{user?.nickname}</span>
          </div>
          <textarea value={content} onChange={e => setContent(e.target.value)} rows={4} placeholder="이 컬렉션에 대한 리뷰를 작성하세요..."
            className="w-full bg-bg-muted/50 border border-white/[0.06] rounded-xl px-3.5 py-2.5 text-[13px] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-point/30 resize-none transition-colors mb-3" />
          <button type="submit" className="w-full py-2.5 bg-point text-white text-[13px] font-medium rounded-xl active:opacity-80 transition-all">등록</button>
        </form>
      )}

      {reviews.length > 0 && (
        <div className="space-y-3 mb-6">
          {reviews.map(r => (
            <div key={r.id} className={`rounded-2xl p-5 border ${r.author === '홍술' ? 'bg-point/[0.06] border-point/20' : 'bg-purple-500/[0.06] border-purple-500/20'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] text-white font-bold ${r.author === '홍술' ? 'bg-point' : 'bg-purple-500'}`}>
                  {r.author === '홍술' ? '홍' : '메'}
                </div>
                <span className={`text-[12px] font-semibold ${r.author === '홍술' ? 'text-point' : 'text-purple-400'}`}>{r.author}</span>
                <span className="text-[10px] text-gray-600 ml-auto">{r.createdAt}</span>
              </div>
              <p className="text-[13px] text-gray-300 leading-[1.7]">{r.content}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
