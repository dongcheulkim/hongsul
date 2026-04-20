import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';
import PageTransition from '@/components/PageTransition';
import { AuthProvider } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'HONGSUL — 홍술 주류 커뮤니티',
  description: '전세계 주류 리뷰, 추천, 모임을 공유하는 프리미엄 주류 커뮤니티',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Header />
          <main className="flex-1 pb-bottom-nav lg:pb-0">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <BottomNav />
        </AuthProvider>
      </body>
    </html>
  );
}
