# 구월중학교 교직원 홈 (2027)

https://j333333766-hub.github.io/gw-class-hours-2027/ · 짧은 주소 han.gl/구월교직원2027

원본 자료는 구글 시트 「2027학년도 구월교직원홈페이지」(사용자만 접근)에 있고, 이 저장소에는 **개인 정보가 없는 화면만** 둔다.
보호 메뉴(교원 인사·수업시수표 편집)는 구글 로그인 뒤 연동 서버(Apps Script 「2027 학사일정 연동」)가 역할을 확인하고 자료를 내려 준다.

## 화면
| 파일 | 내용 |
|---|---|
| `index.html` | 홈·안내·학사일정·창체 활동·교육과정·수업시수표(iframe)·학급별 교과 시수, 🔒 역할 메뉴. `tools/template.html` → `python tools/build.py`로 만듦 |
| `sisu.html` | 수업시수표(시트 「수업시수표 입력(1·2학기)」). 누구나 보기, 수업계·교무기획부장 편집, 시트와 양방향(15초) |
| `staff.html` | 🔒 교원현황표(교장·교감·교무기획부장). 시트 정규교원·기간제교원·교원·휴직 탭. `tools/staff_template.html` → `python tools/build_staff.py` |
| `chang.html` | 예전 주소(#chang)로 넘겨 주기 |
| `pages/` | 안내 페이지 그림·옛 그림 단추·작은 앱 |

## 자료 갱신
- `tools/fetch.py` : 나이스 시간표(AY=2027) → `data/raw.csv` (Secret `NEIS_KEY`, 3월 전이면 건너뜀)
- `tools/fetch_plan.py` : 연동 서버 action=plan·settings·sisu → `data/plan_2027.json`·`data/settings.json`·`data/sisu.json`(수업시수표 입력 탭 주간 백업)
- `tools/fetch_chang.py` : action=chang(일정 탭) → `data/chang.csv`
- `.github/workflows/update.yml` : 매주 월 06:00(한국시간) 자동 갱신
- 페이지를 열 때 바로가기·안내·학사일정·수업시수표는 서버에서 실시간으로 다시 읽음

## 지킬 것
- **사람 이름·연락처 같은 개인 정보를 이 저장소 파일에 넣지 않는다**(공개 저장소). 보호 자료는 시트·서버에만.
- `sisu.html`을 고친 뒤에도 `python tools/build.py`를 다시 돌려 `index.html`을 함께 올린다(iframe 주소 v= 캐시 깨기).
- 작업 안내·남은 일: OneDrive `2027학년도\구월교직원 홈페이지\CLAUDE.md`
