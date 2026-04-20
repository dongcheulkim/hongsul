'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';

export default function LoginPage() {
  const { login, user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { if (user) router.replace('/'); }, [user, router]);
  if (user) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const err = login(email, password);
    if (err) { setError(err); return; }
    router.push('/');
  };

  const inp = "w-full bg-bg-card border border-white/[0.06] rounded-xl px-4 py-3 text-[14px] text-gray-100 placeholder-gray-600 focus:outline-none focus:border-point/30 transition-colors";

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold gradient-text font-serif">HONGSUL</h1>
        <p className="text-[13px] text-gray-500 mt-2">로그인하고 리뷰와 추천을 확인하세요</p>
      </div>
      <form onSubmit={submit} className="space-y-4">
        {error && <p className="text-[12px] text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">{error}</p>}
        <div><label className="block text-[12px] text-gray-400 mb-1.5">이메일</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="이메일 주소" className={inp} required /></div>
        <div><label className="block text-[12px] text-gray-400 mb-1.5">비밀번호</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="비밀번호" className={inp} required /></div>
        <button type="submit" className="w-full py-3 bg-point text-white text-[14px] font-semibold rounded-xl active:opacity-80 transition-all">로그인</button>
      </form>
      <p className="text-center text-[13px] text-gray-500 mt-6">아직 계정이 없나요? <Link href="/signup" className="text-point font-medium">회원가입</Link></p>
    </div>
  );
}
