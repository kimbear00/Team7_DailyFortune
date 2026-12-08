// 포켓몬 운세 데이터 목록 (팀원 5가 포켓몬 추가 및 이미지 경로 연결)
const POKEMON_FORTUNES = [
  {
    name: "이상해씨",
    type: "풀 · 독 타입",
    fortune: "작은 노력이 큰 결실로 돌아오는 날! 꾸준히 해온 일을 믿어봐.",
    luckyItem: "초록색 노트",
    image: "image/000101.png"
  },
  {
    name: "파이리",
    type: "불꽃 타입",
    fortune: "열정이 빛을 발하는 날! 망설이지 말고 먼저 도전해 봐.",
    luckyItem: "빨간색 펜",
    image: "image/000401.png"
  },
  {
    name: "꼬부기",
    type: "물 타입",
    fortune: "서두르지 않아도 괜찮아. 여유로운 마음이 좋은 기회를 불러올 거야.",
    luckyItem: "투명 물병",
    image: "image/000701.png"
  },
  {
    name: "리자몽",
    type: "불꽃 · 비행 타입",
    fortune: "자신감이 최고의 무기가 되는 날! 네 능력을 마음껏 보여줘.",
    luckyItem: "오렌지 주스",
    image: "image/000601.png"
  },
  {
    name: "캐터피",
    type: "벌레 타입",
    fortune: "작은 변화가 새로운 시작이 될 거야. 오늘은 새로운 것에 도전해 봐!",
    luckyItem: "딸기맛 사탕",
    image: "image/001001.png"
  },
  {
    name: "피카츄",
    type: "전기 타입",
    fortune: "반짝이는 행운이 찾아오는 날! 뜻밖의 연락이나 반가운 소식이 기다리고 있어.",
    luckyItem: "노란색 키링",
    image: "image/002501.png"
  },
  {
    name: "라이츄",
    type: "전기 타입",
    fortune: "에너지가 넘치는 하루! 적극적으로 움직일수록 좋은 결과가 따라올 거야.",
    luckyItem: "무선 이어폰",
    image: "image/002601.png"
  },
  {
    name: "삐삐",
    type: "페어리 타입",
    fortune: "사랑스러운 매력이 돋보이는 날! 주변 사람에게 먼저 다정하게 다가가 봐.",
    luckyItem: "립밤",
    image: "image/003501.png"
  },
  {
    name: "식스테일",
    type: "불꽃 타입",
    fortune: "감각과 직감이 빛나는 날! 마음에 드는 선택을 믿어도 좋아.",
    luckyItem: "빨간색 머리핀",
    image: "image/003702.png"
  },
  {
    name: "푸린",
    type: "노말 · 페어리 타입",
    fortune: "즐거운 대화 속에 행운이 숨어 있어! 먼저 웃으며 인사해 봐.",
    luckyItem: "작은 거울",
    image: "image/003901.png"
  },
  {
    name: "디그다",
    type: "땅 타입",
    fortune: "조용히 준비해 온 일이 빛을 보는 날! 기본에 충실하면 좋은 결과가 찾아올거야.",
    luckyItem: "갈색 파우치",
    image: "image/005001.png"
  },
  {
    name: "냐옹",
    type: "노말 타입",
    fortune: "작은 이득이 쌓이는 날! 사소한 기회도 놓치지 말고 챙겨봐.",
    luckyItem: "동전 지갑",
    image: "image/0005201.png" 
  },
  {
    name: "발챙이",
    type: "물 타입",
    fortune: "새로운 인연과 기회가 찾아올 수 있어! 가벼운 외출을 추천해.",
    luckyItem: "파란색 우산",
    image: "image/006001.png" 
  },
  {
    name: "모다피",
    type: "풀 · 독 타입",
    fortune: "유연한 태도가 행운을 불러오는 날! 고집을 조금 내려놓으면 일이 술술 풀릴 거야.",
    luckyItem: "녹차",
    image: "image/006901.png"
  },
  {
    name: "괴력몬",
    type: "격투 타입",
    fortune: "노력한 만큼 인정받는 날! 어려운 일도 자신 있게 밀고 나가 봐.",
    luckyItem: "단백질 바",
    image: "image/006801.png"
  },
  {
    name: "이브이",
    type: "고스트 · 독 타입",
    fortune: "새로운 가능성이 열리는 날! 평소와 다른 선택이 뜻밖의 행운을 가져올 거야.",
    luckyItem: "곰돌이 키링",
    image: "image/013301.png"
  },
  {
    name: "뮤",
    type: "에스퍼 타입",
    fortune: "상상력이 특별한 기회로 이어지는 날! 떠오르는 아이디어를 기록해 봐.",
    luckyItem: "복숭아 젤리",
    image: "image/015101.png"
  },
  {
    name: "뮤츠",
    type: "검은색 볼펜",
    fortune: "집중력이 최고조에 달하는 날! 중요한 결정을 내리기에 좋은 타이밍이야.",
    luckyItem: "검은색 후드티",
    image: "image/015001.png"
  },
  {
    name: "잠만보",
    type: "따뜻한 우유",
    fortune: "잠시 쉬어가는 것이 오히려 행운이 되는 날! 무리하지 말고 자신을 챙겨줘.",
    luckyItem: "검은색 후드티",
    image: "image/014301.png"
  },
  {
    name: "고라파덕",
    type: "물 타입",
    fortune: "복잡했던 고민이 조금씩 정리되는 날! 너무 깊게 생각하지 않아도 괜찮아.",
    luckyItem: "레몬 사탕",
    image: "image/005401.png"
  },
  {
    name: "메타몽",
    type: "노말 타입",
    fortune: "변화에 적응할수록 좋은 일이 생기는 날! 새로운 환경을 즐겨봐.",
    luckyItem: "보라색 파우치",
    image: "image/013201.png"
  },
  {
    name: "팬텀",
    type: "고스트 · 독 타입",
    fortune: "예상하지 못한 반전의 행운이 찾아오는 날! 뜻밖의 기회를 놓치지 마.",
    luckyItem: "보라색 양말",
    image: "image/009401.png"
  },
  {
    name: "라프라스",
    type: "물 · 얼음 타입",
    fortune: "따뜻한 배려가 좋은 인연으로 돌아오는 날! 소중한 사람에게 마음을 표현해 봐.",
    luckyItem: "레몬 아이스티",
    image: "image/013103.png"
  },
  {
    name: "갸라도스",
    type: "물 · 비행 타입",
    fortune: "큰 도약을 준비하기 좋은 날! 두려움을 이겨내면 생각보다 멀리 나아갈 수 있어.",
    luckyItem: "파란색 팔찌",
    image: "image/013001.png"
  },
  {
    name: "망나뇽",
    type: "드래곤 · 비행 타입",
    fortune: "기다리던 소식이 찾아올지도 몰라! 긍정적인 마음으로 기회를 맞이해 봐.",
    luckyItem: "하늘색 손수건",
    image: "image/014901.png"
  },
  {
    name: "나인테일",
    type: "불꽃 타입",
    fortune: "우아한 매력이 빛나는 날! 차분하게 행동할수록 주변의 호감을 얻을 거야.",
    luckyItem: "금색 액세서리",
    image: "image/003801.png"
  },
  {
    name: "토게피",
    type: "페어리 타입",
    fortune: "소소한 행복이 가득한 날! 작은 선물이나 친절 속에서 기쁨을 발견해 봐.",
    luckyItem: "샌드위치",
    image: "image/017501.png"
  },
  {
    name: "프리져",
    type: "비행 · 얼음 타입",
    fortune: "차분한 판단이 행운을 가져오는 날! 감정보다 이성에 집중해 봐.",
    luckyItem: "은색 액세서리",
    image: "image/014401.png"
  },
  {
    name: "신뇽",
    type: "드래곤 타입",
    fortune: "숨겨진 재능이 드러나는 날! 자신을 믿고 한 단계 성장해 봐.",
    luckyItem: "유리컵",
    image: "image/014801.png"
  },
  {
    name: "거북왕",
    type: "물 타입",
    fortune: "든든한 지원군이 나타나는 날! 혼자 해결하려 하지 말고 주변에 도움을 요청해 봐.",
    luckyItem: "파란색 텀블러",
    image: "image/000901.png"
  },
  {
    name: "블루",
    type: "페어리 타입",
    fortune: "평소보다 주변 사람들의 관심을 많이 받는 날! 먼저 다가가면 뜻밖의 좋은 인연이 생길 거야.",
    luckyItem: "복숭아맛 캔디",
    image: "image/020901.png"
  },
  {
    name: "전룡",
    type: "전기 타입",
    fortune: "네 존재감이 반짝이는 날! 자신 있게 의견을 표현하면 좋은 기회가 찾아올 거야.",
    luckyItem: "탄산음료",
    image: "image/018101.png"
  },
  {
    name: "앱솔",
    type: "약 타입",
    fortune: "예리한 직감이 빛을 발하는 날! 중요한 선택 앞에서 자신의 판단을 믿어봐.",
    luckyItem: "카드 지갑",
    image: "image/035901.png"
  },
  {
    name: "지라치",
    type: "강철 · 에스퍼 타입",
    fortune: "오랫동안 바라던 일에 작은 진전이 생기는 날! 마음속 소원을 다시 떠올려 봐.",
    luckyItem: "별 모양 쿠키",
    image: "image/038501.png"
  },
  {
    name: "팽도리",
    type: "물 타입",
    fortune: "새로운 일을 시작하기 좋은 날! 조금 서툴러도 자신감을 잃지 마.",
    luckyItem: "블루베리 요거트",
    image: "image/039301.png"
  }
];
