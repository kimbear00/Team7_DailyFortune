// ==========================================
// 1. 현재 날짜 및 달력 상태 설정
// ==========================================

const now = new Date();

// 오늘 날짜의 시, 분, 초를 0으로 초기화
const todayMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
);

// 현재 화면에 표시할 연도와 월
let viewYear = todayMidnight.getFullYear();
let viewMonth = todayMidnight.getMonth();

// 사용자가 선택한 날짜
let selectedYear = viewYear;
let selectedMonth = viewMonth;
let selectedDay = todayMidnight.getDate();


// ==========================================
// 2. HTML 요소 가져오기
// ==========================================

const currentMonthEl = document.getElementById("current-month");
const calendarDaysEl = document.getElementById("calendar-days");
const noticeEl = document.getElementById("calendar-notice");

const prevBtn = document.getElementById("prev-month");
const nextBtn = document.getElementById("next-month");


// ==========================================
// 3. 달력 생성 함수
// ==========================================

function renderCalendar() {

    // 현재 연도와 월 표시
    currentMonthEl.textContent =
        `${viewYear}년 ${viewMonth + 1}월`;

    // 기존 날짜 칸 초기화
    calendarDaysEl.innerHTML = "";

    // 해당 월의 1일이 무슨 요일인지 계산
    const firstDayOfWeek =
        new Date(viewYear, viewMonth, 1).getDay();

    // 해당 월의 마지막 날짜 계산
    const lastDate =
        new Date(viewYear, viewMonth + 1, 0).getDate();


    // ------------------------------------------
    // 1일 이전의 빈 공간 생성
    // ------------------------------------------

    for (let i = 0; i < firstDayOfWeek; i++) {

        const emptyCell = document.createElement("div");

        emptyCell.className = "day-cell empty";

        calendarDaysEl.appendChild(emptyCell);
    }


    // ------------------------------------------
    // 실제 날짜 생성
    // ------------------------------------------

    for (let day = 1; day <= lastDate; day++) {

        const cell = document.createElement("div");

        cell.className = "day-cell";

        cell.textContent = day;

        // 각 날짜의 실제 날짜 객체 생성
        const cellDate =
            new Date(viewYear, viewMonth, day);


        // --------------------------------------
        // 오늘 날짜 표시
        // --------------------------------------

        if (
            cellDate.getTime() ===
            todayMidnight.getTime()
        ) {

            cell.classList.add("today");
        }


        // --------------------------------------
        // 사용자가 선택한 날짜 표시
        // --------------------------------------

        if (
            viewYear === selectedYear &&
            viewMonth === selectedMonth &&
            day === selectedDay
        ) {

            cell.classList.add("selected");
        }


        // --------------------------------------
        // 미래 날짜 선택 방지
        // --------------------------------------

        if (cellDate > todayMidnight) {

            cell.classList.add("disabled");

            cell.addEventListener("click", () => {

                noticeEl.textContent =
                    "아직 오지 않은 날짜의 운세는 미리 볼 수 없어요!";

            });

        } else {

            // ----------------------------------
            // 날짜 클릭 이벤트
            // ----------------------------------

            cell.addEventListener("click", () => {

                // 안내 문구 초기화
                noticeEl.textContent = "";

                // 선택한 날짜 저장
                selectedYear = viewYear;
                selectedMonth = viewMonth;
                selectedDay = day;

                // 선택된 날짜 표시 갱신
                renderCalendar();

                // 선택한 날짜의 운세 출력
                showFortuneForDate(
                    selectedYear,
                    selectedMonth,
                    selectedDay
                );

            });

        }

        calendarDaysEl.appendChild(cell);
    }

}


// ==========================================
// 4. 이전 달 이동 기능
// ==========================================

prevBtn.addEventListener("click", () => {

    noticeEl.textContent = "";

    viewMonth--;

    // 1월에서 이전 달을 누르면 작년 12월로 이동
    if (viewMonth < 0) {

        viewMonth = 11;

        viewYear--;

    }

    renderCalendar();

});


// ==========================================
// 5. 다음 달 이동 기능
// ==========================================

nextBtn.addEventListener("click", () => {

    noticeEl.textContent = "";

    // 미래 달력으로 이동하지 못하도록 제한
    const currentYear = todayMidnight.getFullYear();
    const currentMonth = todayMidnight.getMonth();

    if (
        viewYear > currentYear ||
        (viewYear === currentYear && viewMonth >= currentMonth)
    ) {

        noticeEl.textContent =
            "아직 오지 않은 달력은 볼 수 없어요!";

        return;
    }

    viewMonth++;

    // 12월에서 다음 달을 누르면 다음 해 1월로 이동
    if (viewMonth > 11) {

        viewMonth = 0;

        viewYear++;

    }

    renderCalendar();

});


// ==========================================
// 6. 웹사이트 최초 실행
// ==========================================

// 오늘 날짜 기준 달력 생성
renderCalendar();

// 오늘 날짜의 운세 자동 출력
showFortuneForDate(
    selectedYear,
    selectedMonth,
    selectedDay
);
