'use client';
import { useState, useEffect } from 'react';
import { categories } from '@/data/mock';
import { useAuth } from '@/lib/auth';
import { CategorySlug, Gathering } from '@/lib/types';

function loadGatherings(): Gathering[] {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('hongsul_gatherings') || '[]');
}
function saveGatherings(list: Gathering[]) {
  localStorage.setItem('hongsul_gatherings', JSON.stringify(list));
}

export default function GatheringPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<CategorySlug | 'all'>('all');
  const [list, setList] = useState<Gathering[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [joined, setJoined] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState('');

  // 폼 상태
  const [form, setForm] = useState({ title: '', description: '', date: '', time: '', location: '', maxMembers: 10, category: 'all' as CategorySlug | 'all', tags: '' });

  useEffect(() => {
    setList(loadGatherings());
    const j = JSON.parse(localStorage.getItem('hongsul_joined') || '[]');
    setJoined(new Set(j));
  }, []);

  const filtered = filter === 'all' ? list : list.filter(g => g.category === filter);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 2000); };

  // 모임 만들기
  const createGathering = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.time || !form.location) { alert('필수 항목을 입력해주세요.'); return; }
    const newG: Gathering = {
      id: `g-${Date.now()}`,
      title: form.title,
      description: form.description,
      host: user?.nickname || '익명',
      date: form.date,
      time: form.time,
      location: form.location,
      maxMembers: form.maxMembers,
      currentMembers: 1,
      category: form.category,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      status: 'open',
    };
    const updated = [newG, ...list];
    setList(updated);
    saveGatherings(updated);
    setShowForm(false);
    setForm({ title: '', description: '', date: '', time: '', location: '', maxMembers: 10, category: 'all', tags: '' });
    showToast('모임이 생성되었습니다!');
  };

  // 참여 신청
  const joinGathering = (id: string) => {
    const updated = list.map(g => {
      if (g.id === id && g.currentMembers < g.maxMembers) {
        return { ...g, currentMembers: g.currentMembers + 1, status: (g.currentMembers + 1 >= g.maxMembers ? 'full' : 'open') as 'open' | 'full' | 'closed' };
      }
      return g;
    });
    setList(updated);
    saveGatherings(updated);
    const newJoined = new Set(joined);
    newJoined.add(id);
    setJoined(newJoined);
    localStorage.setItem('hongsul_joined', JSON.stringify(Array.from(newJoined)));
    showToast('참여 신청 완료!');
  };

  const inp = "w-full bg-bg-card border border-white/[0.06] rounded-xl px-4 py-3 text-[14px] text-gray-100 placeholder-gray-600 focus:outline-none focus:border-point/30 transition-colors";

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* 토스트 */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 bg-point text-white text-[13px] font-medium rounded-2xl shadow-2xl animate-fade-up">{toast}</div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-100 font-serif">커뮤니티 모임</h1>
          <p className="text-[13px] text-gray-500 mt-1">함께 마시고, 함께 즐기는 주류 모임</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-point text-white text-[12px] font-semibold rounded-full active:opacity-80 transition-all">
          {showForm ? '닫기' : '+ 모임 만들기'}
        </button>
      </div>

      {/* ── 모임 만들기 폼 ── */}
      {showForm && (
        <form onSubmit={createGathering} className="card-luxury p-5 mb-6 space-y-3 animate-fade-up">
          <h3 className="text-[14px] font-bold text-gray-200 mb-2">새 모임 만들기</h3>
          <input type="text" placeholder="모임 제목 *" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className={inp} required />
          <textarea placeholder="모임 설명" value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className={inp + ' resize-none'} />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className={inp} required />
            <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className={inp} required />
          </div>
          <input type="text" placeholder="장소 *" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className={inp} required />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-gray-500 mb-1">최대 인원</label>
              <input type="number" min={2} max={50} value={form.maxMembers} onChange={e => setForm({...form, maxMembers: Number(e.target.value)})} className={inp} />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-1">카테고리</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value as any})}
                className={inp}>
                <option value="all">전체</option>
                {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <input type="text" placeholder="태그 (쉼표로 구분: 성수, 위스키, 입문자)" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} className={inp} />
          <button type="submit" className="w-full py-3 bg-point text-white text-[14px] font-semibold rounded-xl active:opacity-80 transition-all">모임 생성</button>
        </form>
      )}

      {/* 필터 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
        <button onClick={() => setFilter('all')} className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${filter === 'all' ? 'bg-point text-white' : 'bg-bg-card border border-white/[0.06] text-gray-500'}`}>전체</button>
        {categories.map(c => (
          <button key={c.slug} onClick={() => setFilter(c.slug)} className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${filter === c.slug ? 'bg-point text-white' : 'bg-bg-card border border-white/[0.06] text-gray-500'}`}>{c.name}</button>
        ))}
      </div>

      {/* 모임 목록 */}
      {filtered.length === 0 && (
        <div className="card-luxury p-10 text-center">
          <p className="text-gray-500 text-[14px] mb-2">아직 모임이 없어요</p>
          <p className="text-gray-600 text-[12px]">첫 번째 모임을 만들어보세요!</p>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map(g => {
          const cat = categories.find(c => c.slug === g.category);
          const full = g.status === 'full';
          const pct = Math.round((g.currentMembers / g.maxMembers) * 100);
          const alreadyJoined = joined.has(g.id);

          return (
            <div key={g.id} className="card-luxury p-5">
              <div className="flex items-center gap-2 mb-2.5">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${full ? 'bg-gray-700 text-gray-400' : 'bg-point text-white'}`}>{full ? '마감' : '모집중'}</span>
                {cat && <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-gray-500">{cat.name}</span>}
                <span className="text-[10px] text-gray-600 ml-auto">{g.date}</span>
              </div>
              <h3 className="text-[15px] font-semibold text-gray-100 mb-1">{g.title}</h3>
              {g.description && <p className="text-[12px] text-gray-400 leading-relaxed line-clamp-2 mb-3">{g.description}</p>}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>{g.time}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>주최: {g.host}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500 col-span-2">
                  <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>{g.location}
                </div>
              </div>
              {g.tags.length > 0 && (
                <div className="flex gap-1.5 mb-3 flex-wrap">{g.tags.map(t => <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-gray-500">#{t}</span>)}</div>
              )}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-white/[0.04] rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all ${full ? 'bg-gray-600' : 'bg-point/30'}`} style={{ width: `${pct}%` }} /></div>
                <span className="text-[11px] text-gray-500 shrink-0">{g.currentMembers}/{g.maxMembers}명</span>
              </div>
              {!full && !alreadyJoined && (
                <button onClick={() => joinGathering(g.id)} className="w-full mt-3 py-2.5 bg-point text-white text-[13px] font-medium rounded-xl active:opacity-80 transition-all">참여 신청하기</button>
              )}
              {alreadyJoined && (
                <div className="w-full mt-3 py-2.5 bg-white/[0.04] text-gray-400 text-[13px] font-medium rounded-xl text-center">참여 완료</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
