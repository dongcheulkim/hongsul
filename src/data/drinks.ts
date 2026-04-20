import { Drink, Review, CategorySlug } from '@/lib/types';
import { reviews } from './mock';
import { drinkImages, categoryImages } from '@/lib/images';

interface DrinkMeta {
  id: string;
  name: string;
  alias?: string[];  // 한글/영어 별칭
  category: CategorySlug;
  tagline: string;
  abv?: string;
  origin?: string;
}

const drinkMeta: DrinkMeta[] = [
  // 소주
  { id: 'd-soju-1', name: '참이슬 후레쉬', category: 'soju', tagline: '국민 소주의 자존심', abv: '16.5%', origin: '한국' },
  { id: 'd-soju-2', name: '처음처럼', category: 'soju', tagline: '부드러운 목넘김의 대명사', abv: '16.5%', origin: '한국' },
  { id: 'd-soju-3', name: '새로', category: 'soju', tagline: '제로슈거 소주의 신세계', abv: '16%', origin: '한국' },
  { id: 'd-soju-4', name: '좋은데이', alias: ['좋은데이 블루베리'], category: 'soju', tagline: '달콤한 과일 소주의 원조', abv: '12.5%', origin: '한국' },
  { id: 'd-soju-5', name: '진로 이즈 백', category: 'soju', tagline: '레트로 감성 소주', abv: '16.5%', origin: '한국' },
  { id: 'd-soju-6', name: '안동소주', alias: ['안동소주 전통'], category: 'soju', tagline: '전통 증류식 소주의 깊이', abv: '45%', origin: '한국 안동' },
  { id: 'd-soju-7', name: '한라산 소주', category: 'soju', tagline: '제주도의 자존심', abv: '17.5%', origin: '한국 제주' },
  // 맥주
  { id: 'd-beer-1', name: 'Guinness Draught', alias: ['기네스', '기네스 드래프트'], category: 'beer', tagline: '흑맥주의 정석', abv: '4.2%', origin: '아일랜드' },
  { id: 'd-beer-2', name: 'Heineken', alias: ['하이네켄'], category: 'beer', tagline: '전 세계가 사랑하는 라거', abv: '5%', origin: '네덜란드' },
  { id: 'd-beer-3', name: 'Corona Extra', alias: ['코로나', '코로나 엑스트라'], category: 'beer', tagline: '라임 한 조각의 마법', abv: '4.5%', origin: '멕시코' },
  { id: 'd-beer-4', name: 'Hoegaarden', alias: ['호가든'], category: 'beer', tagline: '밀맥주의 클래식', abv: '4.9%', origin: '벨기에' },
  { id: 'd-beer-5', name: 'Asahi Super Dry', alias: ['아사히', '아사히 수퍼드라이'], category: 'beer', tagline: '일본 라거의 자존심', abv: '5%', origin: '일본' },
  { id: 'd-beer-6', name: 'Stella Artois', alias: ['스텔라 아르투아'], category: 'beer', tagline: '벨기에 필스너의 품격', abv: '5.2%', origin: '벨기에' },
  { id: 'd-beer-7', name: 'Erdinger Weissbier', alias: ['에르딩거', '에르딩거 바이스비어'], category: 'beer', tagline: '독일 밀맥주의 정수', abv: '5.3%', origin: '독일' },
  { id: 'd-beer-8', name: 'Sapporo Premium', alias: ['삿포로', '삿포로 프리미엄'], category: 'beer', tagline: '홋카이도의 맛', abv: '5%', origin: '일본' },
  { id: 'd-beer-9', name: 'Leffe Blonde', alias: ['레페', '레페 블론드'], category: 'beer', tagline: '수도원 맥주의 우아함', abv: '6.6%', origin: '벨기에' },
  { id: 'd-beer-10', name: 'Budweiser', alias: ['버드와이저'], category: 'beer', tagline: '미국 라거의 아이콘', abv: '5%', origin: '미국' },
  { id: 'd-beer-11', name: 'Tsingtao', alias: ['칭따오'], category: 'beer', tagline: '중국 맥주의 대표', abv: '4.7%', origin: '중국' },
  // 위스키
  { id: 'd-whiskey-1', name: 'The Macallan 12 Sherry Oak', alias: ['맥캘란', '맥캘란 12년', '맥캘란 12년 셰리 오크'], category: 'whiskey', tagline: '싱글몰트의 롤스로이스', abv: '40%', origin: '스코틀랜드' },
  { id: 'd-whiskey-2', name: 'The Balvenie 12 DoubleWood', alias: ['발베니', '발베니 12년', '발베니 12년 더블우드'], category: 'whiskey', tagline: '꿀처럼 부드러운 입문 몰트', abv: '40%', origin: '스코틀랜드' },
  { id: 'd-whiskey-3', name: 'Glenfiddich 12', alias: ['글렌피딕', '글렌피딕 12년'], category: 'whiskey', tagline: '싱글몰트의 개척자', abv: '40%', origin: '스코틀랜드' },
  { id: 'd-whiskey-4', name: 'Yamazaki 12', alias: ['야마자키', '야마자키 12년'], category: 'whiskey', tagline: '일본 위스키의 전설', abv: '43%', origin: '일본' },
  { id: 'd-whiskey-5', name: "Maker's Mark", alias: ['메이커스 마크'], category: 'whiskey', tagline: '버번의 정석', abv: '45%', origin: '미국' },
  { id: 'd-whiskey-6', name: "Jack Daniel's Old No.7", alias: ['잭 다니엘스', '잭다니엘스', '잭 다니엘'], category: 'whiskey', tagline: '테네시 위스키의 아이콘', abv: '40%', origin: '미국' },
  { id: 'd-whiskey-7', name: 'Johnnie Walker Black Label', alias: ['조니워커', '조니워커 블랙', '조니워커 블랙라벨'], category: 'whiskey', tagline: '블렌디드의 왕', abv: '40%', origin: '스코틀랜드' },
  { id: 'd-whiskey-8', name: 'Laphroaig 10', alias: ['라프로익', '라프로익 10년'], category: 'whiskey', tagline: '아일라의 야수', abv: '40%', origin: '스코틀랜드' },
  { id: 'd-whiskey-9', name: 'Hibiki Harmony', alias: ['히비키', '히비키 하모니'], category: 'whiskey', tagline: '일본 블렌디드의 예술', abv: '43%', origin: '일본' },
  { id: 'd-whiskey-10', name: 'Buffalo Trace', alias: ['버팔로 트레이스'], category: 'whiskey', tagline: '가성비 버번의 끝판왕', abv: '45%', origin: '미국' },
  { id: 'd-whiskey-11', name: 'Talisker 10', alias: ['탈리스커', '탈리스커 10년'], category: 'whiskey', tagline: '바다의 싱글몰트', abv: '45.8%', origin: '스코틀랜드' },
  // 와인
  { id: 'd-wine-1', name: 'Moët & Chandon Impérial', alias: ['모엣 샹동', '모엣샹동'], category: 'wine', tagline: '축하주의 정석', abv: '12%', origin: '프랑스' },
  { id: 'd-wine-2', name: 'Dom Pérignon 2015', alias: ['돔 페리뇽', '돔페리뇽'], category: 'wine', tagline: '샴페인의 제왕', abv: '12.5%', origin: '프랑스' },
  { id: 'd-wine-3', name: 'Opus One 2019', alias: ['오퍼스 원', '오퍼스원'], category: 'wine', tagline: '나파밸리의 걸작', abv: '14.5%', origin: '미국' },
  { id: 'd-wine-4', name: 'Château Margaux 2018', alias: ['샤토 마고', '샤토마고'], category: 'wine', tagline: '보르도 1등급의 우아함', abv: '13%', origin: '프랑스' },
  { id: 'd-wine-5', name: 'Penfolds Grange 2017', alias: ['펜폴즈 그랑쥬', '펜폴즈'], category: 'wine', tagline: '호주 와인의 자존심', abv: '14.5%', origin: '호주' },
  { id: 'd-wine-6', name: 'Cloudy Bay Sauvignon Blanc', alias: ['클라우디 베이'], category: 'wine', tagline: '뉴질랜드 화이트의 혁명', abv: '13.5%', origin: '뉴질랜드' },
  { id: 'd-wine-7', name: 'Barolo DOCG 2018', alias: ['바롤로', '바롤로 DOCG'], category: 'wine', tagline: '와인의 왕, 왕의 와인', abv: '14%', origin: '이탈리아' },
  { id: 'd-wine-8', name: 'Chablis Premier Cru', alias: ['샤블리'], category: 'wine', tagline: '미네랄의 결정체', abv: '13%', origin: '프랑스' },
  { id: 'd-wine-9', name: 'Vega Sicilia Único', alias: ['베가 시실리아'], category: 'wine', tagline: '스페인의 보물', abv: '14.5%', origin: '스페인' },
  { id: 'd-wine-10', name: 'Sancerre Rosé', alias: ['산세레 로제'], category: 'wine', tagline: '여름의 완벽한 파트너', abv: '13%', origin: '프랑스' },
  // 증류주
  { id: 'd-spirits-1', name: "Hendrick's Gin", alias: ['헨드릭스', '헨드릭스 진'], category: 'spirits', tagline: '오이와 장미의 향연', abv: '41.4%', origin: '스코틀랜드' },
  { id: 'd-spirits-2', name: 'Grey Goose', alias: ['그레이 구스'], category: 'spirits', tagline: '프리미엄 보드카의 정점', abv: '40%', origin: '프랑스' },
  { id: 'd-spirits-3', name: 'Absolut Vodka', alias: ['앱솔루트', '앱솔루트 보드카'], category: 'spirits', tagline: '보드카의 기준', abv: '40%', origin: '스웨덴' },
  { id: 'd-spirits-4', name: 'Bacardí Superior', alias: ['바카디', '바카디 수페리어'], category: 'spirits', tagline: '화이트 럼의 표준', abv: '40%', origin: '쿠바' },
  { id: 'd-spirits-5', name: 'Don Julio 1942', alias: ['돈 훌리오', '돈훌리오 1942'], category: 'spirits', tagline: '데킬라의 황제', abv: '38%', origin: '멕시코' },
  { id: 'd-spirits-6', name: 'Patrón Silver', alias: ['패트론', '패트론 실버'], category: 'spirits', tagline: '스무스한 블랑코 데킬라', abv: '40%', origin: '멕시코' },
  { id: 'd-spirits-7', name: 'Tanqueray No. Ten', alias: ['탱커레이', '탱커레이 넘버텐'], category: 'spirits', tagline: '진의 명품', abv: '47.3%', origin: '영국' },
  { id: 'd-spirits-8', name: 'Havana Club 7 Años', alias: ['하바나 클럽', '하바나클럽 7년'], category: 'spirits', tagline: '쿠바 럼의 진수', abv: '40%', origin: '쿠바' },
  { id: 'd-spirits-9', name: 'Jägermeister', alias: ['예거마이스터', '예거'], category: 'spirits', tagline: '허브 리큐르의 전설', abv: '35%', origin: '독일' },
  { id: 'd-spirits-10', name: 'Rémy Martin VSOP', alias: ['레미 마르탱', '레미마르탱'], category: 'spirits', tagline: '코냑의 정석', abv: '40%', origin: '프랑스' },
  { id: 'd-spirits-11', name: 'Campari', alias: ['캄파리'], category: 'spirits', tagline: '이탈리아 아페리티보의 상징', abv: '25%', origin: '이탈리아' },
  // 칵테일
  { id: 'd-cocktail-1', name: 'Old Fashioned', alias: ['올드 패션드', '올드패션드'], category: 'cocktail', tagline: '칵테일의 원조', origin: '미국' },
  { id: 'd-cocktail-2', name: 'Negroni', alias: ['네그로니'], category: 'cocktail', tagline: '이탈리아의 쓴 사랑', origin: '이탈리아' },
  { id: 'd-cocktail-3', name: 'Mojito', alias: ['모히또', '모히토'], category: 'cocktail', tagline: '쿠바에서 온 상쾌함', origin: '쿠바' },
  { id: 'd-cocktail-4', name: 'Margarita', alias: ['마르가리타'], category: 'cocktail', tagline: '멕시코의 국민 칵테일', origin: '멕시코' },
  { id: 'd-cocktail-5', name: 'Espresso Martini', alias: ['에스프레소 마티니'], category: 'cocktail', tagline: '커피와 칵테일의 만남', origin: '영국' },
  { id: 'd-cocktail-6', name: 'Gin & Tonic', alias: ['진 토닉', '진토닉'], category: 'cocktail', tagline: '영원한 클래식', origin: '영국' },
  { id: 'd-cocktail-7', name: 'Whiskey Sour', alias: ['위스키 사워'], category: 'cocktail', tagline: '상큼한 위스키의 변신', origin: '미국' },
  { id: 'd-cocktail-8', name: 'Aperol Spritz', alias: ['아페롤 스프리츠'], category: 'cocktail', tagline: '이탈리아 선셋', origin: '이탈리아' },
  { id: 'd-cocktail-9', name: 'Daiquiri', alias: ['다이키리'], category: 'cocktail', tagline: '헤밍웨이가 사랑한 칵테일', origin: '쿠바' },
  { id: 'd-cocktail-10', name: 'Manhattan', alias: ['맨해튼'], category: 'cocktail', tagline: '뉴욕의 밤', origin: '미국' },
];

