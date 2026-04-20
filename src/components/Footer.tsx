import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="hidden lg:block border-t border-white/[0.06] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-4 gap-8">
          <div>
            <span className="text-lg font-bold gradient-text">HONGSUL</span>
            <p className="text-xs text-point-faint mt-3 leading-relaxed">전세계 주류 리뷰와 커뮤니티.<br/>주인장 홍술의 전문 피드백과 함께.</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-point tracking-wider uppercase mb-3">카테고리</h3>
            <div className="space-y-1.5">
              {['소주','맥주','증류주','와인','위스키','칵테일'].map((n,i) => (
                <Link key={n} href={`/category/${['soju','beer','spirits','wine','whiskey','cocktail'][i]}`} className="block text-xs text-point-faint hover:text-point transition-colors">{n}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-point tracking-wider uppercase mb-3">서비스</h3>
            <div className="space-y-1.5">
              <Link href="/hongpick" className="block text-xs text-point-faint hover:text-point transition-colors">홍술's Pick</Link>
              <Link href="/recommend" className="block text-xs text-point-faint hover:text-point transition-colors">추천 가이드</Link>
              <Link href="/gathering" className="block text-xs text-point-faint hover:text-point transition-colors">모임</Link>
              <Link href="/stores" className="block text-xs text-point-faint hover:text-point transition-colors">매장 찾기</Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-point tracking-wider uppercase mb-3">광고/제휴</h3>
            <p className="text-xs text-point-faint leading-relaxed mb-3">배너, 스폰서, 브랜드 협업 문의</p>
            <a href="mailto:ad@hongsul.com" className="inline-block text-xs px-4 py-2 border border-point/20 text-point rounded-full hover:bg-point hover:text-white transition-all">문의하기</a>
          </div>
        </div>
        <div className="divider-pink mt-8 mb-6" />
        <div className="flex justify-between items-center">
          <p className="text-[10px] text-point-faint">&copy; 2026 HONGSUL. All rights reserved.</p>
          <p className="text-[10px] text-point-faint/60">음주는 건강에 해롭습니다. 19세 미만 판매 금지.</p>
        </div>
      </div>
    </footer>
  );
}
