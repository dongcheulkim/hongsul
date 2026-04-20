'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  nickname: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
  nicknameChangedAt?: string;
}

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => string | null;
  signup: (nickname: string, email: string, password: string) => string | null;
  changeNickname: (newNickname: string) => string | null;
  logout: () => void;
  isReady: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthCtx>({
  user: null, login: () => null, signup: () => null, changeNickname: () => null, logout: () => {}, isReady: false, isAdmin: false,
});

const defaultUsers = [
  { id: 'u-admin', nickname: '홍술', email: 'admin@hongsul.com', password: 'hongsul1234', role: 'admin' as const, createdAt: '2026-01-01' },
  { id: 'u-user-1', nickname: '소주러버', email: 'user1@hongsul.com', password: '1234', role: 'user' as const, createdAt: '2026-03-10' },
  { id: 'u-user-2', nickname: '위스키노트', email: 'user2@hongsul.com', password: '1234', role: 'user' as const, createdAt: '2026-03-15' },
  { id: 'u-user-3', nickname: '비어헌터', email: 'user3@hongsul.com', password: '1234', role: 'user' as const, createdAt: '2026-04-01' },
  { id: 'u-mebin', nickname: '메빈', email: 'mebin@hongsul.com', password: 'mebin1234', role: 'admin' as const, createdAt: '2026-01-01' },
];

function initDefaultUsers() {
  const existing = JSON.parse(localStorage.getItem('hongsul_users') || '[]');
  let updated = false;
  for (const du of defaultUsers) {
    if (!existing.find((u: any) => u.email === du.email)) {
      existing.push(du);
      updated = true;
    }
  }
  if (updated) localStorage.setItem('hongsul_users', JSON.stringify(existing));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    initDefaultUsers();
    const saved = localStorage.getItem('hongsul_user');
    if (saved) setUser(JSON.parse(saved));
    setIsReady(true);
  }, []);

  const signup = (nickname: string, email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem('hongsul_users') || '[]');
    if (users.find((u: any) => u.email === email)) return '이미 가입된 이메일입니다.';
    if (users.find((u: any) => u.nickname === nickname)) return '이미 사용 중인 닉네임입니다.';
    if (nickname.length < 2) return '닉네임은 2자 이상이어야 합니다.';
    if (password.length < 4) return '비밀번호는 4자 이상이어야 합니다.';
    const newUser: User = { id: `u-${Date.now()}`, nickname, email, role: 'user', createdAt: new Date().toISOString().split('T')[0] };
    users.push({ ...newUser, password });
    localStorage.setItem('hongsul_users', JSON.stringify(users));
    localStorage.setItem('hongsul_user', JSON.stringify(newUser));
    setUser(newUser);
    return null;
  };

  const login = (email: string, password: string): string | null => {
    const users = JSON.parse(localStorage.getItem('hongsul_users') || '[]');
    const found = users.find((u: any) => u.email === email && u.password === password);
    if (!found) return '이메일 또는 비밀번호가 올바르지 않습니다.';
    const { password: _, ...userData } = found;
    localStorage.setItem('hongsul_user', JSON.stringify(userData));
    setUser(userData);
    return null;
  };

  const changeNickname = (newNickname: string): string | null => {
    if (!user) return '로그인이 필요합니다.';
    if (newNickname.length < 2) return '닉네임은 2자 이상이어야 합니다.';
    if (newNickname === user.nickname) return '현재 닉네임과 동일합니다.';

    const users = JSON.parse(localStorage.getItem('hongsul_users') || '[]');
    if (users.find((u: any) => u.nickname === newNickname && u.id !== user.id)) return '이미 사용 중인 닉네임입니다.';

    // 한 달(30일) 제한 체크
    if (user.nicknameChangedAt) {
      const lastChanged = new Date(user.nicknameChangedAt).getTime();
      const now = Date.now();
      const daysDiff = (now - lastChanged) / (1000 * 60 * 60 * 24);
      if (daysDiff < 30) {
        const remaining = Math.ceil(30 - daysDiff);
        return `닉네임 변경은 한 달에 1회만 가능합니다. (${remaining}일 후 변경 가능)`;
      }
    }

    const updatedUser: User = { ...user, nickname: newNickname, nicknameChangedAt: new Date().toISOString().split('T')[0] };

    // users 배열 업데이트
    const idx = users.findIndex((u: any) => u.id === user.id);
    if (idx >= 0) { users[idx] = { ...users[idx], nickname: newNickname, nicknameChangedAt: updatedUser.nicknameChangedAt }; }
    localStorage.setItem('hongsul_users', JSON.stringify(users));
    localStorage.setItem('hongsul_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    return null;
  };

  const logout = () => {
    localStorage.removeItem('hongsul_user');
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';

  return <AuthContext.Provider value={{ user, login, signup, changeNickname, logout, isReady, isAdmin }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
