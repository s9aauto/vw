# s9aauto/vw — 폭스바겐 정비제원 페이지 (아임웹 jsDelivr 로더용)

`s9aauto/bmw` · `s9aauto/benz` · `s9aauto/landrover` · `s9aauto/porsche` 와 같은 구조입니다. 아임웹 코드 위젯에는 **로더 2줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
**2026-12-29부터 차종 번들은 생성물입니다.** `s9aauto/bmw` 의 공통 틀(`pages/4series.js`)에서 `tools/build_brand.py vw` 로 만듭니다 — 열람권·구독 잠금·구독자 로그인 같은 회원제 기능이 BMW·벤츠·랜드로버·포르쉐 화면과 똑같이 들어갑니다. 이 저장소의 `pages/<key>.js|css` 를 직접 고치지 마세요(다시 생성하면 덮어씁니다).
반영은 **버전표 방식**입니다: push 한 뒤 Supabase 표 `s9_page_versions`(key `vw`)의 `v`·`ref`·`series` 만 바꾸면 즉시 반영됩니다 (아임웹·퍼지 불필요).

| 폴더 | 내용 |
|---|---|
| `pages/<key>.css` · `pages/<key>.js` | 차종별 번들 15개 (polo · golf · jetta · passat · cc_arteon · phaeton · troc · tiguan · touareg · atlas · id4 · id5 · beetle · scirocco · eos) — **생성물** (`s9aauto/bmw` 의 `tools/build_brand.py vw`). 폭스바겐만의 규칙(DSG·자동 변속기 표기와 배지, 4MOTION 구동방식 판별, 할덱스·소모품 보강, DSG 견적 가격표, 세대별 차명)은 `s9aauto/bmw` 의 `tools/brands/vw.py`, 차종별 값(루트 id·시리즈 키·세대 이미지·실루엣)은 `tools/brands/vw_models.json` |
| `pages/versions.json` | 버전표 예비본 (평소에는 Supabase `s9_page_versions` key `vw` 를 읽음) |
| `pages/loader.js` | 한 페이지 로더 — `?series=` 로 차종 번들 선택, 없으면 차종 선택 화면 |
| `pages/select.css` · `pages/select.js` | 폭스바겐 차종 선택 화면 (기존 vw_select 위젯 디자인·검색·탭·이미지 그대로, 링크만 `?series=`) |
| `tools/` | 2026-12-15~16 분리 때 쓴 스크립트(`split_loader.py` · `make_select.py` · `patch_tier_v5.py` · `purge.html`) — 지금은 쓰지 않음. 예전 번들(원본 261123_acbat_v4)은 커밋 `25e9983` 에 남아 있음 |

## 아임웹 위젯 (페이지 1개 · 주소의 ?series= 로 차종 선택)
```html
<section id="s9-vw-page" data-token="(회원 토큰)"></section>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js"></script>
```
- `s9a.co.kr/vw_select?series=golf` → 골프, `?series=cc_arteon` → CC·아르테온 (`?s=golf` · `?series=vw_golf` · `?series=golf_data` · `?series=cc` · `?series=arteon` · `?series=t-roc` · `?series=id.4` · `#tiguan` 도 인식)
- `?gen=세대코드` 로 처음 보일 세대를 지정할 수 있음 (예: `/vw_select?series=golf&gen=mk7`)
- `?series=` 가 없으면 같은 자리에 **폭스바겐 차종 선택** 화면(`select.css/js`)을 띄움 → 카드를 누르면 `?series=` 가 붙어 열림. 제원 화면의 "폭스바겐 차종 선택" 버튼은 같은 페이지(`?series=` 없이)로 돌아옴
- 차종 카드의 이미지·연식 문구는 `select.js` 의 `vwModels` 에서 고침. 차종을 추가할 때만 `loader.js` 의 SERIES 와 `select.js` 에 한 줄씩 추가
- **회원 토큰은 저장소에 없습니다.** 루트 `<section>` 의 `data-token` 으로 넣습니다. 공개 저장소이므로 토큰·관리자 키는 절대 커밋하지 않습니다.

