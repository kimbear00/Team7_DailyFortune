// 날짜를 기준으로 운세 번호를 결정하는 함수
function getPokemonIndexByDate(year, month, day) {

  // 날짜를 하나의 문자열로 결합
  const dateSeed = `${year}-${month + 1}-${day}`;

  // 날짜 문자열을 숫자로 변환하여 해시 생성
  let hash = 0;

  for (let i = 0; i < dateSeed.length; i++) {
    hash = (hash * 31 + dateSeed.charCodeAt(i)) >>> 0;
  }

  // 포켓몬 운세 데이터 중 하나 선택
  return hash % POKEMON_FORTUNES.length;
}


// 선택한 날짜의 운세를 화면에 출력하는 함수
function showFortuneForDate(year, month, day) {

  // 운세 데이터가 없는 경우 예외 처리
  if (!POKEMON_FORTUNES || POKEMON_FORTUNES.length === 0) {
    console.error("운세 데이터가 존재하지 않습니다.");
    return;
  }

  // 날짜를 이용해 포켓몬 선택
  const index = getPokemonIndexByDate(year, month, day);
  const data = POKEMON_FORTUNES[index];

  // 오늘 날짜인지 확인
  const isToday =
    year === todayMidnight.getFullYear() &&
    month === todayMidnight.getMonth() &&
    day === todayMidnight.getDate();

  // 날짜 표시
  document.getElementById("selected-date-badge").textContent =
    isToday
      ? `${year}년 ${month + 1}월 ${day}일 (오늘)의 운세`
      : `${year}년 ${month + 1}월 ${day}일의 지난 운세`;

  // 포켓몬 정보 출력
  document.getElementById("pokemon-name").textContent = data.name;
  document.getElementById("pokemon-type").textContent = data.type;

  // 운세 내용 출력 (Typed.js 타자 효과 적용)
  const fortuneMsgEl = document.getElementById("fortune-message");
  fortuneMsgEl.textContent = "";

  if (window.fortuneTyped) {
    window.fortuneTyped.destroy();
  }

  if (typeof Typed === "function") {
    window.fortuneTyped = new Typed(fortuneMsgEl, {
      strings: [data.fortune],
      typeSpeed: 35,
      showCursor: false
    });
  } else {
    fortuneMsgEl.textContent = data.fortune;
  }

  // 행운 아이템 출력
  document.getElementById("lucky-item").textContent = data.luckyItem;

  // 포켓몬 이미지 출력
  const imgBox = document.getElementById("pokemon-img-box");

  imgBox.innerHTML = "";

  if (data.image && data.image.trim() !== "") {

    const img = document.createElement("img");

    img.src = data.image;
    img.alt = data.name;

    // 이미지가 없으면 몬스터볼 표시
    img.onerror = function () {
      imgBox.innerHTML =
        '<div class="pokeball-placeholder"></div>';
    };

    imgBox.appendChild(img);

  } else {

    imgBox.innerHTML =
      '<div class="pokeball-placeholder"></div>';
  }
}
