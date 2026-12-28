/* S9 폭스바겐 정비제원 — 한 페이지 로더 (2026-12-16 · 2026-12-29 버전표 방식으로 변경) · s9aauto/bmw · benz · landrover · porsche 의 pages/loader.js 와 같은 방식
   아임웹 페이지 하나(s9a.co.kr/vw_select)에 아래 2줄만 두면, 주소의 ?series= 값으로 차종 번들을 골라 띄웁니다.
     <section id="s9-vw-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js"></script>
   · /vw_select?series=golf → pages/golf.css + golf.js  (?s=golf · ?series=vw_golf · ?series=golf_data · ?series=cc · ?series=arteon · ?series=t-roc · ?series=id.4 · #tiguan 도 됨)
   · 차종이 없으면 이 페이지 안에 차종 선택 화면(select.css/select.js)을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · ?gen=세대코드 는 번들이 그대로 읽음 (예: /vw_select?series=golf&gen=mk7)
   · 차종 전용 페이지에 두려면 <section id="s9-vw-page" data-series-fixed="golf" data-token="…"> 처럼 고정
   [2026-12-29] 차종 파일 반영 순서 (BMW·벤츠·랜드로버·포르쉐와 같음): ① 번들(css/js) 커밋·푸시 → ② 그 커밋 SHA(40자)를 Supabase 표 s9_page_versions(key='vw').data 의 "ref" 에,
     판 이름을 "v"/"series" 에 넣음(SQL update) — 즉시 반영, 퍼지 불필요. (같은 값을 pages/versions.json 과 아래 내장값에도 적어 두면 Supabase 가 안 될 때의 예비가 됨)
     번들은 @<커밋> 주소(영구 캐시)로 받으므로 번들 파일 퍼지가 필요 없고 css/js 가 다른 판으로 섞여 나오지 않음.
     차종 번들은 생성물 — s9aauto/bmw 의 tools/build_brand.py vw 로 만든다 (공통 틀 pages/4series.js · 폭스바겐 규칙 tools/brands/vw.py).
   이 로더 파일 자체를 고쳤을 때만: git push → https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js (한 번만) */
