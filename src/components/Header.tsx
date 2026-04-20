'use client';

import Link from 'next/link';
import { useState } from 'react';
import { categories } from '@/data/mock';
import { useAuth } from '@/lib/auth';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-xl font-bold gradient-text tracking-tight font-serif">HONGSUL</Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {categories.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`} className="px-3 py-1.5 text-[13px] text-gray-400 hover:text-point transition-colors">{c.name}</Link>
            ))}
            <div className="w-px h-4 bg-white/10 mx-2" />
            <Link href="/recommend" className="px-3 py-1.5 text-[13px] text-gray-400 hover:text-point transition-colors">추천</Link>
            <Link href="/gathering" className="px-3 py-1.5 text-[13px] text-gray-400 hover:text-point transition-colors">모임</Link>
            <Link href="/hongpick" className="px-3 py-1.5 text-[13px] text-point font-semibold hover:opacity-70 transition-colors">PICK</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            {user ? (
              <>
                <Link href="/mypage" className="text-[12px] text-gray-400 hover:text-point transition-colors">{user.nickname}님</Link>
                <Link href="/write" className="px-4 py-1.5 bg-point text-white text-[13px] rounded-full hover:opacity-90 transition-all">리뷰 쓰기</Link>
              </>
            ) : (
              <>
                <Link href="/login" className="px-3 py-1.5 text-[13px] text-gray-400 hover:text-white transition-colors">로그인</Link>
                <Link href="/signup" className="px-4 py-1.5 bg-point text-white text-[13px] rounded-full hover:opacity-90 transition-all">회원가입</Link>
              </>
            )}
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 -mr-2 text-gray-400">
            {open ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/[0.06] bg-[#0a0a0a]/95 backdrop-blur-xl">
          {/* 유저 정보 */}
          <div className="px-4 pt-4 pb-2">
            {user ? (
              <Link href="/mypage" onClick={() => setOpen(false)} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-point/20 flex items-center justify-center text-[12px] font-bold text-point">{user.nickname[0]}</div>
                  <div>
                    <span className="text-[13px] text-gray-200 block">{user.nickname}</span>
                    <span className="text-[10px] text-gray-500">내 정보 보기</span>
                  </div>
                </div>
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </Link>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" onClick={() => setOpen(false)} className="flex-1 py-2.5 text-center text-[13px] text-gray-300 border border-white/[0.06] rounded-xl">로그인</Link>
                <Link href="/signup" onClick={() => setOpen(false)} className="flex-1 py-2.5 text-center text-[13px] text-white bg-point rounded-xl">회원가입</Link>
              </div>
            )}
          </div>

          <div className="px-4 py-3 grid grid-cols-3 gap-2">
            {categories.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`} onClick={() => setOpen(false)}
                className="flex flex-col items-center gap-1.5 py-3 rounded-xl bg-white/[0.03] active:bg-white/[0.06] transition-colors">
                <span className="text-[12px] text-point font-medium">{c.name}</span>
              </Link>
            ))}
          </div>
          <div className="px-4 pb-4 space-y-1">
            <Link href="/recommend" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-sm text-gray-300 rounded-lg">추천 가이드</Link>
            <Link href="/gathering" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-sm text-gray-300 rounded-lg">모임</Link>
            <Link href="/hongpick" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-sm text-point font-semibold rounded-lg">홍술's Pick</Link>
            <Link href="/stores" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-sm text-gray-300 rounded-lg">매장 찾기</Link>
          </div>
        </div>
      )}
    </header>
  );
}
