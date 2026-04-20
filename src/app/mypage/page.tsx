'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { getReviewsByAuthor, getCommentCountByAuthor } from '@/lib/reviewStore';

// 닉네임 변경 UI는 마이페이지에서 처리

export default function MyPage() {
  const { user, logout, isAdmin, changeNickname } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<'info' | 'noti'>('info');
  const [editNick, setEditNick] = useState(false);
  const [newNick, setNewNick] = useState('');
  const [nickError, setNickError] = useState('');
  const [nickSuccess, setNickSuccess] = useState(false);
  const [reviewCount, setReviewCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [gatheringCount, setGatheringCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    setReviewCount(getReviewsByAuthor(user.nickname).length);
    setCommentCount(getCommentCountByAuthor(user.nickname));
    const joined = JSON.parse(localStorage.getItem('hongsul_joined') || '[]');
    setGatheringCount(joined.length);
  }, [user]);

  if (!user) return null;

  const notifications = [
    // 나중에 DB 연동 시 실제 알림으로 교체
  ] as { id: string; type: string; message: string; date: string; read: boolean }[];

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      {/* 프로필 */}
      <div className="card-luxury p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-point/20 flex items-center justify-center text-2xl font-bold text-point">
            {user.nickname[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-gray-100">{user.nickname}</h1>
              {isAdmin && <span className="text-[9px] px-2 py-0.5 rounded bg-point text-white font-bold">관리자</span>}
            </div>
            <p className="text-[12px] text-gray-500 mt-0.5">{user.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-[11px] text-gray-600">가입일 {user.createdAt}</p>
              <button onClick={() => { setEditNick(!editNick); setNewNick(''); setNickError(''); }} className="text-[10px] text-point">닉네임 변경</button>
            </div>
          </div>
        </div>
      </div>

      {/* 닉네임 변경 */}
      {editNick && (
        <div className="card-luxury p-5 mb-4 animate-fade-up">
          <h3 className="text-[13px] font-bold text-gray-200 mb-3">닉네임 변경</h3>
          <p className="text-[11px] text-gray-500 mb-3">한 달에 1회만 변경 가능합니다.</p>
          {nickError && <p className="text-[11px] text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2 mb-2">{nickError}</p>}
          {nickSuccess && <p className="text-[11px] text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg px-3 py-2 mb-2">닉네임이 변경되었습니다!</p>}
          <div className="flex gap-2">
            <input type="text" value={newNick} onChange={e => setNewNick(e.target.value)} placeholder="새 닉네임 (2자 이상)"
              className="flex-1 bg-bg-muted/50 border border-white/[0.06] rounded-xl px-3.5 py-2.5 text-[13px] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-point/30 transition-colors" />
            <button onClick={() => {
              setNickError(''); setNickSuccess(false);
              const err = changeNickname(newNick.trim());
              if (err) { setNickError(err); } else { setNickSuccess(true); setNewNick(''); setTimeout(() => { setEditNick(false); setNickSuccess(false); }, 1500); }
            }} className="px-4 py-2.5 bg-point text-white text-[12px] font-semibold rounded-xl active:opacity-80">변경</button>
          </div>
          <button onClick={() => { setEditNick(false); setNickError(''); }} className="text-[11px] text-gray-500 mt-2">취소</button>
        </div>
      )}

      {/* 탭 */}
      <div className="flex gap-2 mb-5">
        <button onClick={() => setTab('info')}
          className={`flex-1 py-2.5 rounded-xl text-[13px] font-medium transition-all ${tab === 'info' ? 'bg-point text-white' : 'bg-bg-card border border-white/[0.06] text-gray-400'}`}>
          내 정보
        </button>
        <button onClick={() => setTab('noti')}
          className={`flex-1 py-2.5 rounded-xl text-[13px] font-medium transition-all relative ${tab === 'noti' ? 'bg-point text-white' : 'bg-bg-card border border-white/[0.06] text-gray-400'}`}>
          알림
          {notifications.filter(n => !n.read).length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center">
              {notifications.filter(n => !n.read).length}
            </span>
          )}
        </button>
      </div>

      {/* 내 정보 탭 */}
      {tab === 'info' && (
        <div className="space-y-4">
          {/* 내 활동 */}
          <div className="card-luxury p-5">
            <h3 className="text-[13px] font-bold text-gray-200 mb-4">내 활동</h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="py-3 rounded-xl bg-white/[0.03]">
                <p className="text-xl font-bold text-point">{reviewCount}</p>
                <p className="text-[10px] text-gray-500 mt-1">작성 리뷰</p>
              </div>
              <div className="py-3 rounded-xl bg-white/[0.03]">
                <p className="text-xl font-bold text-point">{commentCount}</p>
                <p className="text-[10px] text-gray-500 mt-1">작성 댓글</p>
              </div>
              <div className="py-3 rounded-xl bg-white/[0.03]">
                <p className="text-xl font-bold text-point">{gatheringCount}</p>
                <p className="text-[10px] text-gray-500 mt-1">참여 모임</p>
              </div>
            </div>
          </div>

          {/* 메뉴 */}
          <div className="card-luxury overflow-hidden">
            <Link href="/write" className="flex items-center justify-between px-5 py-4 border-b border-white/[0.04] active:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                <span className="text-[13px] text-gray-300">리뷰 작성하기</span>
              </div>
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/hongpick" className="flex items-center justify-between px-5 py-4 border-b border-white/[0.04] active:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
                <span className="text-[13px] text-gray-300">홍술's Pick</span>
              </div>
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/gathering" className="flex items-center justify-between px-5 py-4 border-b border-white/[0.04] active:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span className="text-[13px] text-gray-300">내 모임</span>
              </div>
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/stores" className="flex items-center justify-between px-5 py-4 active:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span className="text-[13px] text-gray-300">매장 찾기</span>
              </div>
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>

          {/* 설정 */}
          <div className="card-luxury overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.04]">
              <span className="text-[13px] text-gray-300">알림 설정</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-point" />
              </label>
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-[13px] text-gray-300">다크모드</span>
              <span className="text-[11px] text-gray-600">항상 켜짐</span>
            </div>
          </div>

          {/* 로그아웃 */}
          <button onClick={() => { logout(); router.push('/'); }}
            className="w-full py-3 bg-white/[0.03] border border-white/[0.06] text-gray-400 text-[13px] rounded-xl active:bg-white/[0.06] transition-all">
            로그아웃
          </button>

          <p className="text-center text-[10px] text-gray-700 mt-2">HONGSUL v1.0 · 홍술 주류 커뮤니티</p>
        </div>
      )}

      {/* 알림 탭 */}
      {tab === 'noti' && (
        <div>
          {notifications.length === 0 ? (
            <div className="card-luxury p-10 text-center">
              <svg className="w-10 h-10 text-gray-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              <p className="text-[14px] text-gray-500 mb-1">알림이 없어요</p>
              <p className="text-[12px] text-gray-600">리뷰에 댓글이 달리거나,<br/>홍술 PICK에 선정되면 알려드릴게요!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {notifications.map(n => (
                <div key={n.id} className={`card-luxury p-4 flex items-start gap-3 ${!n.read ? 'border-point/20' : ''}`}>
                  <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-sm ${
                    n.type === 'pick' ? 'bg-point/20 text-point' :
                    n.type === 'comment' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-gray-700 text-gray-400'
                  }`}>
                    {n.type === 'pick' ? '🍶' : n.type === 'comment' ? '💬' : '🔔'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-gray-200">{n.message}</p>
                    <p className="text-[10px] text-gray-600 mt-1">{n.date}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-point shrink-0 mt-1.5" />}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