| key | 루트 id | Supabase series |
|---|---|---|
| polo · golf · jetta · passat · phaeton | `s9-vw-polo-page` … `s9-vw-phaeton-page` | vw_polo … vw_phaeton |
| cc_arteon | `s9-vw-cc-arteon-page` | vw_cc_arteon |
| troc · tiguan · touareg · atlas | `s9-vw-troc-page` … `s9-vw-atlas-page` | vw_troc … vw_atlas |
| id4 · id5 | `s9-vw-id4-page` · `s9-vw-id5-page` | vw_id4 · vw_id5 |
| beetle · scirocco · eos | `s9-vw-beetle-page` … `s9-vw-eos-page` | vw_beetle … vw_eos |

## 회원제 (2026-12-29)
- 로그인하지 않은 방문자: 제원·소모품·오일 용량과 트러블노트 제목·간략 설명은 보이고, 작업시간·클리닝·매뉴얼·가격표·트러블노트 원인/해결은 잠김 → 구독 안내와 구독자 로그인. (예전의 '맛보기 3대'는 없음)
- 정기구독 회원(아임웹 'S9 정기 구독' 그룹): 사이트에 로그인만 하면 전부 열림. 열람권 회원: S9 로그인 후 차종을 열 때 열람권 1건 사용(같은 날 다시 열면 차감 없음, BMW·벤츠·랜드로버·포르쉐와 같은 통장).
- 잠금은 서버가 합니다(`tier.ts` 의 `STRICT_PREFIXES` 에 `vw_`).

## 가격표
- 내장 가격표: 엔진오일·냉각수·에어컨·배터리 + DSG DQ250(광명점 견적 2026-11). 그 밖의 변속기·디퍼런셜·트랜스퍼·할덱스는 가격 미확정이라 '준비중'.
- 'S9 가격표 관리자'(브랜드 vw)에서 고친 가격은, 가격표 서버가 예전 공용 키만 받기 때문에 폭스바겐 페이지(무료 키)에는 아직 내려오지 않습니다 → 지금은 내장 가격표가 보입니다. 가격을 바꿀 때는 `tools/brands/vw.py` 의 `PRICE_TDT` 도 같이 고쳐 다시 생성해야 합니다.

## 수정 → 반영 순서
1. `s9aauto/bmw` 에서 공통 틀(`pages/4series.js`) 또는 폭스바겐 규칙(`tools/brands/vw.py` · `vw_models.json`)을 고침
2. `python3 tools/build_brand.py vw ../vw/pages --tag <판 이름>` → `node tools/test_brand.js vw ../vw/pages --deep`
3. 이 저장소에 커밋·푸시 → 그 커밋 SHA(40자)를 Supabase 표 `s9_page_versions`(key `vw`)의 `ref` 에, 판 이름을 `v`·`series` 에 넣음 — 즉시 반영, 퍼지 불필요 (`pages/versions.json` 과 `loader.js` 내장값은 예비)
4. `loader.js` 자체를 고쳤을 때만 퍼지 한 번: `https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js`
5. 되돌리기: 버전표의 `ref`·`v` 를 이전 값으로 (예전 화면으로는 커밋 `25e9983` — 단, 서버 잠금 뒤에는 무료 정보만 나오고 로그인 화면이 없음)

## 데이터·서버
- Supabase Edge Function: `catalog`(제원·소모품·오일·작업시간) · `labor-search`(고장수리 작업시간 검색) · `labor-summary` · `method-docs`(작업 매뉴얼·작업영상) · `known-issues`(트러블노트) · `catalog-prices`(가격표) · `my-status` · `ai-search` · `page-versions`(버전표)
- 데이터 수정은 Supabase 표에서 직접 → 페이지 즉시 반영 (페이지 파일 수정 불필요)