// 리뷰를 drinkName + alias 기준으로 매칭
function matchReviews(meta: DrinkMeta): Review[] {
  const names = [meta.name, ...(meta.alias || [])];
  return reviews.filter(r =>
    names.some(n => r.drinkName === n || r.drinkName.includes(n) || n.includes(r.drinkName))
  );
}

// review id → image 매핑에서 첫번째 매칭 이미지 가져오기
function getDrinkImage(matched: Review[], category: CategorySlug): string {
  for (const r of matched) {
    if (drinkImages[r.id]) return drinkImages[r.id];
  }
  return categoryImages[category] || '';
}

export const drinks: Drink[] = drinkMeta.map(meta => {
  const matched = matchReviews(meta);
  const ratings = matched.map(r => r.rating);
  const avg = ratings.length > 0 ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10 : 0;
  const dist = [0, 0, 0, 0, 0];
  ratings.forEach(r => { if (r >= 1 && r <= 5) dist[r - 1]++; });

  return {
    id: meta.id,
    name: meta.name,
    category: meta.category,
    tagline: meta.tagline,
    image: getDrinkImage(matched, meta.category),
    abv: meta.abv,
    origin: meta.origin,
    reviews: matched,
    avgRating: avg,
    reviewCount: matched.length,
    ratingDist: dist,
  };
});

export function getDrinksByCategory(slug: CategorySlug): Drink[] {
  return drinks.filter(d => d.category === slug);
}

export function getDrinkById(id: string): Drink | undefined {
  return drinks.find(d => d.id === id);
}

// 이름(한글/영어)으로 술 찾기 — 추천 가이드 매칭용
export function findDrinkByName(name: string): Drink | undefined {
  // 정확한 이름 또는 alias 매칭
  const meta = drinkMeta.find(m => {
    const allNames = [m.name, ...(m.alias || [])];
    return allNames.some(n => n === name || n.includes(name) || name.includes(n));
  });
  if (!meta) return undefined;
  return drinks.find(d => d.id === meta.id);
}
