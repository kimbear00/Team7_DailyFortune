/* �꾩껜 湲곕낯 �щ갚 諛� �고듃 珥덇린�� */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif;
  background-color: #f4f6fb;
  color: #222;
  line-height: 1.6;
}

/* �곷떒 �ㅻ뜑 */
.site-header {
  background-color: #ef5350;
  color: #ffffff;
  text-align: center;
  padding: 28px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.site-header h1 {
  font-size: 1.8rem;
  margin-bottom: 6px;
}

.site-header p {
  font-size: 0.95rem;
  opacity: 0.92;
}

/* 硫붿씤 2�� �덉씠�꾩썐 */
.container {
  max-width: 960px;
  margin: 32px auto;
  padding: 0 16px;
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

/* �쇱そ 罹섎┛�� �곸뿭 */
.calendar-section {
  flex: 1.2;
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.calendar-header h2 {
  font-size: 1.25rem;
}

.calendar-header button {
  background-color: #f0f2f8;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  color: #333;
}

.calendar-header button:hover {
  background-color: #e2e6f0;
}

/* �붿씪 諛� �좎쭨 7�� 寃⑹옄 */
.weekdays,
.days-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  gap: 6px;
}

.weekdays {
  font-weight: bold;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
  margin-bottom: 10px;
  font-size: 0.9rem;
}

.weekdays .sun {
  color: #e53935;
}

.weekdays .sat {
  color: #1e88e5;
}

/* 媛쒕퀎 �좎쭨 移� */
.day-cell {
  aspect-ratio: 1 / 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background-color 0.15s, transform 0.1s;
}

.day-cell:hover:not(.empty):not(.disabled) {
  background-color: #fff3e0;
  transform: translateY(-2px);
}

.day-cell.empty {
  cursor: default;
}

/* �ㅻ뒛 �좎쭨 �쒖떆 */
.day-cell.today {
  border: 2px solid #ef5350;
  font-weight: bold;
  color: #ef5350;
}

/* �ъ슜�먭� �대┃�� �좏깮�� �좎쭨 */
.day-cell.selected {
  background-color: #ef5350 !important;
  color: #ffffff !important;
  font-weight: bold;
}

/* 誘몃옒 �좎쭨 (�대┃ 鍮꾪솢�깊솕) */
.day-cell.disabled {
  color: #bbb;
  background-color: #fafafa;
  cursor: not-allowed;
}

.notice-text {
  margin-top: 14px;
  min-height: 22px;
  font-size: 0.88rem;
  color: #d32f2f;
  text-align: center;
}

/* �ㅻⅨ履� �댁꽭 寃곌낵 移대뱶 */
.fortune-section {
  flex: 1;
}

.fortune-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 28px 24px;
  text-align: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
}

.date-badge {
  display: inline-block;
  background-color: #ffebee;
  color: #c62828;
  font-weight: bold;
  font-size: 0.88rem;
  padding: 6px 14px;
  border-radius: 20px;
  margin-bottom: 20px;
}

/* �ъ폆紐� �대�吏� / 紐ъ뒪�곕낵 �쒖떆 諛뺤뒪 */
.pokemon-img-box {
  width: 150px;
  height: 150px;
  margin: 0 auto 18px;
  background-color: #f8f9fc;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 3px solid #eceff5;
  overflow: hidden;
}

.pokemon-img-box img {
  width: 82%;
  height: 82%;
  object-fit: contain;
}

/* �대�吏�媛� �놁쓣 �� 蹂댁뿬二쇰뒗 CSS 紐ъ뒪�곕낵 洹몃옒�� */
.pokeball-placeholder {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  border: 4px solid #222;
  background: linear-gradient(
    to bottom,
    #ef5350 0%,
    #ef5350 47%,
    #222222 47%,
    #222222 53%,
    #ffffff 53%,
    #ffffff 100%
  );
  position: relative;
}

.pokeball-placeholder::after {
  content: "";
  width: 24px;
  height: 24px;
  background-color: #ffffff;
  border: 4px solid #222;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.type-tag {
  display: inline-block;
  font-size: 0.8rem;
  background-color: #eef2ff;
  color: #3949ab;
  padding: 3px 10px;
  border-radius: 12px;
  margin-bottom: 6px;
}

.pokemon-info h3 {
  font-size: 1.5rem;
  margin-bottom: 14px;
}

.fortune-message {
  font-size: 0.98rem;
  color: #444;
  background-color: #f9fafc;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
  word-break: keep-all;
}

.lucky-box {
  font-size: 0.92rem;
  color: #333;
  padding-top: 10px;
  border-top: 1px dashed #ddd;
}

/* �섎떒 �명꽣 */
.site-footer {
  text-align: center;
  padding: 24px;
  color: #777;
  font-size: 0.85rem;
}

/* �붾㈃�� 醫곸쓣 ��(紐⑤컮��) �몃줈 諛곗튂 */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
  .calendar-section,
  .fortune-section {
    width: 100%;
  }
}
