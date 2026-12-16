# s9aauto/vw — 폭스바겐 정비제원 페이지 (아임웹 jsDelivr 로더용)

BMW(`s9aauto/bmw`)와 같은 구조입니다. 아임웹 코드 위젯에는 **로더 2~3줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 15개 차종 페이지가 한 번에 반영됩니다 (아임웹은 손대지 않음).

| 폴더 | 내용 |
|---|---|
| `pages/<key>.css` · `pages/<key>.js` | 차종별 번들 15개 (polo · golf · jetta · passat · cc_arteon · phaeton · troc · tiguan · touareg · atlas · id4 · id5 · beetle · scirocco · eos) — 빌드 261123_acbat_v4 (가격표 DB 로더 + 벤츠 11-09 화면 + 냉매·배터리 매칭) |
| `pages/loader.js` | 한 페이지 로더 — `?series=` 로 차종 번들 선택, 없으면 차종 선택 화면 (`?v=` 캐시 무력화 · `data-series-fixed`) |
| `pages/select.css` · `pages/select.js` | 폭스바겐 차종 선택 화면 (기존 vw_select 위젯 디자인·검색·탭·이미지 그대로, 링크만 `?series=`) |
| `tools/split_loader.py` | 빌더가 만든 차종 HTML → `pages/<key>.css|js` 분리 스크립트 |
| `tools/make_select.py` | 차종 선택 위젯 HTML → `pages/select.css|js` 변환 스크립트 (`url` → `key`) |

## 권장: 한 페이지 로더 (아임웹 페이지 1개 · 주소의 ?series= 로 차종 선택)
```html
<section id="s9-vw-page" data-token="(회원 토큰)"></section>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js"></script>
```
- **`data-token` 에는 실제 회원 토큰을 넣어야 합니다** — `/bmw_select` 코드 위젯의 `data-token` 과 같은 값을 그대로 복사. `(회원 토큰)` 자리표시자를 그대로 두면 서버가 그 글자를 토큰으로 받아 401이 되고, 페이지는 "토큰 미설정" 안내를 띄웁니다
- `s9a.co.kr/vw_select?series=golf` → 골프, `?series=cc_arteon` → CC·아르테온 (`?s=golf` · `?series=vw_golf` · `?series=golf_data` · `?series=cc` · `?series=arteon` · `?series=t-roc` · `?series=id.4` · `#tiguan` 도 인식)
- `?series=` 가 없으면 같은 자리에 **폭스바겐 차종 선택** 화면(기존 vw_select 위젯 그대로 · `select.css/js`)을 띄움 → 카드를 누르면 `?series=` 가 붙어 열림
- 그래서 **`s9a.co.kr/vw_select` 페이지의 코드 위젯을 이 2줄로 바꾸면 끝** — 선택 화면과 15개 차종 제원이 한 페이지(`/vw_select?series=golf` …)에서 동작. 제원 화면의 "폭스바겐 차종 선택" 버튼은 `/vw_select`(선택 화면)로 돌아옴
- `?gen=세대코드` 는 번들이 그대로 읽음 (예: `/vw_select?series=golf&gen=mk8`)
- 차종 전용 페이지로 쓰려면 `<section id="s9-vw-page" data-series-fixed="golf" data-token="…">` 처럼 `data-series-fixed` 를 두면 주소와 상관없이 그 차종
- `loader.js` 안의 `V`(예 `20261216a`)를 바꾸면 번들·선택 화면 파일을 새 주소(`?v=`)로 읽으므로 번들 수정 후 퍼지가 필요 없음 — `loader.js` 자체를 고쳤을 때만 퍼지
- 차종 카드의 이미지·연식 문구는 `select.js` 의 `vwModels` 에서 고침 (또는 원본 위젯 HTML 수정 → `tools/make_select.py`)
- `loader.js` 가 `pages/<key>.css|js` 를 불러오므로 차종 번들을 바꿔도 아임웹은 그대로. 차종을 추가할 때만 `loader.js` 의 SERIES 목록에 한 줄 추가

## (대안) 차종별 페이지 로더 (아임웹 페이지 15개 · 차종마다 `<key>` 와 루트 id 만 다름)
```html
<section id="s9-vw-golf-page" data-token="(회원 토큰)"></section>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/golf.css">
<script src="https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/golf.js"></script>
```
| key | 루트 id | 아임웹 페이지 |
|---|---|---|
| polo · golf · jetta · passat · phaeton | `s9-vw-polo-page` … `s9-vw-phaeton-page` | `/polo_data` … `/phaeton_data` |
| cc_arteon | `s9-vw-cc-arteon-page` | `/cc_arteon_data` |
| troc · tiguan · touareg · atlas | `s9-vw-troc-page` … `s9-vw-atlas-page` | `/troc_data` … `/atlas_data` |
| id4 · id5 | `s9-vw-id4-page` · `s9-vw-id5-page` | `/id4_data` · `/id5_data` |
| beetle · scirocco · eos | `s9-vw-beetle-page` … `s9-vw-eos-page` | `/beetle_data` … `/eos_data` |

- **회원 토큰은 저장소에 없습니다.** 루트 `<section>` 의 `data-token` 으로 넣습니다 (없으면 콘솔 경고 + 데이터 조회 실패).
- 루트 `<section>` 을 빼먹으면 스크립트가 제자리에 만들지만, 토큰을 넣으려면 직접 두는 쪽이 맞습니다.

## 수정 → 반영 순서
1. 원본(차종 HTML `vw_<key>_supabase_token_<날짜>_<태그>.html` · 비공개 보관)에서 고치고 재빌드
2. `python3 tools/split_loader.py --out pages dist/vw_*.html` (선택 화면을 고쳤으면 `python3 tools/make_select.py --out pages src/vw_select_<날짜>.html`)
3. `git add pages && git commit && git push`
4. 퍼지(캐시 비우기) — 브라우저에서 한 번씩 열기. 안 열면 최대 12시간 뒤 반영
   - `https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/golf.js`
   - `https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/golf.css`
   - (바꾼 차종마다 .js/.css 둘 다 · `loader.js` · `select.js/css` 를 고쳤으면 그 파일도)
5. 되돌리기: GitHub 에서 이전 커밋으로 revert 후 다시 퍼지

## 데이터·서버
- Supabase 프로젝트 Edge Function: `catalog`(제원·소모품·오일·작업시간) · `labor-search` · `method-docs`(작업 매뉴얼·작업영상) · `known-issues`(트러블노트) · `catalog-prices`(가격표 · 관리자 페이지에서 수정) · `ai-search`
- 데이터·가격 수정은 Supabase 표 / 가격표 관리자 페이지에서 직접 → 페이지 즉시 반영 (페이지 파일 수정 불필요)
- `catalog` 는 2026-12-15 부터 토큰 등급(free · basic · full · S9 회원 로그인)으로 내용을 나눠 보냅니다. 지금 번들(261123_acbat_v4)은 BMW 5시리즈 이전의 19개 번들과 같은 단계라, 무료(public-free) 토큰이면 오일·소모품은 보이고 작업시간·클리닝·고장수리는 비어 보입니다(잠금 카드·회원 로그인 없음). BMW 5시리즈 베타 패치(잠금 카드·구독자 로그인·미리 보기)를 폭스바겐 15개에 옮기는 작업은 별도
