import { Review, Store, BannerAd, Category } from '@/lib/types';

export const categories: Category[] = [
  { slug: 'soju', name: '소주', icon: '🍶', description: '한국의 대표 증류주', color: 'from-emerald-500 to-emerald-800' },
  { slug: 'beer', name: '맥주', icon: '🍺', description: '세계 각국의 맥주', color: 'from-amber-500 to-amber-800' },
  { slug: 'spirits', name: '증류주', icon: '🥃', description: '진, 럼, 보드카, 데킬라', color: 'from-orange-500 to-orange-800' },
  { slug: 'wine', name: '와인', icon: '🍷', description: '레드, 화이트, 스파클링', color: 'from-rose-500 to-rose-900' },
  { slug: 'whiskey', name: '위스키', icon: '🥂', description: '싱글몰트, 버번, 블렌디드', color: 'from-yellow-600 to-yellow-900' },
  { slug: 'cocktail', name: '칵테일', icon: '🍸', description: '클래식 & 시그니처', color: 'from-fuchsia-500 to-fuchsia-900' },
];

// 사용자가 직접 작성하는 리뷰 (빈 상태로 시작)
export const reviews: Review[] = [];

export const stores: Store[] = [
  { id: 's1', name: '보틀벙커 성수', address: '서울 성동구 성수이로 88', phone: '02-1234-5678', categories: ['whiskey', 'wine', 'spirits'], description: '프리미엄 위스키와 와인 전문 보틀샵. 시음 이벤트 수시 개최.', rating: 5 },
  { id: 's2', name: '데일리샷 합정점', address: '서울 마포구 양화로 45', phone: '02-2345-6789', categories: ['whiskey', 'spirits', 'cocktail'], description: '다양한 위스키와 증류주를 합리적인 가격에. 당일 배송 가능.', rating: 4 },
  { id: 's3', name: '와인타임 강남', address: '서울 강남구 테헤란로 112', phone: '02-3456-7890', categories: ['wine'], description: '프랑스, 이탈리아 직수입 와인 전문점. 소믈리에 추천 서비스.', rating: 5 },
  { id: 's4', name: '주류백화점 용산', address: '서울 용산구 한강대로 100', phone: '02-6789-0123', categories: ['soju', 'beer', 'spirits', 'wine', 'whiskey', 'cocktail'], description: '국내 최대 규모의 주류 전문 매장. 없는 술이 없습니다.', rating: 4 },
  { id: 's5', name: '바텐더스 라운지 이태원', address: '서울 용산구 이태원로 200', phone: '02-5678-9012', categories: ['cocktail', 'spirits'], description: '전문 바텐더의 시그니처 칵테일. 라이브 재즈와 함께.', rating: 5 },
  { id: 's6', name: '더 캐스크 한남', address: '서울 용산구 한남대로 150', phone: '02-7890-1234', categories: ['whiskey', 'spirits'], description: '독립 보틀링 위스키 전문. 희귀 빈티지 다수 보유.', rating: 5 },
  { id: 's7', name: '비어바나 성수', address: '서울 성동구 서울숲길 30', phone: '02-8901-2345', categories: ['beer'], description: '세계 30개국 크래프트 맥주 500종 이상. 탭 30개 운영.', rating: 5 },
  { id: 's8', name: '전통주 갤러리', address: '서울 종로구 북촌로 52', phone: '02-9012-3456', categories: ['soju'], description: '안동소주, 문배주 등 전통 증류주와 막걸리 전문.', rating: 4 },
];

// 실제 광고주가 들어오면 여기에 추가
export const bannerAds: BannerAd[] = [];
