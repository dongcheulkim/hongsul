import { Recommendation, Gathering } from '@/lib/types';

export const recommendations: Recommendation[] = [
  // ── 술찌 추천 ──
  {
    id: 'beginner-1', type: 'beginner',
    title: '처음 술을 접하는 당신에게',
    description: '도수 낮고 달콤한 술부터 시작해보세요',
    items: [
      { name: '호가든', description: '부드러운 밀맥주, 오렌지향이 달콤 (4.9%)', icon: '🍺', category: 'beer' },
      { name: '좋은데이 블루베리', description: '달콤한 과일소주, 부담 없는 도수 (12.5%)', icon: '🍶', category: 'soju' },
      { name: '모스카토 다스티', description: '달달한 스파클링 와인, 포도주스 같은 맛 (5.5%)', icon: '🍷', category: 'wine' },
      { name: '아페롤 스프리츠', description: '오렌지빛 칵테일, 낮은 도수 (11%)', icon: '🍸', category: 'cocktail' },
      { name: '카스 라이트', description: '가벼운 라거, 쓴맛이 적음 (4%)', icon: '🍺', category: 'beer' },
      { name: '피치 벨리니', description: '복숭아 퓨레 + 스파클링, 디저트 같은 칵테일', icon: '🍑', category: 'cocktail' },
    ],
  },
  {
    id: 'beginner-2', type: 'beginner',
    title: '달달한 게 좋다면',
    description: '와인, 리큐르, 사워 계열 추천',
    items: [
      { name: '베일리스', description: '아이리시 크림 리큐르, 초콜릿 우유 느낌', icon: '🥛', category: 'spirits' },
      { name: '까르띠에 로제', description: '프랑스 로제 와인, 딸기향이 풍부', icon: '🌹', category: 'wine' },
      { name: '말리부 코코넛 럼', description: '코코넛향 달콤한 럼, 파인애플주스와 믹스', icon: '🥥', category: 'spirits' },
      { name: '깔루아', description: '커피 리큐르, 우유에 타면 칵테일 완성', icon: '☕', category: 'spirits' },
      { name: '미도리 사워', description: '메론 리큐르 + 레몬, 초록색이 예쁜 칵테일', icon: '🍈', category: 'cocktail' },
      { name: '람브루스코', description: '이탈리아 레드 스파클링, 살짝 달콤', icon: '🍇', category: 'wine' },
    ],
  },
  // ── 주당 추천 ──
  {
    id: 'heavy-1', type: 'heavy',
    title: '진짜 술을 즐기는 당신에게',
    description: '풍미와 개성이 강한 술 추천',
    items: [
      { name: '라프로익 10년', description: '아일라 피트 위스키의 끝판왕 (40%)', icon: '🥃', category: 'whiskey' },
      { name: '안동소주 전통', description: '전통 증류식 소주의 깊이 (45%)', icon: '🍶', category: 'soju' },
      { name: '네그로니', description: '진+캄파리+베르무스, 쌉쌀한 중독', icon: '🍸', category: 'cocktail' },
      { name: '바롤로 DOCG', description: '이탈리아 와인의 왕, 탄닌 폭탄', icon: '🍷', category: 'wine' },
      { name: '돈 훌리오 1942', description: '아녜호 데킬라의 황제 (38%)', icon: '🇲🇽', category: 'spirits' },
      { name: '압생트', description: '초록 요정, 허브의 향연 (68%)', icon: '🧚', category: 'spirits' },
    ],
  },
  {
    id: 'heavy-2', type: 'heavy',
    title: '하이볼 마스터가 되고 싶다면',
    description: '소다수와 함께 즐기는 위스키 조합',
    items: [
      { name: '산토리 가쿠빈', description: '일본 하이볼의 정석, 상쾌한 감귤향', icon: '🍋', category: 'whiskey' },
      { name: '짐빔 화이트', description: '버번 하이볼, 달콤한 바닐라향', icon: '🥃', category: 'whiskey' },
      { name: '조니워커 블랙', description: '스모키 하이볼, 깊이 있는 맛', icon: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', category: 'whiskey' },
      { name: '탈리스커 10년', description: '바다향 하이볼, 레몬 필 필수', icon: '🌊', category: 'whiskey' },
      { name: '잭 다니엘스', description: '잭콕의 변형, 소다로 청량하게', icon: '🎸', category: 'whiskey' },
      { name: '니카 프롬 더 배럴', description: '도수 높은 일본 위스키, 진한 하이볼', icon: '🇯🇵', category: 'whiskey' },
    ],
  },
  // ── 숙취 보조 ──
  {
    id: 'hangover-1', type: 'hangover',
    title: '음주 전 — 미리 준비하세요',
    description: '마시기 전에 챙기면 다음날이 다릅니다',
    items: [
      { name: '컨디션', description: '음주 30분 전 복용. 헛개나무 추출물 기반', icon: '💊' },
      { name: '여명808', description: '한방 원료 기반 숙취해소제. 음주 전후 모두 가능', icon: '🌿' },
      { name: '상쾌환', description: '환 형태라 먹기 편함. 주머니에 항상 하나씩', icon: '💚' },
      { name: '비타민B 컴플렉스', description: '알코올이 소모하는 비타민B를 미리 보충', icon: '💛' },
      { name: '밀크씨슬', description: '간 보호 영양제. 평소에 꾸준히 복용 추천', icon: '🌱' },
      { name: '물 많이 마시기', description: '가장 기본이면서 가장 효과적. 술 1잔당 물 1잔', icon: '💧' },
    ],
  },
  {
    id: 'hangover-2', type: 'hangover',
    title: '음주 후 — 이미 늦었지만 도움이 됩니다',
    description: '다음날 해장과 회복을 위한 추천',
    items: [
      { name: '모닝케어', description: '음주 후 숙취해소. 자기 전에 한 병', icon: '🌅' },
      { name: '레디큐', description: '음주 후 30분 내 복용. 큐브 형태로 간편', icon: '🟩' },
      { name: '해장국/콩나물국', description: '한국의 전통 해장법. 뜨끈한 국물이 최고', icon: '🍲' },
      { name: '이온음료(포카리)', description: '탈수 해소와 전해질 보충에 효과적', icon: '🥤' },
      { name: '바나나', description: '칼륨 보충 + 위장 보호. 간편하게 먹기 좋음', icon: '🍌' },
      { name: 'NAC (N-아세틸시스테인)', description: '글루타치온 전구체, 간 해독 보조', icon: '💊' },
    ],
  },
];

// 사용자가 직접 만드는 모임 (빈 상태로 시작)
export const gatherings: Gathering[] = [];
