import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { pickCollections } from '@/data/picks';
import PickReviewForm from '@/components/PickReviewForm';

export function generateStaticParams() {
  return pickCollections.map(c => ({ id: c.id }));
}

export default function PickCollectionPage({ params }: { params: { id: string } }) {
  const col = pickCollections.find(c => c.id === params.id);
  if (!col) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-6">
        <Image src={col.image} alt={col.title} fill className="object-cover" sizes="800px" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="text-[9px] px-2 py-1 rounded-full bg-point text-white font-bold">PICK</span>
          <h1 className="text-xl md:text-2xl font-bold text-white font-serif mt-2">{col.title}</h1>
          <p className="text-[13px] text-white/60 mt-1">{col.subtitle}</p>
        </div>
      </div>

      <nav className="flex items-center gap-1.5 text-[11px] text-gray-600 mb-6">
        <Link href="/" className="hover:text-point transition-colors">홈</Link><span>/</span>
        <Link href="/hongpick" className="hover:text-point transition-colors">홍술's Pick</Link><span>/</span>
        <span className="text-gray-400">{col.title}</span>
      </nav>

      <PickReviewForm collectionId={col.id} collectionTitle={col.title} />

      <div className="space-y-3">
        {col.items.map((item, i) => (
          <div key={i} className="card-luxury p-5">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-point/10 border border-point/20 flex items-center justify-center shrink-0">
                <span className="text-[13px] font-bold text-point">{i + 1}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] font-bold text-gray-100">{item.name}</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed mb-3">{item.desc}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-[12px] font-bold text-point">{item.price}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/[0.06] text-gray-500">{item.where}</span>
                  <div className="flex gap-0.5 ml-auto">{[1,2,3,4,5].map(s => <span key={s} className={`text-[11px] ${s <= item.rating ? 'text-point' : 'text-gray-700'}`}>★</span>)}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        <div className="bg-gradient-to-r from-point/15 via-point/8 to-transparent border border-point/20 rounded-2xl p-5">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-full bg-point flex items-center justify-center text-[11px] text-white font-bold">홍</div>
            <span className="text-[13px] font-bold text-point">홍술</span>
          </div>
          {col.id === 'emart-wine' && <p className="text-[13px] text-gray-300 leading-[1.8]">이마트는 와인 가성비의 천국입니다. 2만원 이하에서도 충분히 좋은 와인 가능. 세일 기간을 노리세요!</p>}
          {col.id === 'costco-wine' && <p className="text-[13px] text-gray-300 leading-[1.8]">코스트코는 커클랜드 PB가 핵심입니다. 품질 대비 가격이 미쳤어요.</p>}
          {col.id === 'convenience-beer' && <p className="text-[13px] text-gray-300 leading-[1.8]">편의점 맥주는 4캔 만원 행사가 핵심. 구스아일랜드 IPA가 행사에 걸리면 사재기!</p>}
          {col.id === 'highball-set' && <p className="text-[13px] text-gray-300 leading-[1.8]">하이볼의 핵심은 위스키보다 탄산수입니다. 1:3~4 비율이 황금비율.</p>}
          {col.id === 'gift-whiskey' && <p className="text-[13px] text-gray-300 leading-[1.8]">취향 모를 때는 맥캘란이나 발베니가 가장 안전합니다.</p>}
        </div>
        <div className="bg-gradient-to-r from-purple-500/15 via-purple-500/8 to-transparent border border-purple-500/20 rounded-2xl p-5">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-[11px] text-white font-bold">메</div>
            <span className="text-[13px] font-bold text-purple-400">메빈</span>
          </div>
          {col.id === 'emart-wine' && <p className="text-[13px] text-gray-300 leading-[1.8]">디아블로는 진짜 가성비 미쳤어요. 옐로우테일은 와인 처음인 친구한테 추천.</p>}
          {col.id === 'costco-wine' && <p className="text-[13px] text-gray-300 leading-[1.8]">커클랜드 보르도 사기급. 뵈브 클리코도 백화점보다 3만원 쌉니다.</p>}
          {col.id === 'convenience-beer' && <p className="text-[13px] text-gray-300 leading-[1.8]">에델바이스 진짜 맛있어요 근데 아무도 안 마심 ㅋㅋ 저만의 비밀 맥주.</p>}
          {col.id === 'highball-set' && <p className="text-[13px] text-gray-300 leading-[1.8]">가쿠빈 하이볼이 제일 무난. 잭다니엘스 하이볼은 레몬 넣으면 진짜 맛있어요.</p>}
          {col.id === 'gift-whiskey' && <p className="text-[13px] text-gray-300 leading-[1.8]">히비키 하모니 선물하면 받는 사람이 감동합니다. 병이 너무 예뻐요.</p>}
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-[15px] font-bold text-gray-100 mb-4">다른 추천 보기</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {pickCollections.filter(c => c.id !== col.id).map(c => (
            <Link key={c.id} href={`/hongpick/${c.id}`} className="shrink-0 w-[200px] card-luxury overflow-hidden group">
              <div className="relative h-24">
                <Image src={c.image} alt={c.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="200px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
              <div className="p-3">
                <h3 className="text-[11px] font-bold text-gray-200 line-clamp-1">{c.title}</h3>
                <span className="text-[10px] text-gray-500">{c.items.length}개 추천</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
