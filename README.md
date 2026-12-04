# 구월중 2027 창체·교과 시수

https://j333333766-hub.github.io/gw-class-hours-2027/

2027학년도판. 계획은 구글 시트 「2027학년도 학사일정·창의적체험활동 계획(양식)」에서, 실제 시간표는 나이스에서 받는다.

- `tools/fetch.py` : 나이스 교육정보 개방 포털 중학교 시간표(misTimetable, AY=2027) → `data/raw.csv` (키: 저장소 Secret `NEIS_KEY`, 없거나 3월 전이면 건너뜀)
- `tools/fetch_plan.py` : 연동 서버(Apps Script 「2027 학사일정 연동」) action=plan·settings → `data/plan_2027.json`(학년도 시트 편성), `data/settings.json`(설정·학사일정 탭)
- `tools/fetch_chang.py` : 연동 서버 action=chang(일정 탭을 교시 단위로 펼침) → `data/chang.csv`
- `tools/build.py` : 위 자료 + `tools/template.html` → `index.html`
- `.github/workflows/update.yml` : 매주 월요일 06:00(한국시간) 자동 갱신
- 페이지를 열 때 창체 일정과 주제선택 A·B 배정은 연동 서버에서 실시간으로 다시 읽음
