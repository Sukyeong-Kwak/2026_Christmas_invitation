// 포도나무교회 성탄 축제 · Vine Christmas Festival 초대장
// 행사 정보는 이 파일만 수정하면 전체 페이지에 반영됩니다.

// 당일 순서 — 포스터처럼 큰 블록(야외축제 / 실내공연) 단위로 묶습니다.
export interface ScheduleStep {
  // 시각 (또는 '식사 후' 같은 짧은 표현)
  time: string
  title: string
  place: string
}

export interface ScheduleBlock {
  id: string
  // 시작 시각 — 타임라인 왼쪽에 가장 크게 표시
  start: string
  // 끝나는 시각 — 시작 시각 아래 작게 표시
  end?: string
  title: string
  // 블록 전체가 한 장소일 때
  place?: string
  // 블록 안의 세부 순서
  steps?: ScheduleStep[]
  desc?: string
}

export interface ParkingSpot {
  name: string
  // 위치 설명 — 이름 아래 작게 표시
  note?: string
}

export const event = {
  host: '포도나무교회',
  // 포스터 상단 머리글
  eventName: '포도나무교회 성탄 축제',
  eventNameEn: 'Vine Christmas Festival',
  eventNameKo: '바인 크리스마스 페스티벌',
  title: '선물이 되는 공동체',
  subtitle: '신앙·문화·교육을 아우르는 공동체의 축제',
  // 포스터 대체 텍스트 (이미지가 안 보이거나 화면 낭독기를 쓸 때 읽히는 문구)
  posterAlt:
    '포도나무교회 성탄 축제 「선물이 되는 공동체」 포스터 — 눈 덮인 언덕 위로 선물상자와 트리를 든 가족들이 줄지어 걸어갑니다. 17:00–18:30 야외축제·체험존, 19:00–21:00 본당 실내공연. 2026.12.24 포도나무교회, Vine Christmas Festival.',
  // 포스터 아래 정보란
  dateLong: '2026년 12월 24일 (목)',
  timeLong: '오후 5시 – 밤 9시 · 성탄 전야',
  // 인사말 — 문단(바깥 배열) / 줄(안쪽 배열) 단위로 의미에 맞춰 줄바꿈
  greeting: [
    ['가장 큰 선물로 이 땅에 오신 예수님처럼,', '우리도 서로에게', '선물이 되는 공동체가 되고 싶습니다.'],
    [
      '따뜻한 저녁 식사와 야외 체험 부스,',
      '본당에서 펼쳐지는 성탄 공연까지',
      '온 가족이 함께 즐길 수 있도록',
      '정성껏 준비했어요.',
    ],
    ['소중한 분들과 함께 오셔서', '성탄의 기쁨을 나눠 주세요.'],
  ],
  // 장소
  venueName: '포도나무교회',
  venueAddress: '경기 용인시 기흥구 신정로 123-1',
  venueNote: '식사는 식당, 공연은 본당에서 진행됩니다.',
  // 타임테이블 아래 작은 안내
  scheduleNote: '순서별 시간은 조금 달라질 수 있습니다.',
  // 주차 안내
  parkingNotice: '식당 주변은 주차할 수 없습니다.',
  parkingSub: '아래 장소에 주차해 주세요.',
} as const

// 주차 가능 장소
export const parking: ParkingSpot[] = [
  { name: '운동장', note: 'C동 앞' },
  { name: 'D동 앞', note: '새물결 초등학교' },
  { name: '교육관' },
  { name: '기도원' },
]

// 네이버 지도 장소 링크 (모바일=앱, PC=웹으로 정확히 열림)
export const naverPlaceUrl = 'https://naver.me/FCZ7JYIg'

// 카카오맵 장소 링크 — applink.map.kakao.com 으로 리다이렉트되어 앱이 자동으로 열립니다.
export const kakaoPlaceUrl = 'https://kko.to/uH34YhE4Z4'

// 네이버 장소 ID (naver.me 단축링크가 가리키는 장소) — 지도 임베드에 사용
export const naverPlaceId = '11852583'

// 페이지에 표시할 네이버 지도 (API 키 불필요 · 모바일 장소 지도 페이지)
export const naverEmbedUrl = `https://m.place.naver.com/place/${naverPlaceId}/location`

// 포도나무교회 좌표 (네이버 장소 정보 기준 — 지도 마커·티맵 길찾기용)
export const venueCoord = { lat: 37.2825666, lng: 127.1009749 }

// 당일 순서
export const schedule: ScheduleBlock[] = [
  {
    id: 'outdoor',
    start: '17:00',
    end: '~ 18:30',
    title: '야외축제 · 체험존',
    steps: [
      { time: '17:00', title: '저녁 식사', place: '식당' },
      { time: '식사 후', title: '체험 부스', place: '야외' },
    ],
    desc: '따뜻한 저녁 식사 후, 야외에서 여러 체험 부스를 운영합니다.',
  },
  {
    id: 'concert',
    start: '19:00',
    end: '~ 21:00',
    title: '실내공연',
    place: '본당',
    desc: '성탄의 기쁨을 함께 나누는 공연이 이어집니다.',
  },
]
