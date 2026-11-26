// 포켓몬 운세 데이터 목록 (팀원 5가 포켓몬 추가 및 이미지 경로 연결)
const POKEMON_FORTUNES = [
  {
    name: "이상해씨",
    type: "전기 타입",
    fortune: "  ",
    luckyItem: "노란색 볼펜",
    image: "000101.png"
  },
  {
    name: "파이리",
    type: "전기 타입",
    fortune: "번뜩이는 아이디어가 떠오르는 하루입니다. 망설이던 일이 있다면 오늘 바로 시작해 보세요!",
    luckyItem: "노란색 볼펜",
    image: "000401.png"
  },
  {
    name: "피카츄",
    type: "전기 타입",
    fortune: "번뜩이는 아이디어가 떠오르는 하루입니다. 망설이던 일이 있다면 오늘 바로 시작해 보세요!",
    luckyItem: "노란색 볼펜",
    image: "000701.png"
  },
  {
    name: "피카츄",
    type: "전기 타입",
    fortune: "번뜩이는 아이디어가 떠오르는 하루입니다. 망설이던 일이 있다면 오늘 바로 시작해 보세요!",
    luckyItem: "노란색 볼펜",
    image: "000601.png"
  },
  {
    name: "파이리",
    type: "불꽃 타입",
    fortune: "열정과 에너지가 넘칩니다. 팀 프로젝트나 발표에서 주도적인 역할을 맡으면 좋은 성과가 따릅니다.",
    luckyItem: "매콤한 떡볶이",
    image: "001001.png"
  },
  {
    name: "꼬부기",
    type: "물 타입",
    fortune: "차분하게 흐름을 타면 어려운 문제도 술술 풀립니다. 주변 친구의 조언에 귀를 기울여 보세요.",
    luckyItem: "시원한 아이스 아메리카노",
    image: "002501.png"
  },
  {
    name: "이상해씨",
    type: "풀 · 독 타입",
    fortune: "꾸준히 준비해 온 노력이 빛을 발하는 날입니다. 조급해하지 말고 평소 페이스를 유지하세요.",
    luckyItem: "초록색 노트",
    image: "002601.png"
  },
  {
    name: "이브이",
    type: "노말 타입",
    fortune: "새로운 변화와 기회가 찾아옵니다. 어떤 선택을 하든 유연하게 적응할 수 있는 날입니다.",
    luckyItem: "무선 이어폰",
    image: "003501.png"
  },
  {
    name: "잠만보",
    type: "노말 타입",
    fortune: "잠시 쉬어가며 체력을 보충하기 좋은 날입니다. 맛있는 식사와 충분한 휴식이 행운을 불러옵니다.",
    luckyItem: "푹신한 쿠션",
    image: "003702.png"
  },
  {
    name: "푸린",
    type: "노말 · 페어리 타입",
    fortune: "대인관계 운이 상승합니다. 오랜만에 연락이 닿은 친구나 동료와 즐거운 대화를 나누게 됩니다.",
    luckyItem: "좋아하는 플레이리스트",
    image: "003901.png"
  },
  {
    name: "피카츄",
    type: "전기 타입",
    fortune: "번뜩이는 아이디어가 떠오르는 하루입니다. 망설이던 일이 있다면 오늘 바로 시작해 보세요!",
    luckyItem: "노란색 볼펜",
    image: ""
  },
  {
    name: "피카츄",
    type: "전기 타입",
    fortune: "번뜩이는 아이디어가 떠오르는 하루입니다. 망설이던 일이 있다면 오늘 바로 시작해 보세요!",
    luckyItem: "노란색 볼펜",
    image: "" // 추후 예: "images/pikachu.png"
  },
  {
    name: "피카츄",
    type: "전기 타입",
    fortune: "번뜩이는 아이디어가 떠오르는 하루입니다. 망설이던 일이 있다면 오늘 바로 시작해 보세요!",
    luckyItem: "노란색 볼펜",
    image: "" // 추후 예: "images/pikachu.png"
  },
  {
    name: "팬텀",
    type: "고스트 · 독 타입",
    fortune: "직감이 예리해지는 날입니다. 남들이 놓친 디테일을 발견해 문제를 깔끔하게 해결할 수 있습니다.",
    luckyItem: "검은색 후드티",
    image: ""
  }
];
