'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';

export default function SignupPage() {
  const { signup, user } = useAuth();
  const router = useRouter();
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { if (user) router.replace('/'); }, [user, router]);
  if (user) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!nickname.trim()) { setError('닉네임을 입력해주세요.'); return; }
    if (password !== confirm) { setError('비밀번호가 일치하지 않습니다.'); return; }
    const err = signup(nickname.trim(), email, password);
    if (err) { setError(err); return; }
    router.push('/');
  };

  const inp = "w-full bg-bg-card border border-white/[0.06] rounded-xl px-4 py-3 text-[14px] text-gray-100 placeholder-gray-600 focus:outline-none focus:border-point/30 transition-colors";

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold gradient-text font-serif">HONGSUL</h1>
        <p className="text-[13px] text-gray-500 mt-2">회원가입하고 주류 커뮤니티에 참여하세요</p>
      </div>
      <form onSubmit={submit} className="space-y-4">
        {error && <p className="text-[12px] text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">{error}</p>}
        <div><label className="block text-[12px] text-gray-400 mb-1.5">닉네임</label><input type="text" value={nickname} onChange={e => setNickname(e.target.value)} placeholder="커뮤니티에서 사용할 이름" className={inp} required /></div>
        <div><label className="block text-[12px] text-gray-400 mb-1.5">이메일</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="이메일 주소" className={inp} required /></div>
        <div><label className="block text-[12px] text-gray-400 mb-1.5">비밀번호</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="4자 이상" className={inp} required /></div>
        <div><label className="block text-[12px] text-gray-400 mb-1.5">비밀번호 확인</label><input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="비밀번호 재입력" className={inp} required /></div>
        <div className="flex items-start gap-2 py-1">
          <input type="checkbox" id="age" required className="mt-1 accent-point" />
          <label htmlFor="age" className="text-[12px] text-gray-500">만 19세 이상이며, <span className="text-gray-400">이용약관</span> 및 <span className="text-gray-400">개인정보처리방침</span>에 동의합니다.</label>
        </div>
        <button type="submit" className="w-full py-3 bg-point text-white text-[14px] font-semibold rounded-xl active:opacity-80 transition-all">가입하기</button>
      </form>
      <p className="text-center text-[13px] text-gray-500 mt-6">이미 계정이 있나요? <Link href="/login" className="text-point font-medium">로그인</Link></p>
    </div>
  );
}
