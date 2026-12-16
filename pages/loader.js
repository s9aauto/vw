/* S9 폭스바겐 정비제원 — 한 페이지 로더 (2026-12-16 · 20261216b)
   아임웹 페이지 하나(s9a.co.kr/vw_select)에 아래 2줄만 두면, 주소의 ?series= 값으로 차종 번들을 골라 띄웁니다.
     <section id="s9-vw-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js"></script>
   · /vw_select?series=golf  → pages/golf.css + golf.js  (?s=golf · ?series=vw_golf · ?series=golf_data · ?series=cc · ?series=arteon · ?series=t-roc · ?series=id.4 · #tiguan 도 됨)
   · 차종이 없으면 이 페이지 안에 차종 선택 화면(기존 vw_select 디자인 · select.css/select.js)을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · 그래서 /vw_select 페이지의 코드 위젯을 이 2줄로 바꾸면 선택 화면과 15개 차종 제원이 한 페이지에서 동작 (제원 화면의 "폭스바겐 차종 선택" 버튼은 /vw_select 로 돌아옴)
   · ?gen=세대코드 는 번들이 그대로 읽음 (예: /vw_select?series=golf&gen=mk8)
   · 차종 전용 페이지로 쓰려면 <section id="s9-vw-page" data-series-fixed="golf" data-token="…"> 처럼 data-series-fixed 를 두면 주소와 상관없이 그 차종
   · data-token 에는 실제 회원 토큰(bmw_select 위젯과 같은 값)을 넣어야 함 — "(회원 토큰)" 자리표시자가 그대로면 '토큰 미설정' 안내가 뜸
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/loader.js  (번들 파일은 아래 V 를 바꾸면 새 주소(?v=)로 읽어 퍼지 불필요) */
(function(){
  'use strict';
  var CDN = 'https://cdn.jsdelivr.net/gh/s9aauto/vw@main/pages/';
  var V='20261216b';   // 번들을 고칠 때마다 바꾸면 브라우저·CDN이 예전 파일을 붙잡지 않음 (?v=)
  var SERIES = [
    { key:'polo',      name:'Polo 폴로' },
    { key:'golf',      name:'Golf 골프' },
    { key:'jetta',     name:'Jetta 제타' },
    { key:'passat',    name:'Passat 파사트' },
    { key:'cc_arteon', name:'CC · Arteon 아르테온', alias:['cc','arteon','passatcc','ccarteon'] },
    { key:'phaeton',   name:'Phaeton 페이톤' },
    { key:'troc',      name:'T-Roc 티록',          alias:['troc','t-roc','t_roc'] },
    { key:'tiguan',    name:'Tiguan 티구안' },
    { key:'touareg',   name:'Touareg 투아렉' },
    { key:'atlas',     name:'Atlas 아틀라스' },
    { key:'id4',       name:'ID.4',                alias:['id.4','id-4','id_4'] },
    { key:'id5',       name:'ID.5',                alias:['id.5','id-5','id_5'] },
    { key:'beetle',    name:'Beetle 비틀' },
    { key:'scirocco',  name:'Scirocco 시로코' },
    { key:'eos',       name:'Eos 이오스' }
  ];
  var BY = {}, ALIAS = {};   // 차종을 추가하면 여기에 한 줄 + pages/<key>.css|js + select.js 의 vwModels
  SERIES.forEach(function(s){ BY[s.key]=s; ALIAS[s.key.replace(/[^a-z0-9]/g,'')]=s.key; (s.alias||[]).forEach(function(a){ ALIAS[a.replace(/[^a-z0-9]/g,'')]=s.key; }); });
  // 주소에서 차종 키 찾기: ?series=golf · ?s=golf · ?series=vw_golf · ?series=golf_data · ?series=cc_arteon · ?series=cc · ?series=t-roc · ?series=id.4 · #tiguan
  function norm(v){ v=String(v||'').toLowerCase().trim().replace(/^vw[_\-\s]*/,'').replace(/[_\-\s]*(data|page)$/,'').replace(/[^a-z0-9]/g,''); if(!v) return ''; return ALIAS[v]||''; }
  function pick(){
    var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
    var fixed=document.querySelector('[data-series-fixed]');   // 차종 전용 페이지: <section id="s9-vw-page" data-series-fixed="golf" …>
    var cand=[fixed&&fixed.getAttribute('data-series-fixed'), q&&q.get('series'), q&&q.get('s'), q&&q.get('model'), (location.hash||'').replace(/^#/,'')];
    for(var i=0;i<cand.length;i++){ var k=norm(cand[i]); if(k) return k; }
    return '';
  }
  var cs=document.currentScript;
  var root=document.getElementById('s9-vw-page');
  if(!root){ root=document.createElement('section'); root.id='s9-vw-page'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  var key=pick();

  // ── 차종 없음: 차종 선택 화면 (기존 vw_select 위젯 디자인 · pages/select.css + select.js) ──
  if(!key){
    var sl=document.createElement('link'); sl.rel='stylesheet'; sl.href=CDN+'select.css?v='+V; document.head.appendChild(sl);
    var ss=document.createElement('script'); ss.src=CDN+'select.js?v='+V; ss.async=false;
    ss.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">차종 선택 화면을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(ss, cs?cs.nextSibling:null);
    return;
  }

  // ── 차종 번들 불러오기 ──
  root.id='s9-vw-'+key.replace(/_/g,'-')+'-page';   // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', key);
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=CDN+key+'.css?v='+V; document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=CDN+key+'.js?v='+V; sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
})();
