/* S9 폭스바겐 차종 선택 — 기존 vw_select 위젯(검색·탭·네이비·블루·레드 스트라이프·아임웹 이미지) 그대로, 링크만 같은 페이지의 ?series=<key> 로 (2026-12-15)
   loader.js 가 ?series= 없는 주소에서 select.css 와 함께 불러옴. 단독으로도 됨:
     <section id="s9-vw-page"></section> + select.css + select.js
   원본: vw_select_261215.html → tools/make_select.py · 카드 이미지·연식 문구는 아래 vwModels 에서 고침
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/select.js (+ select.css) */
(function () {
  var host = document.getElementById("s9-vw-page");
  if (!host) { host = document.createElement("section"); host.id = "s9-vw-page"; var cs = document.currentScript; (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(host, cs || null); }
  var sel = document.createElement("section"); sel.id = "s9-vw-model-selector"; sel.innerHTML = "<div class=\"s9-wrap\">\n    <div class=\"s9-head\">\n      <div>\n        <p class=\"s9-eyebrow\"><span class=\"s9-stripe\"></span> VOLKSWAGEN LINEUP</p>\n        <h2 class=\"s9-title\">폭스바겐 차종 선택</h2>\n        <p class=\"s9-sub\">\n          차종을 선택하면 해당 폭스바겐 제원·정보 페이지로 이동합니다.<br>\n          국내 정식 판매 모델 기준이며, 연식은 국내 출시·판매 시점입니다.\n        </p>\n      </div>\n\n      <div class=\"s9-search-box\">\n        <svg class=\"s9-search-ico\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\">\n          <circle cx=\"11\" cy=\"11\" r=\"7\" stroke=\"currentColor\" stroke-width=\"2\"/>\n          <path d=\"M20 20l-3.2-3.2\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        </svg>\n        <input class=\"s9-search\" id=\"s9VwSearch\" type=\"text\" autocomplete=\"off\"\n               aria-label=\"차종 검색\" placeholder=\"차종 검색  예: 골프, Tiguan, ID.4\">\n        <button class=\"s9-clear\" id=\"s9VwClear\" type=\"button\" aria-label=\"검색어 지우기\">✕</button>\n      </div>\n    </div>\n\n    <div class=\"s9-tabs\" id=\"s9VwTabs\">\n      <button class=\"s9-tab active\" data-filter=\"all\">전체 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"car\">세단 · 해치백 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"suv\">SUV <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"id\">전기 / ID. <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"coupe\">쿠페 · 컨버터블 <span class=\"s9-count\"></span></button>\n    </div>\n\n    <div class=\"s9-resultline\" id=\"s9VwResult\"></div>\n\n    <div class=\"s9-grid\" id=\"s9VwGrid\"></div>\n\n    <div class=\"s9-empty\" id=\"s9VwEmpty\">\n      <p>‘<b id=\"s9VwEmptyKw\"></b>’에 대한 검색 결과가 없습니다.</p>\n      <button class=\"s9-reset\" id=\"s9VwReset\" type=\"button\">검색 초기화</button>\n    </div>\n  </div>"; host.innerHTML = ""; host.appendChild(sel);
  var BASE = location.pathname;                                   // 같은 페이지에 ?series= 를 붙여 연다
  function seriesUrl(key) { return BASE + "?series=" + key; }

      /*
        국내 판매 기준 폭스바겐 라인업 (2000 고진모터임포트 수입 ~ 2005 폭스바겐코리아 직판 ~ 현재)

        name  : 카드에 표시되는 모델명
        ko    : 한글 모델명 (검색용, 화면에는 표시되지 않음)
        keys  : 추가 검색어 (섀시코드·별칭 등)
        codes : 국내 판매된 세대의 섀시 코드 (카드 하단 표시)
        year  : 국내 판매 기간 - "현재"가 들어가면 판매 중, 아니면 단종(DISC) 배지
        type  : car(세단·해치백) / suv / id(전기) / coupe(쿠페·컨버터블)
        body  : 이미지 없을 때 쓰는 SVG 실루엣 - hatch / sedan / coupe / suv / roadster / ev / evsuv / beetle / mpv
        image : 아이엠웹에 업로드한 이미지 링크 (비우면 SVG 실루엣 표시)
        key   : loader.js 가 아는 차종 키 (pages/<key>.css|js) — 카드를 누르면 같은 페이지에 ?series=<key> 가 붙어 열림
      */
      const vwModels = [
        /* ---------- 세단 · 해치백 ---------- */
        { name: "Polo",    ko: "폴로",             keys: "6R 6C",                             codes: "6R · 6C",               year: "2011 - 2016", type: "car", body: "hatch", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/c80cfe53c757d.png", key: "polo" },
        { name: "Golf",    ko: "골프 골프GTI 골프R",  keys: "GTI R 1J 1K 5K AU 5G CD 8.5",         codes: "1J · 1K · 5K · AU · CD", year: "2000 - 현재", type: "car", body: "hatch", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/f1cb4eb3a5c2d.png", key: "golf" },
        { name: "Jetta",   ko: "제타",             keys: "A5 A6 A7 1K 1B 16 BU",              codes: "A5 · A6 · A7",          year: "2006 - 2024", type: "car", body: "sedan", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/33217429a08a6.png", key: "jetta" },
        { name: "Passat",  ko: "파사트 파사트GT",    keys: "B5 B6 B7 NMS B8 GT 3B 3C 36 A32 3G", codes: "B5 · B6 · B7 · NMS · B8", year: "2000 - 2022", type: "car", body: "sedan", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/8e260ded50129.png", key: "passat" },
        { name: "CC · Arteon", ko: "씨씨 아테온 파사트CC", keys: "CC Passat CC 357 358 3H 3H7",  codes: "357 · 358 · 3H7",       year: "2008 - 2024", type: "car", body: "coupe", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/35ab92246532f.png", key: "cc_arteon" },  /* CC(2008-2016) + Arteon(2020-2024) 통합 페이지 */
        { name: "Phaeton", ko: "페이톤",           keys: "3D GP0 GP1 GP2 GP3 W12",            codes: "3D · GP0~GP3",          year: "2004 - 2014", type: "car", body: "sedan", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/23207879c35b6.png", key: "phaeton" },

        /* ---------- SUV ---------- */
        { name: "T-Roc",   ko: "티록",             keys: "A1 A11 TRoc",                       codes: "A11",                   year: "2021 - 2024", type: "suv", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/9ef57fbe872fb.png", key: "troc" },
        { name: "Tiguan",  ko: "티구안 티구안올스페이스", keys: "5N AD BW CT Allspace",           codes: "5N · AD · BW",          year: "2008 - 현재", type: "suv", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/074a8d4b88d1d.png", key: "tiguan" },
        { name: "Touareg", ko: "투아렉",           keys: "7L 7P CR",                          codes: "7L · 7P · CR",          year: "2004 - 현재", type: "suv", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/f15859662b063.png", key: "touareg" },
        { name: "Atlas",   ko: "아틀라스",          keys: "CA CA1",                            codes: "CA1",                   year: "2025 - 현재", type: "suv", body: "suv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/a1787adae1f9b.png", key: "atlas" },

        /* ---------- 전기 / ID. ---------- */
        { name: "ID.4",    ko: "아이디4 아이디.4",    keys: "id4 E21 E2X MEB",                   codes: "E21",                   year: "2022 - 현재", type: "id", body: "ev",    image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/1311c54c57178.png", key: "id4" },
        { name: "ID.5",    ko: "아이디5 아이디.5",    keys: "id5 E39 E2X MEB",                   codes: "E39",                   year: "2025 - 현재", type: "id", body: "evsuv", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/b8e74624b4c2e.png", key: "id5" },

        /* ---------- 쿠페 · 컨버터블 ---------- */
        { name: "Beetle",   ko: "비틀 뉴비틀 더비틀",  keys: "9C 1C 1Y 5C New Beetle",            codes: "9C · 5C",               year: "2000 - 2019", type: "coupe", body: "beetle",   image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/23cc90e0e8127.png", key: "beetle" },
        { name: "Scirocco", ko: "시로코",           keys: "13 137 138 R",                      codes: "13",                    year: "2009 - 2016", type: "coupe", body: "coupe",    image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/e3ea5dd4ff0d8.png", key: "scirocco" },
        { name: "Eos",      ko: "이오스",           keys: "1F",                                codes: "1F",                    year: "2007 - 2013", type: "coupe", body: "roadster", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/be5bc1156e930.png", key: "eos" }

        /*
          제외 (국내 정식 미판매): ID.3, ID.7, ID. Buzz, Touran, Sharan, Golf Variant, Polo Mk6(AW), Bora(A4)
          통합: CC + Arteon → 한 카드(cc_arteon_data) / Golf GTI·Golf R → Golf / Tiguan Allspace → Tiguan / Passat NMS·Passat GT → Passat / Beetle Cabriolet → Beetle
          메모: Tiguan 3세대(CT) 국내 출시 대기, Touareg 2026 Final Edition 이후 단종 예정
          확인 필요(연식): Golf·Passat·Beetle 고진 수입 시작(2000), Phaeton·Touareg 국내 도입(2004), Eos(2007-2013), Scirocco(2009-2016), Polo(2011-2016), T-Roc(2021.1 국내 출시 확인, 종료 연도 2024)
        */
      ];

      const grid = sel.querySelector("#s9VwGrid");
      const search = sel.querySelector("#s9VwSearch");
      const clearBtn = sel.querySelector("#s9VwClear");
      const tabs = sel.querySelectorAll("#s9VwTabs .s9-tab");
      const empty = sel.querySelector("#s9VwEmpty");
      const emptyKw = sel.querySelector("#s9VwEmptyKw");
      const resetBtn = sel.querySelector("#s9VwReset");
      const resultLine = sel.querySelector("#s9VwResult");

      let currentFilter = "all";

      function esc(value) {
        return String(value || "")
          .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
      }

      /* 검색 정규화: 공백·점·하이픈 제거 ("id 4", "ID.4", "id-4" 모두 매칭) */
      function norm(value) {
        return String(value || "").toLowerCase().replace(/[\s.\-_·~()]/g, "");
      }

      function isDiscontinued(year) {
        return !/현재|concept|custom/i.test(year);
      }

      function getTypeLabel(type) {
        if (type === "suv") return "SUV";
        if (type === "id") return "EV";
        if (type === "coupe") return "COUPE·CABRIO";
        return "SEDAN·HATCH";
      }

      function carSvg(body) {
        const common = `
          <circle cx="38" cy="66" r="9" fill="#111827"/>
          <circle cx="104" cy="66" r="9" fill="#111827"/>
          <circle cx="38" cy="66" r="4" fill="#ffffff"/>
          <circle cx="104" cy="66" r="4" fill="#ffffff"/>
          <path d="M23 66H13c-3 0-5-2-5-5v-9c0-3 2-5 5-5h8" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
          <path d="M119 47h8c3 0 5 2 5 5v9c0 3-2 5-5 5h-9" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
        `;
        const shapes = {
          suv: `<path d="M18 47c8-16 22-24 43-24h26c17 0 29 8 37 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M24 47h94c8 0 15 7 15 15v4H9v-4c0-8 7-15 15-15z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M51 28v19M84 28v19" stroke="#111827" stroke-width="3"/>`,
          sedan: `<path d="M22 49c10-14 25-21 44-21h14c17 0 29 7 39 21" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M19 49h101c8 0 14 6 14 14v3H8v-3c0-8 5-14 11-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M60 31v18M87 31v18" stroke="#111827" stroke-width="3"/>`,
          coupe: `<path d="M24 51c15-16 33-23 56-21 17 1 31 8 41 21" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 51h103c8 0 14 5 14 12v3H8v-3c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M73 32v19" stroke="#111827" stroke-width="3"/>`,
          hatch: `<path d="M24 48c8-15 21-22 39-22h18c18 0 31 8 39 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h102c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M55 29v19M82 29v19" stroke="#111827" stroke-width="3"/>`,
          roadster: `<path d="M28 52c14-13 27-18 44-18h12c12 0 23 6 34 18" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 52h103c8 0 14 5 14 12v2H8v-2c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M73 36v16" stroke="#111827" stroke-width="3"/>`,
          ev: `<path d="M25 48c9-15 22-22 40-22h16c18 0 31 8 39 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h102c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M68 34l-8 14h10l-5 13 15-19H69l6-8z" fill="#111827"/>`,
          evsuv: `<path d="M20 47c9-16 24-24 45-24h22c17 0 29 8 38 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M24 47h94c8 0 15 7 15 15v4H9v-4c0-8 7-15 15-15z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M68 31l-8 14h10l-5 13 15-19H69l6-8z" fill="#111827"/>`,
          beetle: `<path d="M22 50c6-20 22-31 49-31s43 11 49 31" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M14 50h114c6 0 11 5 11 11v5H8v-5c0-6 3-11 6-11z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M71 20v30" stroke="#111827" stroke-width="3"/>`,
          mpv: `<path d="M20 48c9-16 22-24 42-24h20c18 0 31 8 40 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h103c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M52 28v20M80 28v20" stroke="#111827" stroke-width="3"/>`
        };
        return `<svg viewBox="0 0 142 82" role="img" aria-label="car icon">${shapes[body] || shapes.sedan}${common}</svg>`;
      }

      function renderVehicle(item) {
        if (item.image && item.image.trim() !== "") {
          return `<img class="s9-img" src="${esc(item.image)}" alt="Volkswagen ${esc(item.name)}" loading="lazy" data-body="${esc(item.body)}">`;
        }
        return carSvg(item.body);
      }

      function bindImageFallback() {
        grid.querySelectorAll(".s9-img").forEach(function (img) {
          img.addEventListener("error", function () {
            const body = img.getAttribute("data-body") || "sedan";
            img.parentElement.innerHTML = carSvg(body);
          });
        });
      }

      // 탭별 개수 표시
      function setTabCounts() {
        tabs.forEach(function (tab) {
          const f = tab.getAttribute("data-filter");
          const n = f === "all" ? vwModels.length : vwModels.filter(function (m) { return m.type === f; }).length;
          const span = tab.querySelector(".s9-count");
          if (span) span.textContent = n;
        });
      }

      function matchesKeyword(item, keyword) {
        if (!keyword) return true;
        const hay = [item.name, item.ko, item.keys, item.codes, item.year, item.type, getTypeLabel(item.type)].join(" ");
        return hay.toLowerCase().includes(keyword) || norm(hay).includes(norm(keyword));
      }

      function render() {
        const keyword = search.value.trim().toLowerCase();
        clearBtn.classList.toggle("show", keyword.length > 0);

        const filtered = vwModels.filter(function (item) {
          const matchFilter = currentFilter === "all" || item.type === currentFilter;
          return matchFilter && matchesKeyword(item, keyword);
        });

        grid.innerHTML = filtered.map(function (item, i) {
          const disc = isDiscontinued(item.year);
          return `
            <a class="s9-card" href="${esc(seriesUrl(item.key))}" data-type="${esc(item.type)}" aria-label="폭스바겐 ${esc(item.name)} 정보 보기" style="animation-delay:${Math.min(i * 24, 240)}ms">
              <span class="s9-badge${disc ? " disc" : ""}">${esc(getTypeLabel(item.type))}</span>
              <span class="s9-arrow" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <div class="s9-icon">${renderVehicle(item)}</div>
              <div class="s9-model">${esc(item.name)}</div>
              <div class="s9-year">${esc(item.year)}</div>
              ${item.codes ? `<div class="s9-code">${esc(item.codes)}</div>` : ""}
            </a>`;
        }).join("");

        bindImageFallback();

        const hasResult = filtered.length > 0;
        empty.style.display = hasResult ? "none" : "block";
        if (!hasResult) emptyKw.textContent = search.value.trim() || "(검색어 없음)";

        resultLine.innerHTML = hasResult ? `총 <b>${filtered.length}</b>개 차종` : "";
      }

      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) { t.classList.remove("active"); });
          tab.classList.add("active");
          currentFilter = tab.getAttribute("data-filter");
          render();
        });
      });

      search.addEventListener("input", render);

      clearBtn.addEventListener("click", function () {
        search.value = "";
        search.focus();
        render();
      });

      resetBtn.addEventListener("click", function () {
        search.value = "";
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tabs[0].classList.add("active");
        currentFilter = "all";
        render();
        search.focus();
      });

      setTabCounts();
      render();
    
})();