(function(){
  'use strict';
  var CDN = window.S9_VW_CDN || 'https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/';   // 로컬 테스트·버전 고정 시 window.S9_VW_CDN 으로 바꿀 수 있음
  var V='20261229a';   // 버전표를 읽지 못했을 때 쓰는 값 (평소에는 버전표의 v)
  var VS={ 'polo':'20261229a', 'golf':'20261229a', 'jetta':'20261229a', 'passat':'20261229a', 'cc_arteon':'20261229a', 'phaeton':'20261229a', 'troc':'20261229a', 'tiguan':'20261229a', 'touareg':'20261229a', 'atlas':'20261229a', 'id4':'20261229a', 'id5':'20261229a', 'beetle':'20261229a', 'scirocco':'20261229a', 'eos':'20261229a' };
  // 버전표의 ref(커밋 SHA 40자)가 있으면 차종 번들(css/js)과 선택 화면은 @main 이 아니라 그 커밋에서 받음 (jsDelivr 가 영구 캐시 → 퍼지 불필요)
  var REF='641f62641d50716a62b106c8232a7b5fc985f902';   // 버전표를 읽지 못했을 때 쓰는 커밋 (평소에는 버전표의 ref). 비어 있으면 @main
  // 버전표는 Supabase(page-versions, 캐시 없음)에서 먼저 읽고, 안 되면 jsDelivr 의 versions.json, 그것도 안 되면 위 내장값
  var VER_API='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/page-versions?key=vw';
  function base(){ return (REF && !window.S9_VW_CDN) ? ('https://cdn.jsdelivr.net/gh/s9aauto/vw@'+REF+'/pages/') : CDN; }
  var SERIES = [
    { key:'polo', name:'Polo 폴로' },
    { key:'golf', name:'Golf 골프' },
    { key:'jetta', name:'Jetta 제타' },
    { key:'passat', name:'Passat 파사트' },
    { key:'cc_arteon', name:'CC · Arteon 아르테온', alias:['arteon','cc','ccarteon','passatcc'] },
    { key:'phaeton', name:'Phaeton 페이톤' },
    { key:'troc', name:'T-Roc 티록', alias:['t-roc','t_roc','troc'] },
    { key:'tiguan', name:'Tiguan 티구안' },
    { key:'touareg', name:'Touareg 투아렉' },
    { key:'atlas', name:'Atlas 아틀라스' },
    { key:'id4', name:'ID.4', alias:['id-4','id.4','id_4'] },
    { key:'id5', name:'ID.5', alias:['id-5','id.5','id_5'] },
    { key:'beetle', name:'Beetle 비틀' },
    { key:'scirocco', name:'Scirocco 시로코' },
    { key:'eos', name:'Eos 이오스' }
  ];
  var BY = {}, ALIAS = {};   // 차종을 추가하면 여기에 한 줄 + pages/<key>.css|js + select.js 의 vwModels
  SERIES.forEach(function(s){ BY[s.key]=s; ALIAS[s.key.replace(/[^a-z0-9]/g,'')]=s.key; (s.alias||[]).forEach(function(a){ ALIAS[a.replace(/[^a-z0-9]/g,'')]=s.key; }); });
  // 주소에서 차종 키 찾기: ?series=golf · ?s=golf · ?series=vw_golf · ?series=golf_data · ?series=cc_arteon · ?series=cc · ?series=t-roc · ?series=id.4 · #tiguan
  function norm(v){ v=String(v||'').toLowerCase().trim().replace(/^vw[_\-\s]*/,'').replace(/[_\-\s]*(data|page)$/,'').replace(/[^a-z0-9]/g,''); if(!v) return ''; return ALIAS[v]||''; }
  var fixedEl=document.querySelector('[data-series-fixed]');   // 차종 전용 페이지: <section id="s9-vw-page" data-series-fixed="golf" …>
  function pick(){
    var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
    var cand=[fixedEl&&fixedEl.getAttribute('data-series-fixed'), q&&q.get('series'), q&&q.get('s'), q&&q.get('model'), (location.hash||'').replace(/^#/,'')];
    for(var i=0;i<cand.length;i++){ var k=norm(cand[i]); if(k) return k; }
    return '';
  }
  var cs=document.currentScript;
  var root=document.getElementById('s9-vw-page');
  if(!root){ root=document.createElement('section'); root.id='s9-vw-page'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  var key=pick();
  // 제원 화면의 "폭스바겐 차종 선택" 버튼 → 같은 페이지(?series= 없이) = 선택 화면. 차종 전용 페이지(data-series-fixed)에서는 기본 주소(/vw_select)를 그대로 씀
  if(!fixedEl) window.__s9SelectUrl=function(){ return location.pathname; };
  window.__s9SeriesUrl=function(k){ return (fixedEl?'/vw_select':location.pathname)+'?series='+encodeURIComponent(k); };
  window.S9_VW_SERIES=SERIES;

  function start(){
  // ── 차종 없음: 차종 선택 화면 (pages/select.css + select.js) ──
  if(!key){
    var sl=document.createElement('link'); sl.rel='stylesheet'; sl.href=base()+'select.css?v='+V; document.head.appendChild(sl);
    var ss=document.createElement('script'); ss.src=base()+'select.js?v='+V; ss.async=false;
    ss.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">차종 선택 화면을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(ss, cs?cs.nextSibling:null);
    return;
  }

  // ── 차종 번들 불러오기 ──
  root.id='s9-vw-'+key.replace(/_/g,'-')+'-page';   // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', key);
  try{ document.title=document.title.replace(/^(폭스바겐|Volkswagen|VW)[^|·-]*/i,'폭스바겐 '+BY[key].name+' 정비제원'); }catch(e){}
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=base()+key+'.css?v='+(VS[key]||V); document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=base()+key+'.js?v='+(VS[key]||V); sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
  }

  // ── 버전표를 새로 읽은 뒤 시작 (3.5초 안에 못 읽으면 위의 내장값으로 시작) ──
  var began=false;
  function go(j){ if(began) return; began=true;
    try{ if(j&&typeof j==='object'){ if(j.v&&/^[0-9a-z]{6,20}$/i.test(String(j.v))){ V=String(j.v); for(var k0 in VS){ if(Object.prototype.hasOwnProperty.call(VS,k0)) VS[k0]=V; } }   // 버전표를 읽었으면 내장 차종별 값은 버림
      if(j.series&&typeof j.series==='object'){ for(var k in j.series){ if(Object.prototype.hasOwnProperty.call(j.series,k)&&/^[0-9a-z]{6,20}$/i.test(String(j.series[k]))) VS[k]=String(j.series[k]); } }
      if(j.ref&&/^[0-9a-f]{40}$/i.test(String(j.ref))) REF=String(j.ref).toLowerCase(); } }catch(e){}
    start(); }
  try{
    var tm=setTimeout(function(){ go(null); }, 3500);
    function viaCdn(){ return fetch(CDN+'versions.json', {cache:'no-store'}).then(function(r){ return r.ok?r.json():null; }); }
    fetch(VER_API, {cache:'no-store'}).then(function(r){ return r.ok?r.json():null; })
      .then(function(j){ return (j&&j.v)?j:viaCdn(); }, viaCdn)
      .then(function(j){ clearTimeout(tm); go(j); }).catch(function(){ clearTimeout(tm); go(null); });
  }catch(e){ go(null); }
})();
