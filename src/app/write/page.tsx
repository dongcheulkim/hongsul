'use client';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { categories } from '@/data/mock';
import { drinks } from '@/data/drinks';
import { addReview } from '@/lib/reviewStore';
import { useAuth } from '@/lib/auth';
import { CategorySlug } from '@/lib/types';

export default function WritePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [form, setForm] = useState({ title: '', drinkName: '', category: '' as CategorySlug | '', rating: 0, content: '' });
  const [done, setDone] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => {
    const q = form.drinkName.trim().toLowerCase();
    if (q.length < 1) return [];
    return drinks.filter(d => {
      const names = [d.name.toLowerCase(), ...(d.tagline?.toLowerCase() ? [d.tagline.toLowerCase()] : [])];
      return names.some(n => n.includes(q)) || q.includes(d.name.toLowerCase());
    }).slice(0, 6);
  }, [form.drinkName]);

  const selectDrink = (name: string, category: CategorySlug) => {
    setForm({ ...form, drinkName: name, category });
    setShowSuggestions(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.drinkName || !form.category || !form.rating || !form.content) {
      alert('모든 항목을 입력해주세요.');
      return;
    }
    addReview({
      title: form.title,
      drinkName: form.drinkName,
      category: form.category as CategorySlug,
      rating: form.rating,
      content: form.content,
      author: user?.nickname || '익명',
    });
    setDone(true);
  };

  if (done) return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <h1 className="text-lg font-bold text-gray-100 font-serif mb-1">리뷰가 등록되었습니다</h1>
      <p className="text-[13px] text-gray-500 mb-6">홍술이 확인 후 피드백을 남길 수 있어요.</p>
      <button onClick={() => router.push('/')} className="px-6 py-2.5 bg-point text-white text-[13px] rounded-full">홈으로 돌아가기</button>
    </div>
  );

  const inp = "w-full bg-bg-card border border-white/[0.06] rounded-xl px-4 py-3 text-[14px] text-gray-100 placeholder-gray-600 focus:outline-none focus:border-point/30 transition-colors";

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <h1 className="text-lg font-bold text-gray-100 font-serif mb-1">리뷰 작성</h1>
      <p className="text-[12px] text-gray-500 mb-6">{user?.nickname}님, 솔직한 후기를 남겨주세요.</p>
      <form onSubmit={submit} className="space-y-5">
        {/* 술 이름 */}
        <div className="relative">
          <label className="block text-[12px] text-gray-400 mb-1.5">술 이름</label>
          <input type="text" value={form.drinkName}
            onChange={e => { setForm({ ...form, drinkName: e.target.value }); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="예: 맥캘란, 참이슬, Guinness..." className={inp} />
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 z-50 bg-[#1a1a1a] border border-white/[0.08] rounded-xl overflow-hidden shadow-2xl">
              {suggestions.map(d => {
                const cat = categories.find(c => c.slug === d.category);
                return (
                  <button key={d.id} type="button" onClick={() => selectDrink(d.name, d.category)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-white/[0.04] active:bg-white/[0.06] transition-colors text-left border-b border-white/[0.04] last:border-0">
                    <span className="text-[11px] text-point font-medium">{cat?.name}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-gray-100 truncate">{d.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{d.tagline}{d.abv ? ` · ${d.abv}` : ''}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 카테고리 */}
        <div>
          <label className="block text-[12px] text-gray-400 mb-1.5">카테고리</label>
          <div className="grid grid-cols-3 gap-2">
            {categories.map(c => (
              <button key={c.slug} type="button" onClick={() => setForm({ ...form, category: c.slug })}
                className={`py-3 rounded-xl border transition-all text-[13px] font-medium ${form.category === c.slug ? 'border-point bg-point/5 text-point' : 'border-white/[0.06] bg-bg-card text-gray-400 active:bg-bg-muted'}`}>
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* 제목 */}
        <div>
          <label className="block text-[12px] text-gray-400 mb-1.5">제목</label>
          <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="리뷰 제목" className={inp} />
        </div>

        {/* 평점 */}
        <div>
          <label className="block text-[12px] text-gray-400 mb-1.5">평점</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(s => (
              <button key={s} type="button" onClick={() => setForm({ ...form, rating: s })}
                className={`text-2xl transition-colors ${s <= form.rating ? 'text-point' : 'text-gray-700'}`}>★</button>
            ))}
            {form.rating > 0 && <span className="text-[12px] text-gray-500 self-center ml-1">{form.rating}점</span>}
          </div>
        </div>

        {/* 내용 */}
        <div>
          <label className="block text-[12px] text-gray-400 mb-1.5">리뷰 내용</label>
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}
            placeholder="맛, 향, 목넘김, 추천 안주, 가격 등..." rows={6} className={inp + ' resize-none'} />
        </div>

        <div className="flex gap-2 pt-2">
          <button type="button" onClick={() => router.back()} className="px-5 py-3 bg-bg-card border border-white/[0.06] text-gray-400 text-[13px] rounded-xl">취소</button>
          <button type="submit" className="flex-1 py-3 bg-point text-white text-[14px] font-semibold rounded-xl active:opacity-80 transition-all">리뷰 등록</button>
        </div>
      </form>
    </div>
  );
}
