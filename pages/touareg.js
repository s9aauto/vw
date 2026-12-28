/* S9 폭스바겐 정비제원 페이지 — touareg (jsDelivr 로더용 · BMW 4series 틀에서 생성 20261229a · s9aauto/bmw tools/build_brand.py)
   아임웹 코드 위젯: <section id="s9-vw-touareg-page" data-token="(회원 토큰)"></section> + 같은 이름의 .css 링크 + 이 파일
   회원 토큰은 이 파일에 없음 — 루트 요소의 data-token(또는 window.S9_MEMBER_TOKEN)에서 읽는다
   이 파일은 생성물 — 고칠 때는 s9aauto/bmw 의 pages/4series.js(공통) · tools/brands/vw.py(브랜드 규칙) · tools/brands/vw_models.json(차종 값)을 고친 뒤 다시 생성 */
(function(){
  var ID="s9-vw-touareg-page"; var root=document.getElementById(ID);
  if(!root){ root=document.createElement('section'); root.id=ID; var cs=document.currentScript; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  root.classList.add('s9-vw-page');
  if(!root.getAttribute('data-s9-ready')){ root.innerHTML="<div class=\"s9-layout\">\n    <aside class=\"s9-sidebar\">\n      <div class=\"s9-side-title\">모델 선택</div>\n      <div class=\"s9-gen-list\" id=\"s9GenList\"></div>\n    </aside>\n\n    <main class=\"s9-main\">\n      <section class=\"s9-hero\">\n        <div>\n          <div class=\"s9-eyebrow\" id=\"s9Eyebrow\">VOLKSWAGEN · TOUAREG · KR</div>\n          <h1 class=\"s9-title\" id=\"s9Title\">VW Touareg</h1>\n          <div class=\"s9-year\" id=\"s9Year\"></div>\n          <div class=\"s9-action-row\" id=\"s9Actions\"></div>\n        </div>\n        <div>\n          <div class=\"s9-car-art\"><img id=\"s9HeroImage\" src=\"https://cdn.imweb.me/upload/S2021110253d18bba1286f/b06d3416013fa.png\" alt=\"VW Touareg\"></div>\n          <div class=\"s9-car-cap\" id=\"s9CarCode\">CR</div>\n          <div class=\"s9-car-cap\" id=\"s9CarModel\" style=\"letter-spacing:.12em\">TOUAREG</div>\n        </div>\n        <div class=\"s9-hero-search\">\n          <h4>통합 검색</h4>\n          <input id=\"s9Keyword\" class=\"s9-hero-input\" type=\"text\" placeholder=\"부품번호 · 부품명 · 작업 · 오일\">\n          <div class=\"s9-hero-flabel\">연료</div>\n          <div class=\"s9-fuel-grid\" id=\"s9FuelGrid\">\n            <button class=\"s9-fuel-btn active\" type=\"button\" data-fuel=\"all\">전체</button>\n          </div>\n          <div class=\"s9-hero-hint\">모델을 선택하면 기본제원·소모품·오일·작업시간·클리닝 정보를 볼 수 있습니다. 품번을 누르면 복사됩니다.</div>\n        </div>\n      </section>\n\n      <section class=\"s9-summary\" id=\"s9Summary\"></section>\n      <div class=\"s9-bar\" id=\"s9Bar\"></div>\n\n      <div class=\"s9-ki-strip s9-hide\" id=\"s9IssueStrip\"></div>\n      <div id=\"s9Browse\" class=\"s9-table-wrap\">\n        <table>\n          <thead><tr>\n            <th>모델</th><th>엔진코드</th><th>배기량</th><th>출력</th><th>연식</th><th>연료</th>\n          </tr></thead>\n          <tbody id=\"s9TableBody\"></tbody>\n        </table>\n      </div>\n\n      <div id=\"s9Detail\" class=\"s9-hide\">\n        <div class=\"s9-tabs\" id=\"s9Tabs\"></div>\n        <div id=\"s9Panels\"></div>\n      </div>\n\n      <div id=\"s9Search\" class=\"s9-hits s9-hide\"></div>\n    </main>\n  </div>\n\n  <!-- [v2] 데이터는 Supabase Edge Function(catalog)에서 로드합니다. 외부 JS/jsDelivr 의존 제거 -->"; root.setAttribute('data-s9-ready','1'); }
  window.__s9Token=function(){ return (root.getAttribute('data-token')||window.S9_MEMBER_TOKEN||'').trim(); };
  if(!window.__s9Token()) console.warn('[S9] 회원 토큰이 없습니다 — <section id="'+ID+'" data-token="…"> 에 넣어 주세요');
})();

  // ── [구독자 전용 키 2026-12-22] 99,000원 정기구독 회원은 따로 로그인하지 않음 ──
  // 아임웹에서 '구독자 그룹만 열리는 페이지'(SUB_PAGE)에 키를 둠. 그 페이지는 그룹 회원에게만 열리고 아니면 로그인 화면으로 넘어가므로,
  // 키를 받아 오면 구독자다. 키는 이 화면이 떠 있는 동안만 기억하고 브라우저에 저장하지 않음. 서버는 키를 등급표(s9_access_tokens)로 확인함.
  (function(){
    if(window.S9Sub) return;
    var SUB_PAGE='/s9_sub', NO='s9_sub_no', key='', p=null;
    function siteIn(){ try{ if(window.IS_GUEST===false) return true; if(window.IS_GUEST===true) return false; return !!document.querySelector('a[href*="logout.cm"]'); }catch(e){ return false; } }
    function recentNo(){ try{ var t=+sessionStorage.getItem(NO)||0; return t>0 && Date.now()-t<600000; }catch(e){ return false; } }
    function setNo(v){ try{ if(v) sessionStorage.setItem(NO,String(Date.now())); else sessionStorage.removeItem(NO); }catch(e){} }
    async function ask(){
      try{
        var res=await fetch(SUB_PAGE,{credentials:'same-origin',cache:'no-store'});
        var path=''; try{ path=new URL(res.url, location.origin).pathname.replace(/\/+$/,''); }catch(e){}
        if(!res.ok || path!==SUB_PAGE) return '';   // 그룹 회원이 아니면 아임웹이 로그인 화면으로 넘김
        var t=await res.text();
        var m=t.match(/id=["']s9-sub-key["'][^>]*\sdata-k=["']([A-Za-z0-9_\-]{24,120})["']/) || t.match(/data-k=["']([A-Za-z0-9_\-]{24,120})["'][^>]*\sid=["']s9-sub-key["']/);
        return m?m[1]:'';
      }catch(e){ return ''; }
    }
    window.S9Sub={
      key: function(){ return key; },
      active: function(){ return !!key; },
      load: function(){   // 화면을 열 때 한 번. 사이트에 로그인한 사람만 확인하고, '구독자 아님'은 10분 동안 다시 묻지 않음
        if(p) return p;
        p=(async function(){ if(!siteIn()||recentNo()) return ''; key=await ask(); setNo(!key); return key; })();
        return p;
      },
      recheck: async function(){ if(!siteIn()) return ''; setNo(false); key=await ask(); setNo(!key); p=Promise.resolve(key); return key; },   // '결제 확인'을 눌렀을 때 다시 확인
      drop: function(){ key=''; setNo(true); p=Promise.resolve(''); }   // 서버가 키를 받아 주지 않을 때
    };
  })();
  // ── [회원 로그인 2026-12-15] S9 회원 계정(아임웹과 같은 이메일, 비밀번호는 따로) ──
  // 로그인하면 이 브라우저가 기억하고, 서버 함수 호출에 session 을 붙여 회원 이용권으로 등급을 받음. 이용권은 관리자 페이지에서 담당자가 줌.
  (function(){
    if(window.S9Member) return;
    var SB='https://sdzcpjogqvhqkrbvzoxx.supabase.co', KEY='sb_publishable_LyJzLPc51UEWHtPtLJqqIg_ugA1D_78', LS='s9_member_session_v1';
    function load(){ try{ return JSON.parse(localStorage.getItem(LS)||'null'); }catch(e){ return null; } }
    function save(x){ try{ if(x) localStorage.setItem(LS, JSON.stringify(x)); else localStorage.removeItem(LS); }catch(e){} }
    function keep(j){ if(!j||!j.access_token) return null; var x={a:j.access_token, r:j.refresh_token, e:Math.floor(Date.now()/1000)+(j.expires_in||3600), m:(j.user&&j.user.email)||''}; save(x); return x; }
    async function auth(path, body){
      var res=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{'Content-Type':'application/json','apikey':KEY},body:JSON.stringify(body)});
      var j={}; try{ j=await res.json(); }catch(e){}
      return {ok:res.ok, j:j, st:res.status};
    }
    var busy=null;
    async function token(){
      var x=load(); if(!x||!x.a) return '';
      if(x.e-60 > Date.now()/1000) return x.a;
      if(!busy) busy=(async function(){ var r=await auth('token?grant_type=refresh_token',{refresh_token:x.r}); busy=null; if(r.ok){ var y=keep(r.j); if(y&&!y.m) { y.m=x.m; save(y); } return y?y.a:''; } save(null); return ''; })();
      return busy;
    }
    window.S9Member={
      token: token,
      email: function(){ var x=load(); return x&&x.m||''; },
      signedIn: function(){ var x=load(); return !!(x&&x.a); },
      mustChange: function(){ try{ return !!load()&&localStorage.getItem('s9_member_mustpw')==='1'; }catch(e){ return false; } },
      login: async function(email,pw){ var r=await auth('token?grant_type=password',{email:String(email||'').trim().toLowerCase(), password:String(pw||'')}); if(r.ok&&keep(r.j)){ try{ if(String(pw)==='1234') localStorage.setItem('s9_member_mustpw','1'); else localStorage.removeItem('s9_member_mustpw'); }catch(e){} return {ok:true}; } return {ok:false, msg:(r.j&&(r.j.error_code==='email_not_confirmed'))?'메일 인증이 아직 안 됐어요. 받은 메일의 링크를 먼저 눌러 주세요.':'아이디(이메일) 또는 비밀번호가 맞지 않아요.'}; },
      setPassword: async function(pw){ var t=await token(); if(!t) return {ok:false,msg:'로그인이 만료됐어요. 다시 로그인해 주세요.'}; var res=await fetch(SB+'/auth/v1/user',{method:'PUT',headers:{'Content-Type':'application/json','apikey':KEY,'Authorization':'Bearer '+t},body:JSON.stringify({password:String(pw||'')})}); var j={}; try{ j=await res.json(); }catch(e){} if(res.ok){ try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} return {ok:true}; } return {ok:false,msg:(j&&j.error_code==='same_password')?'지금 비밀번호와 달라야 해요.':(j&&j.error_code==='weak_password')?'더 어려운 비밀번호로 정해 주세요.':'비밀번호를 바꾸지 못했어요. 잠시 후 다시 해 주세요.'}; },
      // [비밀번호 찾기 2026-12-23] 가입 이메일로 인증번호를 보내고(recover), 번호가 맞으면 로그인 상태가 됨(verifyCode). 그다음 setPassword 로 새 비밀번호를 정함
      recover: async function(email){ var r=await auth('recover',{email:String(email||'').trim().toLowerCase()}); if(r.ok) return {ok:true};
        var c=String((r.j&&(r.j.error_code||r.j.code))||'');
        return {ok:false, code:c, msg:(c==='email_address_not_authorized')?'지금은 이 주소로 메일을 보낼 수 없어요. 카카오톡으로 문의해 주세요.':(r.st===429||/rate_limit/.test(c))?'메일을 너무 자주 요청했어요. 잠시 후 다시 해 주세요.':'메일을 보내지 못했어요. 잠시 후 다시 해 주세요.'}; },
      verifyCode: async function(email,code){ var r=await auth('verify',{type:'recovery', email:String(email||'').trim().toLowerCase(), token:String(code||'').replace(/\D/g,'')}); if(r.ok&&keep(r.j)) return {ok:true}; return {ok:false, msg:'인증번호가 맞지 않거나 시간이 지났어요. 다시 확인하거나 새로 받아 주세요.'}; },
      logout: async function(){ var x=load(); save(null); try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} if(x&&x.a){ try{ await fetch(SB+'/auth/v1/logout',{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+x.a}}); }catch(e){} } }
    };
    // 정비제원 서버 함수 호출에만 로그인 정보를 붙임 (다른 주소는 손대지 않음)
    var FN=/sdzcpjogqvhqkrbvzoxx\.supabase\.co\/functions\/v1\/(catalog|method-docs|known-issues|labor-search|labor-summary|my-status|ai-search)(\?|$)/;   // [261226c] labor-summary(AI 요약 카드) · [261226d] my-status(데이터 현황) 포함
    var of=window.fetch;
    window.fetch=async function(u,o){
      try{
        var url=typeof u==='string'?u:((u&&u.url)||'');
        var sk=(window.S9Sub&&window.S9Sub.key)?window.S9Sub.key():'';
        if(FN.test(url) && o && typeof o.body==='string' && sk){   // 정기구독 회원: 구독자 전용 키로 요청
          var b0=JSON.parse(o.body); if(b0 && typeof b0==='object'){ b0.token=sk; delete b0.session; o=Object.assign({},o,{body:JSON.stringify(b0)}); }
        }
        else if(FN.test(url) && o && typeof o.body==='string' && window.S9Member.signedIn()){
          var t=await token();
          if(t){ var b=JSON.parse(o.body); if(b && typeof b==='object' && !b.session){ b.session=t; o=Object.assign({},o,{body:JSON.stringify(b)}); } }
        }
      }catch(e){}
      return of.apply(this, [u,o]);
    };
  })();
  (function(){
    // [v2] 데이터는 Supabase에서 로드 (내장 DATA/EMBED 제거)
    let DATA = { generations: [], variants: {} };
    const S9_CATALOG = {
      functionUrl: "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/catalog",
      series: "vw_touareg",
      // 회원 전용 페이지(아임웹 구독자 제한)에만 노출되는 접근 토큰.
      // 배포 전 아래 값을 S9_AI_TEST_TOKEN 시크릿과 동일한 값으로 교체하세요.
      token: (window.__s9Token ? window.__s9Token() : "")
    };
    // [폴백] Supabase에 이 시리즈 카탈로그가 아직 없을 때 표시할 내장 데이터 (null이면 미사용). 마이그레이션 완료 후 삭제 가능
    const S9_FALLBACK_DATA = null;
    const S9_FALLBACK_REPAIR = null;   // 내장 고장수리 작업시간(선택)
    // 고성능 모델 판별 — 폭스바겐은 가격·작업시간 분기에 쓰지 않음 (변속기 형식은 오일·용량 탭의 변속기 규격에서 읽음)
    var S9_M_RE = /\b(R32|GTI|GTD)\b/;
    var S9_HYD_PS = {};   // 유압식 파워스티어링 세대가 확정되면 세대 키 추가 → 소모품에 파워스티어링 오일 표시
    function s9IsM(v){ return false; }
    var S9_LABEL = 'Touareg';              // 통합검색 제목 ('VW Golf 통합검색' · 'VW CC·Arteon 통합검색')
    var S9_MODEL_FALLBACK = 'Touareg';  // 세대 제목을 못 읽을 때의 차명
    // 차명은 세대 제목('Golf (Mk7)' → 'Golf')에서 뽑는다 — CC·Arteon, The Beetle·New Beetle 처럼 세대마다 차명이 달라도 맞게 나온다
    function s9GenLabel(g){ var t=String((g&&g.title)||'').replace(/\s*\(.*$/,'').trim(); return t||S9_MODEL_FALLBACK; }
    function s9GenByKey(k){ var gs=(DATA&&DATA.generations)||[]; for(var i=0;i<gs.length;i++){ if(gs[i].generation_key===k) return gs[i]; } return null; }
    function s9CarModel(v){ return (s9GenLabel(s9GenByKey(v&&v.generation_key))+' '+String((v&&v.model_type)||'').trim()).trim(); }   // 'Golf 2.0 TDI' — 제목·수정요청·AI 검색에 쓰는 차량 이름
    function s9Model(mt){ return String(mt||'').trim(); }
    function s9GenTitle(g){ return ('VW '+String((g&&g.title)||'')).trim(); }
    var S9_METHOD_DOCS_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/method-docs"; // 작업 매뉴얼(PDF·양식 문서) 조회
    var S9_MD={};   // variant_key → {loading, items, synonyms, at}
    var S9_LABOR_SEARCH_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-search"; // 고장수리 서버 검색
    var S9_LABOR_SUMMARY_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-summary"; // [261226c] 2층: 검색 결과 AI 요약 카드 (결과 표 안의 값만 정리 · 회원 전용 · 캐시)
    var S9_LABOR_OK=false;
    function s9ApplyLabor(L){
      try{
        if(!L) return false;
        function mapItem(it){ return {job_category:it.category, code:it.code, op_code:it.code, job_name:it.name,
          wt:it.wt, minutes:it.minutes, hours:it.hours, labor_time_h:it.hours,
          related_part_no:'', related_part_category:'', method_url:''}; }
        if(L.common && Array.isArray(L.engines)){
          var gk=(L.generation_key||'');
          var common=(L.common||[]).map(mapItem), n=0;
          function s9MatchEng(v){
            var ec=(v.engine_code||'').toUpperCase();
            var mt=(v.model_type||'').toLowerCase();
            var base=mt.replace('4motion','').replace('r-line','').replace(/\s+/g,' ').trim();
            var eng=null;
            L.engines.forEach(function(e){ if(eng||!e.special)return; if(mt.indexOf(String(e.special).toLowerCase())>=0) eng=e; });
            if(!eng) L.engines.forEach(function(e){ if(!eng&&e.model&&(e.model||'').toLowerCase().replace(/\s+/g,' ').trim()===base) eng=e; });
            if(!eng) L.engines.forEach(function(e){ if(eng||e.special)return; var ek=(e.engine||e.key||'').toUpperCase(); if(ek&&ek.indexOf('_')<0&&ec.indexOf(ek)===0) eng=e; });
            return eng;
          }
          for(var k in DATA.variants){ var v=DATA.variants[k]; if(v.generation_key!==gk) continue;
            if(v._wt) continue;
            var eng=s9MatchEng(v);
            v.labor=(v.labor||[]).concat(eng?(eng.items||[]).map(mapItem):[], common); v._wt=1; n++;
          }
          console.log('[S9] 작업시간 동기화 OK ('+gk+' '+n+'종 · 공통 '+L.common.length+'건)'); return n>0;
        }
        var applied=0;
        for(var k2 in DATA.variants){ if(Array.isArray(L[k2])&&!DATA.variants[k2]._wt){ DATA.variants[k2].labor=(DATA.variants[k2].labor||[]).concat(L[k2]); DATA.variants[k2]._wt=1; applied++; } }
        if(applied){ console.log('[S9] 작업시간 동기화 OK (variant '+applied+'종)'); return true; }
        return false;
      }catch(e){ console.warn('[S9] 작업시간 병합 실패', e); return false; }
    }
    // [v2.2] 레거시 카테고리 정규화 — 1~4시리즈 DB(구 분류명)를 표준 분류명(Series-5 기준)으로 통일 (표준 데이터는 no-op)
    //   소모품 part_category / 작업 job_category(related_part_category 기준) / 오일 system 표기
    function s9NormalizeLegacy(){
      try{
        var CMAP={'에어크리너':'엔진오일','엔진오일필터':'엔진오일','엔진오일':'엔진오일','에어컨필터':'에어컨,히터 필터',
          '브레이크디스크_앞':'프론트 브레이크','브레이크패드_앞':'프론트 브레이크','브레이크센서_앞':'프론트 브레이크',
          '브레이크디스크_뒤':'리어 브레이크','브레이크패드_뒤':'리어 브레이크','브레이크센서_뒤':'리어 브레이크',
          '디퍼런셜오일_뒤':'디퍼런셜','디퍼런셜오일_앞':'디퍼런셜','자동변속기오일':'자동변속기 오일',
          '트랜스퍼박스':'트랜스퍼케이스 오일','트랜스퍼 박스':'트랜스퍼케이스 오일','트랜스퍼오일':'트랜스퍼케이스 오일','트랜스퍼케이스오일':'트랜스퍼케이스 오일'};
        var LMAP={'엔진오일':'엔진오일','엔진오일필터':'엔진오일','에어크리너':'엔진오일','에어컨필터':'에어컨,히터 필터','연료필터':'연료필터',
          '브레이크디스크_앞':'프론트 브레이크','브레이크패드_앞':'프론트 브레이크','브레이크센서_앞':'프론트 브레이크',
          '브레이크디스크_뒤':'리어 브레이크','브레이크패드_뒤':'리어 브레이크','브레이크센서_뒤':'리어 브레이크',
          '디퍼런셜오일_뒤':'리어 디퍼런셜','디퍼런셜오일_앞':'프론트 디퍼런셜','자동변속기오일':'자동변속기',
          '트랜스퍼박스':'트랜스퍼 케이스','트랜스퍼 박스':'트랜스퍼 케이스','트랜스퍼오일':'트랜스퍼 케이스','트랜스퍼케이스오일':'트랜스퍼 케이스'};
        var FMAP={'디퍼런셜오일_뒤':'디퍼런셜 오일 (뒤)','디퍼런셜오일_앞':'디퍼런셜 오일 (앞)','자동변속기오일':'자동변속기 오일',
          '배터리 용량':'배터리 (12V)','감속기 오일_뒤':'감속기 오일 (뒤)','감속기 오일_앞':'감속기 오일 (앞)','수동변속기오일':'수동변속기 오일'};
        for(var k in DATA.variants){ var v=DATA.variants[k];
          // slot 방식 데이터(X1 등): slot → 구 분류명 → 표준 분류명. spec이 '해당없음'인 플레이스홀더 행은 제거, spec은 부품명에 병기
          var SLOT={air:'에어크리너',oilfilter:'엔진오일필터',oil:'엔진오일',cabin:'에어컨필터',fuel:'연료필터',fdisc:'브레이크디스크_앞',fpad:'브레이크패드_앞',fsensor:'브레이크센서_앞',
            rdisc:'브레이크디스크_뒤',rpad:'브레이크패드_뒤',rsensor:'브레이크센서_뒤',fdiff:'디퍼런셜오일_앞',rdiff:'디퍼런셜오일_뒤',transfer:'트랜스퍼박스',brakefluid:'브레이크액',ps:'파워스티어링 오일',coolant:'냉각수'};
          v.consumables=(v.consumables||[]).filter(function(c){ return !(c.slot && /^\s*해당\s*없음/.test(c.spec||'')); });
          // slot/spec 없이 오는 X1형 데이터('디퍼런셜·구동계 유체' 묶음): 부품명으로 표준 분류 추정, 오일·용량 탭이 '해당없음'인 계통의 행은 제거
          var NA=function(re){ return (v.fluids||[]).some(function(f){ return re.test(f.system||'') && ((f.fluid_name||'')==='해당없음' || /미적용|해당없음|없음/.test(f.service_note||'') || parseFloat(f.capacity)===0); }); };
          var naRear=NA(/디퍼런셜.*(뒤|리어)/), naFront=NA(/디퍼런셜.*(앞|프론트)/), naTc=NA(/트랜스퍼/);
          v.consumables=v.consumables.filter(function(c){ if(c.slot) return true; var nm=(c.part_name||'');
            if((c.part_category||'').trim()==='디퍼런셜·구동계 유체'){
              if(/파워\s*스티어링/.test(nm)) return !!S9_HYD_PS[v.generation_key];
              if(/리어\s*디퍼런셜|디퍼런셜.*뒤/.test(nm)) return !naRear;
              if(/프론트\s*디퍼런셜|디퍼런셜.*앞/.test(nm)) return !naFront;
              if(/트랜스퍼/.test(nm)) return !naTc;
            }
            return true; });
          v.consumables.forEach(function(c){ if(c.slot) return; var raw=(c.part_category||'').trim(), nm=(c.part_name||'');
            if(raw==='디퍼런셜·구동계 유체'){
              c.part_category = /디퍼런셜/.test(nm)?'디퍼런셜' : /트랜스퍼/.test(nm)?'트랜스퍼케이스 오일' : /브레이크액/.test(nm)?'브레이크액' : /냉각수/.test(nm)?'냉각수' : /파워\s*스티어링/.test(nm)?'파워스티어링 오일' : raw;
            } else if(raw==='엔진오일'){
              if(/에어컨|마이크로\s*필터|활성탄|실내|캐빈|히터/.test(nm)) c.part_category='에어컨,히터 필터';
              else if(/연료\s*필터/.test(nm)) c.part_category='연료필터';
            } });
          v.consumables.forEach(function(c){
            var raw=(c.part_category||'').trim(); if(c.slot && SLOT[c.slot]) raw=SLOT[c.slot]; c._raw_category=raw;
            if(raw==='기타소모품' && /DTF|Dtf|트랜스퍼/i.test(c.part_name||'')) c.part_category='트랜스퍼케이스 오일';
            else if(CMAP[raw]) c.part_category=CMAP[raw];
            else if(c.slot && SLOT[c.slot]) c.part_category=raw;
            if(c.slot && c.spec && (c.part_name||'').indexOf(c.spec)<0) c.part_name=(c.part_name||'')+' ('+c.spec+')';
            if(c.part_category==='디퍼런셜' && /Hypoid|Axle|하이포이드|액슬/i.test(c.part_name||'') && !/디퍼런셜 오일/.test(c.part_name||'')){
              var g=(c.part_name||'').match(/G\s?\d/i); var front=/앞|front/i.test(raw+' '+(c.part_name||''));
              c.part_name=(front?'프론트':'리어')+' 디퍼런셜 오일'+(g?(' ('+g[0].replace(/\s/,'')+')'):''); }
          });
          (v.labor||[]).forEach(function(l){
            var rpc=(l.related_part_category||'').trim();
            if(LMAP[rpc]){ l.job_category=LMAP[rpc]; l.related_part_category=LMAP[rpc]; }
            else if(rpc && /^(정기점검|소모품교환|오일교환|브레이크)$/.test((l.job_category||'').trim())) l.job_category=rpc;
          });
          (v.fluids||[]).forEach(function(f){ var s=(f.system||'').trim(); if(s==='배터리 용량' && (/kwh/i.test(f.unit||'')||/고전압/.test(f.fluid_name||''))){ f._system_raw=s; f.system='고전압 배터리'; return; } if(FMAP[s]){ f._system_raw=s; f.system=FMAP[s]; } });
        }
      }catch(e){ console.warn('[S9] 레거시 분류 정규화 실패', e); }
    }
    function s9MergeOilLabor(){
      try{
        var re=/에어크리너|에어필터|오일필터|엔진오일\s*스펙/;
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; if(!L.length) continue;
          var out=[], merged=false;
          for(var i=0;i<L.length;i++){ var l=L[i];
            var hit=(l.job_category==='엔진오일') && re.test(l.job_name||'');
            if(hit){ if(!merged){ merged=true;
              out.push({job_category:'엔진오일', code:'', op_code:'', job_name:'엔진오일 교환',
                wt:null, minutes:null, hours:1, labor_time_h:1,
                related_part_category:'엔진오일', related_part_no:'', method_url:''}); } }
            else out.push(l);
          }
          if(merged) v.labor=out;
        }
      }catch(e){ console.warn('[S9] 엔진오일 병합 실패', e); }
    }
    // ── 변속기 표기 · 구동방식 — 오일·용량 탭의 '자동변속기 오일' 행(spec)에서 뽑는다 (작업명 배지 · 기본제원 공용) ──
    function s9TransSpec(v){ var fl=(v&&v.fluids)||[]; for(var i=0;i<fl.length;i++){ if(/변속기/.test(fl[i].system||'')) return (fl[i].spec||''); } return ''; }
    function s9TransTag(v){ var t=s9TransSpec(v); if(!t) return '';
      var code=(t.match(/\b(DQ\d{3}[A-Z0-9-]*|DL\d{3}[A-Z0-9-]*|AL\d{3,4}|AQ\d{3}|0[89][A-Z]\b|09[A-Z]\b)/i)||[''])[0].toUpperCase();
      var n=(t.match(/(\d)\s*(?:단|-?\s?speed)/i)||[])[1]||'';
      var kind=/DSG|DKG|듀얼|Dual/i.test(t)?'DSG':(/수동|Manual/i.test(t)?'수동':(/자동|Auto|Tiptronic|팁트로닉/i.test(t)?'자동':''));
      var wet=/Wet|습식/i.test(t)?' 습식':(/Dry|건식/i.test(t)?' 건식':'');
      return [kind+(n?' '+n+'단':'')+wet, code].filter(Boolean).join(' · ').trim(); }
    // 구동방식: 4MOTION·R32·R 모델명 또는 오일·용량의 트랜스퍼·할덱스·앞 디퍼런셜 행(사륜 모델에만 있음)으로 판별
    function s9IsAwd(v){ var mt=String((v&&v.model_type)||''); if(/4\s*motion|\bR32\b|^R\b|4x4/i.test(mt)) return true;
      var fl=(v&&v.fluids)||[]; for(var i=0;i<fl.length;i++){ if(/트랜스퍼|할덱스|디퍼런셜 오일 \(앞\)/.test(fl[i].system||'')) return true; } return false; }
    function s9DriveLabel(v){ return s9IsAwd(v)?'사륜구동 (4MOTION)':'전륜구동 (FF)'; }
    function s9FixAutoTrans(){
      // 자동변속기 작업명을 짧게('자동변속기 오일 교환') 하고, 변속기 형식(DSG 6단 습식 · DQ250 등)은 배지로. 원래 이름은 툴팁·job_name_full 에 보존. 표준시간은 DB 값 그대로.
      try{
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; var tag=s9TransTag(v);
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='자동변속기 오일' && l.job_category!=='AT') continue;
            var nm=(l.job_name||''); if(nm==='자동변속기 오일 교환') continue;
            l.job_name_full=nm; l.job_name='자동변속기 오일 교환'; l.job_tag=tag||nm.replace(/\s*교환\/점검$/,'');
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 작업명 보정 실패', e); }
    }
    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*([0-9A-Z][0-9A-Z ]{5,}[0-9A-Z])(?![0-9A-Za-z])/); return m?m[1].trim():''; } // G052182A 같은 영문 포함 품번
        function grade(f){ var m=((f.fluid_name||'')+' '+(f.spec||'')).match(/OSP|G\s?[1-5]/i); return m?m[0].replace(/\s/g,''):''; }
        var HYD_PS=S9_HYD_PS; // 유압식 PS 세대만 파워스티어링 오일 포함
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          if(eo && eo.spec){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var at=find(/변속기/); // 자동변속기 오일(DSG·ATF) — 오일·용량 데이터에서 자동 생성
          if(at && at.fluid_name && at.fluid_name!=='-'){ add.push({part_category:'자동변속기 오일', part_name:at.fluid_name+(at.spec?(' · '+at.spec):''), position:null, oem_part_no:pno(at.service_note), aftermarket_part_no:'', buy_url:''}); }
          var hx=find(/할덱스/); // 4MOTION 사륜 커플링(할덱스) 오일
          if(hx && hx.fluid_name){ add.push({part_category:'할덱스 커플링 오일', part_name:hx.fluid_name+(hx.spec?(' · '+hx.spec):''), position:null, oem_part_no:pno(hx.service_note), aftermarket_part_no:'', buy_url:''}); }
          var tc=find(/트랜스퍼/);
          if(tc && tc.fluid_name && tc.fluid_name!=='-' && !/미적용|미확보/.test(tc.service_note||'')){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key]){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일 (CHF 11S)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl){ var cnm=(cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:(cl.spec||''); if(cnm==='부동액/냉각수') cnm=(cl.spec||'');
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기 오일':6,'트랜스퍼케이스 오일':7,'할덱스 커플링 오일':8,'브레이크액':9,'파워스티어링 오일':10,'냉각수':11}; // 문서 표준 순서
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?10:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
    // [v2] Supabase에서 받은 고장수리 작업시간 페이로드를 병합 후 후처리
    function s9PostProcess(repairList){
      (repairList||[]).forEach(function(L){ if(s9ApplyLabor(L)) S9_LABOR_OK=true; });
      s9NormalizeLegacy();       // 레거시 분류명 → 표준 분류명 (반드시 먼저)
      s9MergeOilLabor();
      s9FixAutoTrans();
      s9AddFluidConsumables();
    }
    const FUELKR = {Diesel:'디젤', Petrol:'가솔린', Hybrid:'하이브리드', PHEV:'PHEV', Electric:'전기'};
    // 세대별 대표 이미지 — 비어 있으면 기본 실루엣(S9_PLACEHOLDER_IMG). 바꿀 때는 tools/brands/vw_models.json 의 gens[].img
    const GEN_IMG = {
      'vw_touareg_cr':'https://cdn.imweb.me/upload/S2021110253d18bba1286f/b06d3416013fa.png',
      'vw_touareg_7p':'https://cdn.imweb.me/upload/S2021110253d18bba1286f/29ba3bf45f18e.png',
      'vw_touareg_7l':'https://cdn.imweb.me/upload/S2021110253d18bba1286f/277826c25d519.png'
    };
    const S9_PLACEHOLDER_IMG = "data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%2212%2014%20456%20176%22%20role=%22img%22%3E%3Cdefs%3E%3ClinearGradient%20id=%22b%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%230b5d3b%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23073f2a%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cellipse%20cx=%22240%22%20cy=%22178%22%20rx=%22214%22%20ry=%227%22%20fill=%22%23073f2a%22%20opacity=%22.10%22/%3E%3Cpath%20d=%22M30,136%20L30,104%20Q32,86%2060,81%20L150,70%20L198,32%20Q206,26%20226,26%20L374,26%20Q400,27%20410,46%20L432,90%20Q442,102%20442,118%20L442,136%20L404,136%20A42,42%200%200%200%20320,136%20L160,136%20A42,42%200%200%200%2076,136%20Z%22%20fill=%22url(%23b)%22/%3E%3Cpath%20d=%22M164,72%20L204,40%20Q210,34%20224,34%20L370,34%20Q390,35%20398,50%20L408,72%20Z%22%20fill=%22%23eaf4ee%22/%3E%3Cpath%20d=%22M268,34%20L264,72%22%20stroke=%22%23fff%22%20stroke-width=%225%22%20fill=%22none%22/%3E%3Cpath%20d=%22M346,34%20L350,72%22%20stroke=%22%23fff%22%20stroke-width=%225%22%20fill=%22none%22/%3E%3Cpath%20d=%22M48,98%20L430,98%22%20stroke=%22%23c7a54b%22%20stroke-width=%223%22%20fill=%22none%22%20stroke-linecap=%22round%22/%3E%3Ccircle%20cx=%22118%22%20cy=%22138%22%20r=%2234%22%20fill=%22%23073f2a%22/%3E%3Ccircle%20cx=%22118%22%20cy=%22138%22%20r=%2225%22%20fill=%22%23fff%22%20stroke=%22%23c7a54b%22%20stroke-width=%222.5%22/%3E%3Ccircle%20cx=%22118%22%20cy=%22138%22%20r=%224.5%22%20fill=%22%23073f2a%22/%3E%3Ccircle%20cx=%22362%22%20cy=%22138%22%20r=%2234%22%20fill=%22%23073f2a%22/%3E%3Ccircle%20cx=%22362%22%20cy=%22138%22%20r=%2225%22%20fill=%22%23fff%22%20stroke=%22%23c7a54b%22%20stroke-width=%222.5%22/%3E%3Ccircle%20cx=%22362%22%20cy=%22138%22%20r=%224.5%22%20fill=%22%23073f2a%22/%3E%3C/svg%3E";
    const TABS = [
      {key:'spec',label:'기본제원'},{key:'issues',label:'트러블노트'},{key:'consumables',label:'소모품'},
      {key:'fluids',label:'오일·용량'},{key:'labor',label:'작업시간·매뉴얼'},{key:'videos',label:'작업영상',hide0:true},{key:'cleaning',label:'클리닝'},{key:'status',label:'데이터 현황·내 요청'}
    ];   // [261226d] 작업영상 탭은 영상이 있는 차종에서만 보임(hide0) · '데이터 현황·내 요청' 탭 추가
    const root = document.getElementById('s9-vw-touareg-page');
    const S9_VEHICLE_SELECT_URL = (window.__s9SelectUrl ? window.__s9SelectUrl() : "https://s9a.co.kr/vw_select");
    const $ = id => document.getElementById(id);
    const esc = s => (s==null?'':String(s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const SHOP_SEARCH_URL = "/search?q=";
    const METHOD_URL = "/search?q=";
    // ── [구독 R&D 2026-12-21] 4시리즈만: 구독자 전용 탭 잠금 안내 · 구독 결제 옆 창 · 구독자 로그인 · 결제 확인 ──
    const S9_PAY_URL = 'https://s9a.co.kr/1532/?idx=440';       // 구독 결제 페이지 (5시리즈 화면과 같은 주소)
    const S9_ASK_URL = 'https://pf.kakao.com/_xnmmjxj/chat';    // 카카오톡 문의
    const S9_PAY_CHECK_URL = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/s9-pay';   // 결제 확인 (아임웹 주문 조회 → 이용권)
    const S9_SUB_TABS = {issues:'트러블노트의 원인·해결은 회원 전용이에요', labor:'작업시간 검색은 회원 전용이에요', videos:'작업영상은 회원 전용이에요', cleaning:'클리닝은 회원 전용이에요', mine:'내 질문·검색 기록과 처리 상태는 회원 전용이에요'};
    const S9_SUB_ITEMS = [['issues','트러블노트','차종별로 알려진 문제의 원인과 해결'],['labor','작업시간·매뉴얼','표준 작업시간 검색과 작업 매뉴얼'],['mine','데이터 현황·내 요청','내 질문·0건 검색이 접수되어 등록되는 과정 확인'],['cleaning','클리닝','클리닝 작업 내용과 작업시간']];
    var S9_TIER = null;          // 서버가 알려 준 등급 (free · basic · full). 모르면 잠금으로 봄
    var S9_MEMBER = null;        // 서버가 알려 준 회원 상태 {status:'active'|'no_pass', expires_at}
    var S9_VIEW_MODE = null;     // 'per_variant' = 구독자: 차종을 하나씩 열 때 열람 한도를 셈
    var S9_VIEW = {};            // variant_key → {state:'loading'|'ok'|'confirm'|'over'|'err', msg, bal, reached}
    var S9_CREDIT = null;        // [열람권 2026-12-22] 열람권 회원: {balance, day_used, day_limit, until, days_left, expired} (서버가 알려 준 값)
    function s9CreditSet(cv){ if(cv&&cv.credit) S9_CREDIT={balance:cv.balance|0, day_used:cv.day_used|0, day_limit:cv.day_limit|0,
      until:(typeof cv.valid_until==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(cv.valid_until))?cv.valid_until:'', days_left:(cv.days_left==null?null:(cv.days_left|0)), expired:!!cv.expired}; }
    // [유효기간 2026-12-22] 열람권은 결제 후 30일(그날 밤까지). 날짜는 서버가 알려 준 값만 씀
    function s9UntilText(){ var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec((S9_CREDIT&&S9_CREDIT.until)||''); return m?(m[1]+'.'+m[2]+'.'+m[3]):''; }
    function s9CreditBarHTML(){   // 회원 줄에 붙는 열람권 표시
      if(!S9_CREDIT) return '';
      var u=s9UntilText(), n=S9_CREDIT.balance|0, dl=S9_CREDIT.days_left;
      if(S9_CREDIT.expired) return ' · <b>열람권 유효기간이 지났습니다</b>'+(u?' ('+u+'까지)':'');
      return ' · 열람권 <b>'+n+'건</b>'+((u&&n>0)?' · '+u+'까지'+((dl!=null&&dl>=0&&dl<=7)?(dl===0?' (오늘까지)':' ('+dl+'일 남음)'):''):'');
    }
    function s9SubLocked(){ return S9_TIER!=='basic' && S9_TIER!=='full'; }                 // 구독 등급이 아님
    function s9PerVariant(){ return !s9SubLocked() && S9_VIEW_MODE==='per_variant'; }       // 구독자: 차종을 하나씩 엶
    function s9VarState(v){ var st=v&&S9_VIEW[v.variant_key]; return st?st.state:''; }
    function s9TabLock(key,v){   // '' 열림 · 'sub' 구독 안내 · 'wait' 여는 중 · 'confirm' 열람권 1건 사용 확인 · 'over' 열람권 소진·한도 · 'err' 실패
      if(!S9_SUB_TABS[key]) return '';
      if(s9SubLocked()) return 'sub';
      if(s9PerVariant()){ var st=s9VarState(v); return st==='ok'?'':(st==='over'||st==='err'||st==='confirm')?st:'wait'; }
      return '';
    }
    function s9AskHref(){ return S9_ASK_URL || ('mailto:'+S9_FIX_EMAIL); }
    function s9SubLockHTML(key){
      return '<button type="button" class="s9-sub-lock" data-s9-sub="'+esc(key)+'"><span class="s9-sub-ic">\uD83D\uDD12</span><span class="s9-sub-tx"><b>'+esc(S9_SUB_TABS[key]||'회원 전용이에요')+'</b><small>여기를 누르면 구독 안내 창이 열립니다</small></span><span class="s9-sub-go">구독 안내 보기 \u203A</span></button>';
    }
    function s9SubStateHTML(lk,v){   // 구독자가 차종을 여는 중 · 열람 한도 · 실패
      var vk=(v&&v.variant_key)||'', st=S9_VIEW[vk]||{};
      if(lk==='confirm'){   // [열람권] 차감하기 전에 남은 건수를 보여 주고 한 번 확인받음
        var bal=st.bal|0;
        return '<div class="s9-sub-wrap"><div class="s9-sub-state"><b>열람권 1건을 사용해 이 차종을 엽니다</b><p>남은 열람권 '+bal+'건 \u2192 '+(bal-1)+'건<br>오늘 하루 동안은 다시 보셔도 차감되지 않습니다.'+(s9UntilText()?'<br>열람권 유효기간: '+s9UntilText()+'까지':'')+'</p><button type="button" class="s9-sub-statebtn" data-use-vk="'+esc(vk)+'">1건 사용해 열기</button></div></div>';
      }
      if(lk==='over'){
        if(st.reached==='expired') return '<div class="s9-sub-wrap"><div class="s9-sub-state"><b>열람권 유효기간이 지났어요</b><p>'+(s9UntilText()?s9UntilText()+'까지 쓸 수 있는 열람권이었습니다.<br>':'')+'더 보시려면 열람권을 결제해 주세요.</p><a class="s9-sub-statebtn" href="'+esc(S9_PAY_URL)+'" target="_blank" rel="noopener">열람권 결제하기</a></div></div>';
        if(st.reached==='balance') return '<div class="s9-sub-wrap"><div class="s9-sub-state"><b>열람권을 모두 사용했어요</b><p>더 보시려면 열람권을 결제해 주세요.</p><a class="s9-sub-statebtn" href="'+esc(S9_PAY_URL)+'" target="_blank" rel="noopener">열람권 결제하기</a></div></div>';
        return '<div class="s9-sub-wrap"><div class="s9-sub-state"><b>'+(st.reached==='day'?'오늘 열람 한도를 모두 사용했어요':'열람 한도를 모두 사용했어요')+'</b><p>'+esc(st.msg||'더 이용하시려면 문의해 주세요.')+'</p><a class="s9-sub-statebtn" href="'+esc(s9AskHref())+'" target="_blank" rel="noopener">카카오톡으로 문의하기</a></div></div>';
      }
      if(lk==='err') return '<div class="s9-sub-wrap"><div class="s9-sub-state"><b>이 차종을 열지 못했어요</b><p>잠시 후 다시 눌러 주세요.</p><button type="button" class="s9-sub-statebtn" data-open-vk="'+esc(vk)+'">다시 열기</button></div></div>';
      return '<div class="s9-sub-wrap"><div class="s9-sub-state"><b>이 차종을 여는 중이에요</b><p>잠시만 기다려 주세요.</p></div></div>';
    }
    // 구독자: 차종 하나를 열람 한도 안에서 엶 (5시리즈 화면과 같은 방식)
    async function s9OpenVariant(vk,use){   // use=true: 확인을 받은 뒤 열람권 1건 사용. 없으면 확인만(오늘 이미 연 차종은 바로 열림)
      var v=DATA.variants[vk]; if(!v||!s9PerVariant()) return;
      var st=S9_VIEW[vk]; if(st&&(st.state==='loading'||st.state==='ok')) return;
      S9_VIEW[vk]={state:'loading'};
      try{
        var res=await fetch(S9_CATALOG.functionUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:s9GetToken(),series:S9_CATALOG.series,variant_key:vk,use:!!use})});
        var p=await res.json(); if(!res.ok||p.error) throw new Error(p.error||('HTTP '+res.status));
        var cv=p.view||{}; s9CreditSet(cv);
        if(!cv.ok){ S9_VIEW[vk]=(cv.credit&&cv.need_confirm)?{state:'confirm',bal:cv.balance|0}:{state:'over',msg:cv.message||'',reached:cv.reached||''}; }
        else {
          var fresh=p.data&&p.data.variants&&p.data.variants[vk];
          if(fresh&&!fresh.locked){   // 이 차종만 따로 후처리(고장수리 작업시간 병합 등)
            var all=DATA.variants; DATA.variants={}; DATA.variants[vk]=fresh;
            try{ s9PostProcess(p.repair_labor||[]); } finally { all[vk]=DATA.variants[vk]; DATA.variants=all; }
            index=null;
          }
          S9_VIEW[vk]={state:'ok'};
          delete S9_MD[vk]; s9LoadMethods(DATA.variants[vk]);
          s9LoadIssuesFor(DATA.variants[vk]);
        }
      }catch(err){ console.warn('[S9] 차종 열기 실패', err); S9_VIEW[vk]={state:'err'}; }
      s9MemberBar();
      if(state.view==='detail'&&state.vk===vk) renderDetail();
    }
    async function s9LoadIssuesFor(v){   // 연 차종: 그 세대 트러블노트의 원인·해결을 받아 바꿔 끼움
      try{
        var res=await fetch(S9_ISSUES_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:s9GetToken(),series:S9_CATALOG.series,variant_key:v.variant_key})});
        var p=await res.json(); if(!res.ok||p.error) throw new Error(p.error||('HTTP '+res.status));
        var byId={}; (p.items||[]).forEach(function(it){ if(!it.locked) byId[it.id]=it; });
        S9_ISSUES=S9_ISSUES.map(function(it){ return byId[it.id]||it; });
        index=null; if(state.view==='detail'&&state.vk===v.variant_key) renderDetail();
      }catch(err){ console.warn('[S9] 트러블노트(원인·해결) 로드 실패', err); }
    }
    // ── 구독자 로그인 창 · 비밀번호 바꾸기 · 회원 상태 줄 (5시리즈 화면에서 그대로 가져옴) ──
    function s9MemberBar(){   // 화면 맨 위: 지금 어떤 상태로 보고 있는지
      var M=window.S9Member; if(!M) return;
      var bar=root.querySelector('.s9-mbar');
      if(window.S9Sub&&window.S9Sub.active()&&!s9SubLocked()){   // 정기구독 회원(구독자 전용 키): 로그인 없이 전체 자료
        if(!bar){ bar=document.createElement('div'); bar.className='s9-mbar'; root.insertBefore(bar, root.firstChild); }
        bar.innerHTML='<span class="s9-mbar-tx"><b>정기구독 회원</b> · 전체 자료를 보고 계십니다</span>'; return;
      }
      if(!M.signedIn() && S9_TIER!=='free'){ if(bar) bar.remove(); return; }   // 지금처럼 공용 토큰으로 다 보이는 페이지에는 줄을 띄우지 않음
      if(!bar){ bar=document.createElement('div'); bar.className='s9-mbar'; root.insertBefore(bar, root.firstChild); }
      var h;
      if(!M.signedIn()) h='<span class="s9-mbar-tx"><b>공개 자료</b>를 보고 계십니다 · 구독 회원은 로그인해 주세요</span><button type="button" class="s9-mbar-btn" data-s9-login>구독자 로그인</button>';
      else if(M.mustChange&&M.mustChange()) h='<span class="s9-mbar-tx">'+esc(M.email())+' · 비밀번호를 바꾸시면 구독 자료가 열립니다</span><button type="button" class="s9-mbar-btn" data-s9-pw>비밀번호 바꾸기</button><button type="button" class="s9-mbar-out" data-s9-logout>로그아웃</button>';
      else if(S9_MEMBER&&S9_MEMBER.status==='active'){ var d=S9_MEMBER.expires_at?String(S9_MEMBER.expires_at).slice(0,10):''; h='<span class="s9-mbar-tx"><b>S9 구독자</b> '+esc(M.email())+(d?' · '+esc(d)+'까지':'')+s9CreditBarHTML()+'</span><button type="button" class="s9-mbar-out" data-s9-pw>비밀번호 바꾸기</button><button type="button" class="s9-mbar-out" data-s9-logout>로그아웃</button>'; }
      else h='<span class="s9-mbar-tx">'+esc(M.email())+' · 구독 전입니다</span>'+(S9_PAY_URL?'<a class="s9-mbar-btn" href="'+esc(S9_PAY_URL)+'" target="_blank" rel="noopener">구독 안내</a>':'')+'<button type="button" class="s9-mbar-out" data-s9-logout>로그아웃</button>';
      bar.innerHTML=h;
    }
    function s9PwOpen(){   // 회원이 임시 비밀번호(1234)를 사이트와 같은 비밀번호로 바꾸기
      var must=!!(window.S9Member.mustChange&&window.S9Member.mustChange());
      var w=root.querySelector('.s9-mpw'); if(w){ w.hidden=false; var i=w.querySelector('input'); if(i) i.focus(); return; }
      w=document.createElement('div'); w.className='s9-mlogin s9-mpw';
      w.innerHTML='<form class="s9-mlogin-box" novalidate><b class="s9-mlogin-h">비밀번호 바꾸기</b>'
        +'<p class="s9-mlogin-p">'+(must?'처음 오셨네요. 사이트 로그인과 같은 비밀번호로 바꾸시면 구독 자료가 열립니다.':'사이트 로그인과 같은 비밀번호로 맞춰 두시면 편합니다.')+'</p>'
        +'<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
        +'<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'
        +'<div class="s9-mlogin-err" role="alert"></div>'
        +'<div class="s9-lock-btns"><button type="submit" class="s9-lock-pay">비밀번호 바꾸기</button>'+(must?'':'<button type="button" class="s9-lock-ask" data-s9-close>닫기</button>')+'</div></form>';
      root.appendChild(w);
      var f=w.querySelector('form'), er=w.querySelector('.s9-mlogin-err');
      f.addEventListener('submit', async function(e){
        e.preventDefault(); er.textContent='';
        var p=f.p.value;
        if(p.length<6){ er.textContent='6자 이상으로 정해 주세요.'; return; }
        if(p==='1234'){ er.textContent='임시 비밀번호와 다른 비밀번호로 정해 주세요.'; return; }
        if(p!==f.q.value){ er.textContent='두 번 넣은 비밀번호가 달라요.'; return; }
        var b=f.querySelector('[type=submit]'); b.disabled=true; b.textContent='바꾸는 중...';
        var r=await window.S9Member.setPassword(p);
        if(r.ok){ f.innerHTML='<b class="s9-mlogin-h">비밀번호를 바꿨어요</b><p class="s9-mlogin-p">이제 구독 자료를 보실 수 있습니다. 다음부터는 새 비밀번호로 로그인해 주세요.</p><div class="s9-lock-btns"><button type="button" class="s9-lock-pay" data-s9-reload>확인</button></div>'; return; }
        er.textContent=r.msg; b.disabled=false; b.textContent='비밀번호 바꾸기';
      });
      w.addEventListener('click', function(e){ if(e.target.closest&&e.target.closest('[data-s9-reload]')){ location.reload(); return; } if(must) return; if(e.target.closest&&e.target.closest('[data-s9-close]')) w.hidden=true; });   // [261226] 배경 클릭으로는 닫히지 않음 — '닫기' 버튼으로만
      f.p.focus();
    }
    var s9payRechecked=false;
    async function s9LoginAfterPayCheck(email,pw,b,r){   // [261226] 로그인이 안 되면 결제 확인을 한 번 돌리고(방금 결제 → 열람권·계정 생성) 다시 로그인. 페이지당 한 번만
      if(s9payRechecked) return r; s9payRechecked=true;
      if(b) b.textContent='결제 확인 중...';
      try{ var res=await fetch(S9_PAY_CHECK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'check'})});
        var d=null; try{ d=await res.json(); }catch(e){}
        if(res.ok&&d&&d.ok&&!d.throttled){ if(b) b.textContent='다시 로그인 중...'; var r2=await window.S9Member.login(email,pw); if(r2.ok) return r2; }
      }catch(e){}
      return r;
    }
    function s9LoginOpen(){
      var w=root.querySelector('.s9-mlogin'); if(w){ w.hidden=false; var i=w.querySelector('input'); if(i) i.focus(); return; }
      w=document.createElement('div'); w.className='s9-mlogin';
      w.innerHTML='<form class="s9-mlogin-box" novalidate><b class="s9-mlogin-h">S9 구독자 로그인</b>'
        +'<p class="s9-mlogin-p">사이트에 가입하신 이메일을 넣어 주세요. <b>비밀번호는 사이트 비밀번호와 따로</b>입니다.<br>처음 비밀번호는 가입하신 <b>휴대폰 번호 뒤 네 자리</b>이고, 로그인하면 바로 비밀번호를 바꾸는 창이 나옵니다.<br><small>담당자에게 임시 비밀번호를 안내받으셨으면 그 번호를 넣어 주세요.</small></p>'
        +'<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
        +'<label>비밀번호<input type="password" name="p" autocomplete="current-password" required></label>'
        +'<div class="s9-mlogin-err" role="alert"></div>'
        +'<div class="s9-lock-btns"><button type="submit" class="s9-lock-pay">로그인</button><button type="button" class="s9-lock-ask" data-s9-close>닫기</button></div>'
        +'<p class="s9-mlogin-help">비밀번호가 기억나지 않으면 <button type="button" class="s9-mlogin-link" data-s9-forgot>메일 인증으로 다시 정하기</button> · <a href="'+esc(s9AskHref())+'" target="_blank" rel="noopener">카카오톡 문의</a></p></form>';
      root.appendChild(w);
      var f=w.querySelector('form'), er=w.querySelector('.s9-mlogin-err');
      f.addEventListener('submit', async function(e){
        e.preventDefault(); er.textContent='';
        var b=f.querySelector('[type=submit]'); b.disabled=true; b.textContent='확인 중...';
        var r=await window.S9Member.login(f.e.value, f.p.value);
        if(!r.ok&&/맞지 않아요/.test(r.msg)) r=await s9LoginAfterPayCheck(f.e.value, f.p.value, b, r);   // [261226] 방금 결제한 분이면 결제 확인 뒤 자동으로 다시 로그인
        if(r.ok){ if(window.S9Member.mustChange&&window.S9Member.mustChange()){ w.remove(); s9MemberBar(); s9PwOpen(); return; } location.reload(); return; }
        er.textContent=r.msg+(/맞지 않아요/.test(r.msg)?' 사이트 비밀번호와는 다른 비밀번호예요(처음은 휴대폰 번호 뒤 네 자리). 방금 결제하셨다면 1분 뒤 다시 시도해 주시고, 기억나지 않으면 아래 "메일 인증으로 다시 정하기"를 눌러 주세요.':''); b.disabled=false; b.textContent='로그인';
      });
      w.addEventListener('click', function(e){ if(e.target.closest&&e.target.closest('[data-s9-forgot]')){ var ie=f.querySelector('input[name=e]'); w.hidden=true; s9ResetOpen(ie?ie.value:''); return; } if(e.target.closest&&e.target.closest('[data-s9-close]')) w.hidden=true; });   // [261226] 어두운 배경을 눌러도 닫히지 않음 — '닫기' 버튼으로만 (넣던 아이디·비밀번호가 사라지지 않게)
      f.e.focus();
    }
    function s9ResetOpen(email){   // [비밀번호 찾기 2026-12-23] 메일로 받은 인증번호로 새 비밀번호 정하기
      var old=root.querySelector('.s9-mreset'); if(old) old.remove();
      var w=document.createElement('div'); w.className='s9-mlogin s9-mreset'; root.appendChild(w);
      var M=window.S9Member, addr=String(email||'').trim().toLowerCase(), verified=false, done=false;
      var btns=function(main,sub){ return '<div class="s9-lock-btns"><button type="submit" class="s9-lock-pay">'+main+'</button>'+(sub||'')+'<button type="button" class="s9-lock-ask" data-s9-close>닫기</button></div>'; };
      var help='<p class="s9-mlogin-help">메일이 보이지 않으면 스팸함을 확인해 주세요. 그래도 없으면 <a href="'+esc(s9AskHref())+'" target="_blank" rel="noopener">카카오톡으로 문의</a>해 주세요.</p>';
      function step1(){
        w.innerHTML='<form class="s9-mlogin-box" novalidate data-step="1"><b class="s9-mlogin-h">비밀번호 다시 정하기</b>'
          +'<p class="s9-mlogin-p">구독자 로그인에 쓰는 이메일로 <b>인증번호</b>를 보내 드립니다. 그 번호를 넣으면 새 비밀번호를 정할 수 있습니다.</p>'
          +'<label>아이디(이메일)<input type="email" name="e" autocomplete="username" required></label>'
          +'<div class="s9-mlogin-err" role="alert"></div>'
          +btns('인증번호 메일 받기','<button type="button" class="s9-lock-ask" data-s9-havecode>인증번호를 이미 받았어요</button>')+help+'</form>';
        var f=w.querySelector('form'), er=f.querySelector('.s9-mlogin-err'), ie=f.querySelector('input[name=e]'); ie.value=addr;
        var good=function(){ addr=String(ie.value||'').trim().toLowerCase(); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)){ er.textContent='이메일 주소를 확인해 주세요.'; return false; } return true; };
        f.addEventListener('submit', async function(e){ e.preventDefault(); er.textContent=''; if(!good()) return;
          var b=f.querySelector('[type=submit]'); b.disabled=true; b.textContent='보내는 중...';
          var r=await M.recover(addr);
          if(r.ok){ step2(true); return; }
          er.textContent=r.msg; b.disabled=false; b.textContent='인증번호 메일 받기'; });
        f.querySelector('[data-s9-havecode]').addEventListener('click', function(){ er.textContent=''; if(good()) step2(false); });
        ie.focus();
      }
      function step2(sent){
        w.innerHTML='<form class="s9-mlogin-box" novalidate data-step="2"><b class="s9-mlogin-h">인증번호와 새 비밀번호</b>'
          +'<p class="s9-mlogin-p"><b>'+esc(addr)+'</b> '+(sent?'로 인증번호를 보냈습니다. 구독자 로그인에 등록된 주소가 아니면 메일이 가지 않습니다.':'로 받은 인증번호를 넣어 주세요.')+'</p>'
          +'<label>인증번호 (메일로 받은 숫자)<input type="text" name="c" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required></label>'
          +'<label>새 비밀번호<input type="password" name="p" autocomplete="new-password" required></label>'
          +'<label>한 번 더<input type="password" name="q" autocomplete="new-password" required></label>'
          +'<div class="s9-mlogin-err" role="alert"></div>'
          +btns('비밀번호 바꾸기','<button type="button" class="s9-lock-ask" data-s9-again>인증번호 다시 받기</button>')+help+'</form>';
        var f=w.querySelector('form'), er=f.querySelector('.s9-mlogin-err'), q=function(n){ return f.querySelector('input[name='+n+']'); };
        f.addEventListener('submit', async function(e){ e.preventDefault(); er.textContent='';
          var code=String(q('c').value||'').replace(/\D/g,''), p=q('p').value;
          if(code.length<6){ er.textContent='메일로 받은 인증번호를 넣어 주세요.'; return; }
          if(p.length<6){ er.textContent='새 비밀번호는 6자 이상으로 정해 주세요.'; return; }
          if(p==='1234'){ er.textContent='임시 비밀번호와 다른 비밀번호로 정해 주세요.'; return; }
          if(p!==q('q').value){ er.textContent='두 번 넣은 비밀번호가 달라요.'; return; }
          var b=f.querySelector('[type=submit]'); b.disabled=true; b.textContent='확인 중...';
          if(!verified){ var v=await M.verifyCode(addr, code); if(!v.ok){ er.textContent=v.msg; b.disabled=false; b.textContent='비밀번호 바꾸기'; return; } verified=true; }   // 인증번호는 한 번만 쓸 수 있어, 확인된 뒤에는 다시 묻지 않음
          var r=await M.setPassword(p);
          if(r.ok){ done=true; w.innerHTML='<div class="s9-mlogin-box"><b class="s9-mlogin-h">비밀번호를 바꿨어요</b><p class="s9-mlogin-p">로그인된 상태입니다. 다음부터는 새 비밀번호로 로그인해 주세요.</p><div class="s9-lock-btns"><button type="button" class="s9-lock-pay" data-s9-reload>확인</button></div></div>'; return; }
          er.textContent=r.msg; b.disabled=false; b.textContent='비밀번호 바꾸기'; });
        f.querySelector('[data-s9-again]').addEventListener('click', function(){ if(!verified) step1(); });
        q('c').focus();
      }
      // 바깥을 눌러도 닫히지 않음(넣던 내용이 사라지지 않게). 인증만 하고 비밀번호를 정하지 않은 채 닫으면 로그인 상태를 남기지 않음
      w.addEventListener('click', function(e){ var t=e.target; if(!t.closest) return; if(t.closest('[data-s9-reload]')){ location.reload(); return; }
        if(t.closest('[data-s9-close]')){ if(verified&&!done){ M.logout(); } w.remove(); } });
      step1();
    }
    // ── 구독 안내 옆 창 ──
    var s9subEl=null;
    function s9SubFootHTML(){
      var M=window.S9Member, inn=!!(M&&M.signedIn()), must=!!(inn&&M.mustChange&&M.mustChange()), h='';
      if(must){
        h+='<p class="s9-sub-me">'+esc(M.email())+' · 비밀번호를 바꾸시면 구독 자료가 열립니다.</p>'
          +'<button type="button" class="s9-sub-pay" data-sub-act="pw">비밀번호 바꾸기</button>';
      } else {
        if(inn) h+='<p class="s9-sub-me">'+esc(M.email())+' 계정은 아직 구독 전입니다.</p>';
        h+='<a class="s9-sub-pay" href="'+esc(S9_PAY_URL)+'" target="_blank" rel="noopener">구독 결제하기</a>'
          +'<button type="button" class="s9-sub-ask" data-sub-act="check">결제했어요 · 결제 확인</button>';
        if(!inn) h+='<button type="button" class="s9-sub-ask" data-sub-act="login">구독자 로그인</button>';
      }
      h+='<p class="s9-sub-msg" data-submsg role="status"></p>'
        +'<p class="s9-sub-links"><a href="'+esc(s9AskHref())+'" target="_blank" rel="noopener">카카오톡으로 문의하기</a>'+(inn?'<button type="button" data-sub-act="logout">로그아웃</button>':'')+'</p>'
        +'<p class="s9-sub-note">결제가 확인되면 사이트 가입 이메일로 로그인해 보실 수 있습니다.</p>';
      return h;
    }
    function s9SubEnsure(){ if(s9subEl) return s9subEl;
      s9subEl=document.createElement('div'); s9subEl.className='s9-sub-ov';
      s9subEl.innerHTML='<aside class="s9-sub-drawer" role="dialog" aria-modal="true" aria-label="S9 구독 안내">'
        +'<div class="s9-sub-head"><span class="s9-sub-eyebrow">S9 MEMBERSHIP</span><button type="button" class="s9-sub-x" data-subx="1" aria-label="닫기">\u00d7</button></div>'
        +'<div class="s9-sub-body"><h3 class="s9-sub-ttl" data-subttl></h3><p class="s9-sub-lead">S9 구독 회원이 되시면 아래 자료를 보실 수 있습니다.</p>'
        +'<ul class="s9-sub-list">'+S9_SUB_ITEMS.map(function(it){ return '<li data-subitem="'+it[0]+'"><b>'+esc(it[1])+'</b><span>'+esc(it[2])+'</span></li>'; }).join('')+'</ul></div>'
        +'<div class="s9-sub-foot" data-subfoot></div></aside>';
      s9subEl.addEventListener('click',function(e){ var t=e.target; if(t===s9subEl||(t.getAttribute&&t.getAttribute('data-subx'))){ s9SubClose(); return; }
        var a=t.closest&&t.closest('[data-sub-act]'); if(!a) return; e.preventDefault(); var act=a.getAttribute('data-sub-act');
        if(act==='login'){ s9SubClose(); s9LoginOpen(); }
        else if(act==='pw'){ s9SubClose(); s9PwOpen(); }
        else if(act==='logout'){ window.S9Member.logout().then(function(){ location.reload(); }); }
        else if(act==='check'){ s9PayCheck(a); } });
      document.addEventListener('keydown',function(e){ if((e.key==='Escape'||e.key==='Esc')&&s9subEl.classList.contains('on')) s9SubClose(); });
      document.body.appendChild(s9subEl); return s9subEl; }
    function s9SubOpen(key){ var el=s9SubEnsure();
      el.querySelector('[data-subttl]').textContent=S9_SUB_TABS[key]||'구독자 전용 자료입니다';
      el.querySelectorAll('[data-subitem]').forEach(function(li){ li.classList.toggle('on', li.getAttribute('data-subitem')===key); });
      el.querySelector('[data-subfoot]').innerHTML=s9SubFootHTML();
      el.classList.add('on'); document.body.classList.add('s9-pm-open');
      setTimeout(function(){ el.classList.add('in'); var x=el.querySelector('.s9-sub-pay'); if(x&&x.focus) try{ x.focus({preventScroll:true}); }catch(e){} },20); }
    function s9SubClose(){ if(!s9subEl) return; s9subEl.classList.remove('in'); document.body.classList.remove('s9-pm-open');
      setTimeout(function(){ if(!s9subEl.classList.contains('in')) s9subEl.classList.remove('on'); },230); }
    // 결제 확인: 서버가 아임웹 주문을 조회해, 결제가 확인된 주문의 계정에 이용권을 줌. 누구의 결제인지는 화면에 알려 주지 않음
    var s9payBusy=false;
    async function s9PayCheck(btn){
      if(s9payBusy) return; s9payBusy=true;
      var msg=s9subEl&&s9subEl.querySelector('[data-submsg]'), old=btn?btn.textContent:'';
      function say(t){ if(msg) msg.textContent=t; }
      if(btn){ btn.disabled=true; btn.textContent='결제를 확인하는 중...'; } say('');
      try{
        if(window.S9Sub&&window.S9Sub.recheck){ var sk2=''; try{ sk2=await window.S9Sub.recheck(); }catch(e){}
          if(sk2){ say('정기구독이 확인됐습니다. 화면을 새로 불러옵니다...'); setTimeout(function(){ location.reload(); },1200); if(btn){ btn.disabled=false; btn.textContent=old; } s9payBusy=false; return; } }
        var res=await fetch(S9_PAY_CHECK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'check'})});
        var d=null; try{ d=await res.json(); }catch(e){}
        if(!res.ok||!d||d.error||d.ready===false) say('결제 자동 확인은 준비 중입니다. 담당자가 결제를 확인한 뒤 열어 드립니다.');
        else if(window.S9Member&&window.S9Member.signedIn()){ say('결제 내역을 확인했습니다. 화면을 새로 불러옵니다...'); setTimeout(function(){ location.reload(); },1200); }
        else say('결제 내역을 확인했습니다. 결제가 확인된 계정은 사이트 가입 이메일로 로그인하실 수 있습니다.');
      }catch(e){ say('지금은 확인하지 못했어요. 잠시 후 다시 눌러 주세요.'); }
      if(btn){ btn.disabled=false; btn.textContent=old; } s9payBusy=false;
    }
    root.addEventListener('click',function(e){ var c=function(sel){ return e.target&&e.target.closest&&e.target.closest(sel); }, x;
      if((x=c('[data-s9-sub]'))){ e.preventDefault(); e.stopPropagation(); s9SubOpen(x.getAttribute('data-s9-sub')); return; }
      if((x=c('[data-use-vk]'))){ e.preventDefault(); e.stopPropagation(); if(x.disabled) return; x.disabled=true; x.textContent='여는 중...'; s9OpenVariant(x.getAttribute('data-use-vk'),true); return; }
      if((x=c('[data-open-vk]'))){ e.preventDefault(); e.stopPropagation(); var k=x.getAttribute('data-open-vk'); delete S9_VIEW[k]; s9OpenVariant(k); return; }
      if((x=c('.s9-fnote-t'))){ x.classList.toggle('open'); return; }   // [261226b] 오일·용량 비고: 2줄까지만 보이고, 누르면 전체
      if((x=c('[data-aisum-pick]'))){ e.preventDefault(); s9SumGo(x.getAttribute('data-pn'), x.getAttribute('data-ph')); return; }   // [261226c] AI 요약 추천 행으로 이동
      if(c('[data-aisum-ask]')){ e.preventDefault(); s9AskAiAboutLabor(); return; }
      if(c('[data-st-reload]')){ e.preventDefault(); var sv=DATA.variants[state.vk]; if(sv) s9StatusLoad(sv,true); return; }   // [261226d]
      if(c('[data-contrib-send]')){ e.preventDefault(); var cv=DATA.variants[state.vk]; if(cv) s9ContribSend(cv); return; }   // [261227] 직접 등록 제안
      if(c('[data-s9-login]')){ e.preventDefault(); s9LoginOpen(); return; }
      if(c('[data-s9-pw]')){ e.preventDefault(); s9PwOpen(); return; }
      if(c('[data-s9-logout]')){ e.preventDefault(); window.S9Member.logout().then(function(){ location.reload(); }); return; } });
    // ── 오일·용량 "수정요청" 수신 설정 ──  URL이 있으면 URL 우선(쿼리로 차량/항목 전달), 없으면 이메일(mailto)
    const S9_FIX_URL   = "";                 // 예: "https://s9academy.imweb.me/inquiry"
    const S9_FIX_EMAIL = "bae6461@naver.com";   // 수신 이메일
    // ── 오일·용량 "수정요청" → 구글폼 연동 ──  폼 제작 후 "미리채우기 링크"에서 주소·entry ID 입력
    const S9_GFORM_URL = "";        // 예: https://docs.google.com/forms/d/e/1FAIpQLSxxxx/viewform
    const S9_GFORM_ENTRY = {        // 자동입력 4개 질문의 entry ID (예: "entry.123456")
      car:    "",   // Q1 차량(자동입력)
      vkey:   "",   // Q2 차량 코드(자동입력)
      system: "",   // Q3 수정 대상 항목(자동입력)
      current:""    // Q4 현재 등록된 값(자동입력)
    };
    // ── 오일·케미컬 가격표 (광명점/광주점), 2026-06-16 기준 ──
    var S9_PRICE = {
      engine:{ grades:['프리미엄 합성유','권장 규격 합성유','합성유','기본'],
        gm:{3:[176000,139000,108000,86000],4:[219000,169000,127000,98000],5:[261000,198000,147000,110000],6:[303000,228000,167000,123000],7:[346000,258000,186000,135000],8:[388000,288000,206000,147000],9:[431000,318000,226000,160000],10:[473000,348000,245000,172000],11:[515000,378000,265000,184000],12:[558000,408000,285000,197000]},
        gj:{3:[152000,123000,95000,84000],4:[188000,149000,112000,97000],5:[224000,175000,129000,110000],6:[260000,202000,146000,124000],7:[296000,228000,163000,137000],8:[332000,254000,180000,150000],9:[368000,280000,197000,163000],10:[404000,306000,214000,176000],11:[440000,332000,231000,190000],12:[476000,359000,248000,203000]} },
      coolant:{ items:[['진공순환식 냉각수 교환작업',55000],['프리미엄 냉각수 8L',96000]], total:166100 },
      trans:[],   // 토크컨버터 AT·DQ200·DQ381·DQ500 가격 미확정 — 확정되면 dsg 와 같은 형식으로 추가
      // DSG 오일 교환 — 광명점 견적서 기준 (2026-11) · 공급가 + 부가세 10% = 합계 (견적서 합계 410,850원과 동일)
      dsg:{
        DQ250:{ label:'DQ250 · 6단 습식 듀얼클러치', time:1.5, vat:0.1, basis:'광명점 견적 기준', date:'2026-11', branch:{gm:true, gj:false},
          lines:[
            {kind:'part',  no:'02E305051C', name:'DSG 습식 6단 필터키트 (미션필터)', qty:1, unit:25000},
            {kind:'labor', name:'DSG 습식 필터 교환', price:50000},
            {kind:'part',  no:'G052182A2',  name:'DSG 습식 6단 미션플루이드 FFL2', qty:6, unit:25000, uom:'L'},
            {kind:'labor', no:'S9DSG6', name:'DSG 습식 6단 미션오일 교환 (필터·레벨링)', time:1.5, price:148500} ] }
      },
      diff:{ oils:{G1:46000,G2:46000,G3:55000,G4:99000,G5:46000,OSP:45000}, front:60000, rear:50000, vat:1.1 },   // 폭스바겐 화면에서는 쓰지 않음(디퍼런셜·트랜스퍼·할덱스 가격 미확정 → 준비중)
      transfer:{ oil:45000, labor:70000, total:126500 },
      ac:{ '1234yf':35000, 'R134a':10000, equip:30000 },
      battery:{ all:[
        ['AGM60',190000,200000],['AGM70',205000,219000],['AGM80',225000,242000],['AGM95',266000,290000],['AGM105',320000,351000],
        ['GB450LS',74000,115000],['54459',77000,118000],['56219',93000,138000],['57820',100000,146000],['59042',120000,170000],
        ['60044',142000,197000],['95R',126000,178000],['64-114',132000,185000],['GB40AL',66000,105000],['GB40R',66000,105000],
        ['GB50L',78000,119000],['GB60R',93000,138000],['GB60AL',93000,138000],['GB80 L/R',100000,146000],['GB90 L/R',107000,155000],
        ['GB100 L/R',120000,170000],['GB120 L/R',157000,215000],['GB150 L',167000,227000],['GB170 L',187000,251000],['GB200 L',216000,286000] ] }
    };

    // ── [2026-11-24] 가격표 서버 연동: catalog-prices(브랜드 vw) — 'S9 가격표 관리자'에서 저장하면 새로고침 시 반영. 서버 미등록·실패 시 위 내장 가격표(2026-06-16) 사용 ──
    var S9_PRICE_BUILTIN = JSON.parse(JSON.stringify(S9_PRICE));
    var S9_PRICE_META = { brand:'vw', version:0, updated_at:'', note:'', source:'builtin' };
    var S9_PRICES_URL = S9_CATALOG.functionUrl.replace(/\/catalog\/?$/, '/catalog-prices');
    function s9PriceNum(v){ if(v==null||v==='') return 0; var n=Number(String(v).replace(/[^0-9.\-]/g,'')); return isFinite(n)?n:0; }
    function s9NormPrices(d){
      var B=S9_PRICE_BUILTIN; d=(d&&typeof d==='object')?d:{};
      ['engine','coolant','trans','diff','transfer','ac','battery'].forEach(function(k){ if(d[k]==null) d[k]=JSON.parse(JSON.stringify(B[k])); });
      if(!d.dsg||typeof d.dsg!=='object'||Array.isArray(d.dsg)) d.dsg={};
      var LIT=[3,4,5,6,7,8,9,10,11,12];
      if(!Array.isArray(d.engine.grades)||!d.engine.grades.length) d.engine.grades=B.engine.grades.slice();
      ['gm','gj'].forEach(function(b){ if(!d.engine[b]) d.engine[b]={}; LIT.forEach(function(L){ var a=d.engine[b][L]; if(!Array.isArray(a)) a=((B.engine[b]&&B.engine[b][L])||[]).slice(); while(a.length<d.engine.grades.length) a.push(0); d.engine[b][L]=a.slice(0,d.engine.grades.length); }); });
      if(!Array.isArray(d.coolant.items)) d.coolant.items=[]; if(d.coolant.vat==null) d.coolant.vat=0.1;
      d.coolant.total=Math.round(d.coolant.items.reduce(function(s,it){ return s+s9PriceNum(it[1]); },0)*(1+s9PriceNum(d.coolant.vat)));
      if(!Array.isArray(d.trans)) d.trans=[];
      Object.keys(d.dsg).forEach(function(c){ var it=d.dsg[c]; if(!it||typeof it!=='object'){ delete d.dsg[c]; return; } if(!Array.isArray(it.lines)) it.lines=[]; if(!it.branch) it.branch={gm:true,gj:false}; if(it.vat==null) it.vat=0.1; });
      if(d.diff){ if(!d.diff.oils) d.diff.oils={}; if(d.diff.vat==null) d.diff.vat=1.1; }
      if(d.transfer) d.transfer.total=Math.round((s9PriceNum(d.transfer.oil)+s9PriceNum(d.transfer.labor))*1.1);
      if(!Array.isArray(d.battery.all)) d.battery.all=[];
      return d;
    }
    function s9LoadPrices(){
      return fetch(S9_PRICES_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({token:s9GetToken(), brand:S9_PRICE_META.brand})})
        .then(function(r){ return r.json().then(function(p){ return {ok:r.ok, p:p}; }); })
        .then(function(x){ var p=x.p||{}; if(!x.ok||p.error||!p.data) return false;
          S9_PRICE=s9NormPrices(p.data); S9_PRICE_META.version=p.version||0; S9_PRICE_META.updated_at=p.updated_at||''; S9_PRICE_META.note=p.note||''; S9_PRICE_META.source='server';
          console.log('[S9] 가격표 서버본 v'+S9_PRICE_META.version+' 적용'); return true; })
        .catch(function(e){ console.warn('[S9] 가격표 서버 로드 실패 — 내장 가격표 사용', e); return false; });
    }
    function s9PricesReady(p){ return Promise.race([p, new Promise(function(r){ setTimeout(function(){ r(false); }, 4000); })]).catch(function(){ return false; }); }
    // 변속기 → 관리자 페이지에서 등록한 견적 가격표(dsg). 스펙의 변속기 코드(GA8HP51Z·GA8HP60MH…) 전체 → 접두어(5자 이상) → 계열 키(ZF8HP·M-ZF8HP·M-DCT·ZF6HP·Aisin8) 순으로 찾는다
    function s9DsgFor(fam, specText){
      var D=(S9_PRICE&&S9_PRICE.dsg)||{}; var keys=Object.keys(D); if(!keys.length) return null;
      var norm=function(s){ return String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,''); };
      var map={}; keys.forEach(function(k){ map[norm(k)]=k; });
      var cands=[]; var txt=String(specText||'').toUpperCase().replace(/\s+(X?MH)\b/g,'$1');
      (txt.split(/[^A-Z0-9]+/)).forEach(function(t){ if(t.length<4||!/[A-Z]/.test(t)||!/\d/.test(t)) return; for(var L=t.length; L>=5; L--) cands.push(t.slice(0,L)); });
      if(fam) cands.push(norm(fam));
      for(var i=0;i<cands.length;i++){ var k=map[cands[i]]; if(k && D[k] && (D[k].lines||[]).length) return {code:k, item:D[k]}; }
      return null;
    }
    function s9EstTotals(d){ var ps=0, ls=0; (d.lines||[]).forEach(function(l){ if(l.kind==='part') ps+=s9PriceNum(l.qty==null?1:l.qty)*s9PriceNum(l.unit); else ls+=s9PriceNum(l.price); }); var sup=ps+ls, vat=Math.round(sup*s9PriceNum(d.vat==null?0.1:d.vat)); return {parts:ps,labor:ls,supply:sup,vat:vat,total:sup+vat}; }
    function s9EstHTML(d){ var T=s9EstTotals(d); function w(n){ return Number(n).toLocaleString('ko-KR'); }
      var rows=(d.lines||[]).map(function(l){ var nm=''; if(l.no) nm+='<span class="s9-est-no">'+esc(l.no)+'</span>';
        nm+='<span class="s9-est-nm">'+esc(l.name)+(l.time?'<span class="s9-est-time">'+esc(l.time)+'h</span>':'')+'</span>';
        if(l.kind==='part'){ var q=(l.qty==null?1:l.qty); nm+='<span class="s9-est-q">'+esc(q)+(l.uom?esc(l.uom):'개')+' × '+w(s9PriceNum(l.unit))+'원</span>'; return '<tr><td>'+nm+'</td><td>'+w(s9PriceNum(q)*s9PriceNum(l.unit))+'</td><td class="dash">–</td></tr>'; }
        return '<tr><td>'+nm+'</td><td class="dash">–</td><td>'+w(s9PriceNum(l.price))+'</td></tr>'; }).join('');
      return '<div class="s9-est"><div class="s9-est-sum"><div><span class="s9-est-k">합계 금액</span><span class="s9-est-k2">부품 + 공임 · VAT 포함</span></div><div class="s9-est-sum-v">'+w(T.total)+'<small>원</small></div></div>'
        +'<table class="s9-est-tbl"><colgroup><col class="c1"><col class="c2"><col class="c3"></colgroup><thead><tr><th>작업내용</th><th>부품액</th><th>공임액</th></tr></thead><tbody>'+rows+'</tbody>'
        +'<tfoot><tr class="s9-est-sub"><td>소계</td><td>'+w(T.parts)+'</td><td>'+w(T.labor)+'</td></tr><tr><td>공급가액</td><td colspan="2">'+w(T.supply)+'</td></tr><tr><td>부가세 ('+Math.round(s9PriceNum(d.vat==null?0.1:d.vat)*100)+'%)</td><td colspan="2">'+w(T.vat)+'</td></tr><tr class="s9-est-tot"><td>합계</td><td colspan="2">'+w(T.total)+'원</td></tr></tfoot></table>'
        +'<div class="s9-est-foot"><span class="s9-est-tag">'+esc(d.basis||'광명점 견적 기준')+'</span><span>'+esc(d.date||'')+'</span>'+(d.time?'<span>· 표준 작업시간 '+esc(d.time)+'h</span>':'')+'</div></div>'; }

    let state = {gen:null, vk:null, tab:'spec', fuel:'all', view:'browse'};  // gen은 데이터 로드 후 설정
    let index = null;

    const genOf = k => DATA.generations.find(g=>g.generation_key===k) || DATA.generations[0];
    const variantsOf = k => Object.values(DATA.variants).filter(v=>v.generation_key===k)
        .sort((a,b)=>(a.fuel||'').localeCompare(b.fuel||'') || (a.model_type||'').localeCompare(b.model_type||''));
    const heroImgFor = k => GEN_IMG[k] || S9_PLACEHOLDER_IMG;

    function renderGens(){
      $('s9GenList').innerHTML = DATA.generations.map(g=>{
        const yr = (g.title.match(/\((.*)\)/)||[])[1] ? g.year_label : g.year_label;
        return `<button class="s9-gen-btn ${g.generation_key===state.gen?'active':''}" data-g="${g.generation_key}">
          <span class="s9-gen-code">${esc(g.codes)}</span>
          <span class="s9-gen-name">${esc(s9GenLabel(g))} <span class="yr">(${esc(g.year_label)})</span></span>
          <span class="s9-gen-body">${esc(g.body_type)}</span>
        </button>`;}).join('');
      $('s9GenList').querySelectorAll('.s9-gen-btn').forEach(b=>b.onclick=()=>{
        state.gen=b.dataset.g; state.vk=null; state.view='browse';
        $('s9Keyword').value=''; render();
      });
    }

    function renderHero(){
      const g = genOf(state.gen);
      let imgGen = state.gen;
      if(state.view==='detail' && state.vk){ imgGen = DATA.variants[state.vk].generation_key; }
      var heroEl=$('s9HeroImage'), heroSrc=heroImgFor(imgGen); heroEl.src=heroSrc||''; heroEl.style.display=heroSrc?'':'none';
      const codeEl=$('s9CarCode'); if(codeEl) codeEl.textContent = (genOf(imgGen).codes.split(' / ')[0]||'');
      const capEl=$('s9CarModel'); if(capEl) capEl.textContent = s9GenLabel(genOf(imgGen)).toUpperCase();
      $('s9Title').classList.toggle('s9-long', state.view==='detail' && !!state.vk && (DATA.variants[state.vk].model_type||'').length>14);   // 긴 모델명은 제목 축소 (벤츠 페이지 1109판)
      if(state.view==='detail' && state.vk){
        const v = DATA.variants[state.vk];
        $('s9Eyebrow').textContent = `VOLKSWAGEN · ${esc(s9GenLabel(g).toUpperCase())} ${esc(g.codes)} · KR`;
        $('s9Title').textContent = `VW ${s9CarModel(v)}`;
        $('s9Year').textContent = [esc(v.engine_code), (esc(v.model_year)||g.year_label)].filter(Boolean).join(' · ');
        $('s9Actions').innerHTML = '<button type="button" class="s9-action-btn s9-back" id="s9BackBtn">← 목록으로</button>' + ' <a class="s9-action-btn" href="' + esc(S9_VEHICLE_SELECT_URL) + '">폭스바겐 차종 선택</a>';
        $('s9BackBtn').onclick=()=>{state.view='browse';state.vk=null;render();};
      } else {
        $('s9Eyebrow').textContent = 'VOLKSWAGEN · '+(state.view==='search' ? S9_LABEL : s9GenLabel(g)).toUpperCase()+' · KR';
        $('s9Title').textContent = state.view==='search' ? ('VW '+S9_LABEL+' 통합검색') : s9GenTitle(g);
        $('s9Year').textContent = state.view==='search' ? '' : `${esc(g.year_label)}`;
        $('s9Actions').innerHTML = '<a class="s9-action-btn" href="' + esc(S9_VEHICLE_SELECT_URL) + '">폭스바겐 차종 선택</a>';
      }
    }
    function summaryItem(label,val){return `<div class="s9-summary-item"><span class="s9-summary-label">${label}</span><span class="s9-summary-value">${esc(val)||'-'}</span></div>`;}
    function renderSummary(){
      const g = genOf(state.gen);
      let html;
      if(state.view==='detail' && state.vk){
        const v=DATA.variants[state.vk];
        html = summaryItem('엔진코드',v.engine_code)+summaryItem('연료',FUELKR[v.fuel]||v.fuel)
             + summaryItem('배기량',v.capacity_cc?Number(v.capacity_cc).toLocaleString()+' cc':'');
      } else {
        html = summaryItem('차종',s9GenLabel(g))+summaryItem('세대',g.codes)+summaryItem('바디',g.body_type);
      }
      $('s9Summary').innerHTML = html;
    }

    function filteredVariants(){
      let rows = variantsOf(state.gen);
      if(state.fuel!=='all'){
        rows = rows.filter(v=> state.fuel==='Hybrid' ? (v.fuel==='Hybrid'||v.fuel==='PHEV') : (v.fuel||'')===state.fuel);
      }
      return rows;
    }
    function dataPills(v){ return ''; }   // [구독 R&D 2026-12-21] 모델 이름 아래 소모품·오일·작업·클리닝 건수 표시는 뺌
    function renderBrowse(){
      const rows = filteredVariants();
      s9RenderIssueStrip();
      $('s9Bar').innerHTML = `<b>${genOf(state.gen).codes}</b> · ${rows.length}개 모델 — 행을 누르면 상세 정보가 열립니다`;
      const tb=$('s9TableBody');
      if(!rows.length){tb.innerHTML=`<tr class="s9-empty-row"><td colspan="6">해당 조건의 모델이 없습니다.</td></tr>`;return;}
      tb.innerHTML = rows.map(v=>`
        <tr class="s9-clickable" data-v="${v.variant_key}">
          <td><span class="s9-mname">${esc(v.model_type)}</span>${dataPills(v)}</td><td>${esc(v.engine_code)}</td>
          <td>${v.capacity_cc?Number(v.capacity_cc).toLocaleString():'-'}</td>
          <td>${esc(v.power)||'-'}</td><td>${esc(v.model_year)||'-'}</td>
          <td><span class="s9-fuel-tag s9-fuel-${esc(v.fuel)}">${FUELKR[v.fuel]||esc(v.fuel)||'-'}</span></td>
        </tr>`).join('');
      tb.querySelectorAll('tr.s9-clickable').forEach(tr=>tr.onclick=()=>{
        state.vk=tr.dataset.v; state.tab='spec'; state.view='detail'; render();
        root.scrollIntoView({behavior:'smooth',block:'start'});
      });
    }

    function pn(no){return no?`<span class="s9-pn" data-pn="${esc(no)}">${esc(no)}</span>`:'<span class="s9-muted">-</span>';}
    function buyBtn(c){
      if(c.buy_url) return `<a class="s9-buy" href="${esc(c.buy_url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">구매하기</a>`;
      return `<span class="s9-soon" title="구매 링크 준비중" onclick="event.stopPropagation()">준비중</span>`;
    }
    function methodLink(term,url){
      const href = url || (term ? METHOD_URL+encodeURIComponent(term) : '');
      if(!href) return '<span class="s9-muted">-</span>';
      return `<a class="s9-method" href="${esc(href)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">작업방법 ▸</a>`;
    }
    var S9_LB={major:'somo',q:'',open:{},rq:'',remote:[],loading:false,rerr:'',timer:null,seq:0};
    function laborSubOf(l){var c=(l.job_category||'');if(/^\s*\d/.test(c))return null;
      if(c.indexOf('엔진오일')>=0||c.indexOf('오일필터')>=0||c.indexOf('에어크리너')>=0||c.indexOf('에어필터')>=0)return '엔진오일';
      if(c.indexOf('에어컨')>=0||c.indexOf('히터')>=0)return '에어컨필터';
      if(c.indexOf('연료')>=0)return '연료필터';
      if(c.indexOf('브레이크')>=0)return '브레이크';
      if(c.indexOf('변속기')>=0||c.indexOf('디퍼런')>=0||c.indexOf('디퍼렌')>=0||c.indexOf('트랜스퍼')>=0||c.indexOf('할덱스')>=0||c.indexOf('기어')>=0)return '기어오일';
      return '기타';}
    function laborMajorOf(l){return laborSubOf(l)?'somo':'gojang';}
    var SOMO_ORDER=['엔진오일','에어컨필터','연료필터','브레이크','기어오일','기타'];
    function laborCounts(v){var s=0,g=0;(v.labor||[]).forEach(function(l){if(laborMajorOf(l)==='somo')s++;else g++;});return {somo:s,gojang:g};}
    function methodSoon(url){return url?('<a class="s9-method" href="'+esc(url)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">작업방법 ▸</a>'):'<span class="s9-buy-soon">준비중</span>';}
    function s9FixTemplate(v,f){
      var gen=(v&&v.generation_key)?String(v.generation_key).replace(S9_CATALOG.series+'_','').toUpperCase():'';
      var car='VW '+s9CarModel(v)+(gen?(' '+gen):'')+' '+((v&&v.engine_code)||'');
      var L='\n', BAR='────────────────────';
      var subject='[수정요청] '+car+' - '+(f.system||'');
      var body=''
        +'■ 차량 정보 (자동입력 · 수정하지 마세요)'+L
        +'· 바디: '+(gen||'-')+L
        +'· 모델: '+((v&&v.model_type)||'-')+L
        +'· 엔진: '+((v&&v.engine_code)||'-')+L
        +'· 차량코드: '+((v&&v.variant_key)||'-')+L+L
        +'■ 수정 대상 항목: '+(f.system||'-')+L
        +'■ 현재 등록된 값'+L
        +'· 유종: '+(f.fluid_name||'-')+L
        +'· 스펙·점도: '+([f.spec,f.viscosity].filter(Boolean).join(' ')||'-')+L
        +'· 용량: '+((f.capacity!=null)?(f.capacity+' '+(f.unit||'')):'-')+L
        +'· 비고: '+(f.service_note||'-')+L+L
        +BAR+L
        +'■ 수정 요청 내용 (아래에 작성해 주세요)'+L
        +'· 수정할 항목 (유종 / 스펙·점도 / 용량 / 비고 / 부품번호 중 택): '+L
        +'· 변경할 값: '+L
        +'· 추가 설명: '+L+L
        +'■ 요청자 (선택)'+L
        +'· 이름/연락처: '+L
        +BAR;
      return {subject:subject, body:body, car:car};
    }
    function fixReqBtn(v,f,fi){
      return '<button class="s9-fix" data-fxvk="'+esc((v&&v.variant_key)||'')+'" data-fxfi="'+fi+'" title="수정요청" aria-label="수정요청"></button>';
    }
    function s9won(n){return (n==null||isNaN(n))?'-':Number(n).toLocaleString('ko-KR')+'원';}
    function s9PriceMatch(v,f){
      var sys=(f.system||'');
      if(/엔진오일/.test(sys)){ var cap=parseFloat(f.capacity); if(!cap) return null;
        return {type:'engine', cap:cap, liter:Math.max(3,Math.min(12,Math.ceil(cap)))}; }
      if(/냉각수/.test(sys)) return {type:'coolant'};
      // 변속기: 가격표(S9_PRICE.dsg)에 코드가 있는 변속기만(지금은 DQ250 6단 습식 DSG) · 그 외 변속기 · 트랜스퍼(앵글기어) · 할덱스 · 디퍼런셜은 미확정 → '준비중'
      if(/변속기/.test(sys)){ var dk=s9GearKey(f); if(dk && S9_PRICE.dsg && S9_PRICE.dsg[dk] && (S9_PRICE.dsg[dk].lines||[]).length) return {type:'dsg', code:dk, item:S9_PRICE.dsg[dk], fam:dk}; return null; }
      if(/트랜스퍼|할덱스|디퍼런셜/.test(sys)) return null;
      if(/에어컨|냉매/.test(sys)){ var fnm=(f.fluid_name||''); if(/744|CO2|CO₂/i.test(fnm)) return null; // R744(CO₂) 히트펌프 — R134a/R1234yf 단가 적용 불가 → 준비중
        var gas=/134a/i.test(fnm)?'R134a':(/1234/i.test(fnm)?'1234yf':''); return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; } // 냉매 종류 미기재 시 1234yf 로 단정하지 않음
      if(/배터리/.test(sys)){ if(/고전압|HV|고압/i.test(sys)||/kwh/i.test(f.unit||'')) return null;   // 고전압 배터리(kWh)는 12V 가격표 대상 아님
        return {type:'battery', cap:parseFloat(f.capacity)||0, model:s9BatteryModel(f)}; } // 행에 적힌 로케트 모델명 우선
      return null;
    }
    // 변속기 코드 판별 — spec/비고의 코드(DQ250·DQ200·DQ381·DQ500·09G·AL1000·AQ250…) 중 가격표(S9_PRICE.dsg)에 있는 것.
    //      코드 표기가 없는 '6단 DSG' 는 DQ250(6단 DSG 는 습식 DQ250 한 종류뿐) 으로 봄
    function s9GearKey(f){ var fn=(f.fluid_name||''), sp=(f.spec||''), nt=(f.service_note||''), t=fn+' '+sp, P=S9_PRICE.dsg||{};
      var m, re=/\b(DQ\s*-?\s*\d{3}|DL\s*-?\s*\d{3}|AL\s*-?\s*\d{3,4}|AQ\s*-?\s*\d{3}|09[A-Z]|0[A-Z]{2})\b/gi, src=sp+' '+nt;
      while((m=re.exec(src))){ var code=m[1].replace(/[\s-]/g,'').toUpperCase(); if(P[code]) return code; }
      if(P.DQ250 && /DSG|듀얼\s*클러치/i.test(t) && /(^|[^0-9])6\s*(-?\s*speed\s*)?DSG|6\s*단\s*(습식\s*)?(DSG|듀얼)/i.test(t)) return 'DQ250';
      return null; }
    // 배터리 행(오일명/규격)에서 로케트 모델명 추출 — AGM60/70/80/95/105 · DIN GB5xxxx(품명은 숫자만)
    function s9BatteryModel(f){ var t=(f.fluid_name||'')+' '+(f.spec||''); var m=/AGM\s*-?\s*(92\s*-?\s*95|60|70|80|95|105)\b/i.exec(t); if(m) return 'AGM'+m[1].replace(/^92\s*-?\s*/,'');
      var g=/\bGB\s*-?\s*(5\d{4}|6\d{4})\b/i.exec(t); if(g) return g[1]; return null; }
    function s9AgmFor(cap){ if(!cap) return null; var ge=null,geN=1e9,mx=null,mxN=-1;
      S9_PRICE.battery.all.forEach(function(r){ var mm=/^AGM(\d+)/i.exec(r[0]); if(!mm) return; var n=+mm[1];
        if(n>=cap && n<geN){geN=n;ge=r[0];} if(n>mxN){mxN=n;mx=r[0];} });
      return ge||mx; }
    function priceCellFluid(v,f,fi){
      if(!s9PriceMatch(v,f)) return '<span class="s9-buy-soon">준비중</span>';
      return '<button class="s9-price" data-vk="'+esc(v.variant_key)+'" data-fi="'+fi+'">가격표 ▸</button>';
    }
    // [2026-12-22] 가격표는 작업시간·매뉴얼 탭의 표준시간 옆에 둠 (오일·용량 탭에서는 뺌). 작업 분류 → 같은 작업 키의 오일·용량 행을 찾아 그 가격표를 엶
    var S9_NOPRICE='<span class="s9-muted">-</span>';
    // [2026-12-22] 작업방법 칸과 특이사항 칸을 한 칸으로: 버튼(작업방법·영상·특이사항·부품)은 그대로 따로, 둘 다 없을 때만 '준비중' 하나
    function s9OneCell(a,b){ var S='<span class="s9-buy-soon">준비중</span>';
      var ps=[a,b].map(function(x){ return String(x==null?'':x).split(S).join('').replace(/<div class="s9-mbtns(?: s9-mb2)?"><\/div>/g,''); }).filter(function(x){ return x.replace(/\s+/g,'')!==''; });
      return ps.length?('<div class="s9-mcell">'+ps.join('')+'</div>'):S; }
    var S9_PRICE_JOB={engine_oil:'엔진오일 교환',atf:'자동변속기 오일 교환',transfer:'트랜스퍼 케이스 오일 교환',front_diff:'앞 디퍼런셜 오일 교환',rear_diff:'뒤 디퍼런셜 오일 교환',coolant:'냉각수 교환',refrigerant:'에어컨 냉매 충전',battery:'배터리 교환'};
    function s9FluidJobKey(f){ return S9_JOBKEY_BY_CAT[(f&&f.system)||'']||S9_JOBKEY_BY_CAT[(f&&f._system_raw)||'']||''; }
    function s9FluidIdxByJob(v,key){ if(!key) return -1; var F=(v&&v.fluids)||[]; for(var i=0;i<F.length;i++){ if(s9FluidJobKey(F[i])===key) return i; } return -1; }
    function s9LaborPriceCell(v,l,used){ var fi=s9FluidIdxByJob(v,S9_JOBKEY_BY_CAT[l.job_category||'']);
      if(fi<0||(used&&used[fi])) return S9_NOPRICE;   // 가격표가 없는 작업(필터·브레이크 등)이나 같은 가격표를 이미 보인 행은 '-'
      if(used) used[fi]=1; return priceCellFluid(v,v.fluids[fi],fi); }
    // 작업시간 행은 없지만 가격표가 있는 항목(냉각수·에어컨 냉매·배터리 등, 작업시간이 아직 등록되지 않은 차종의 오일류)
    function s9PriceOnlyItems(v){ var cov={}; (v.labor||[]).forEach(function(l){ if(laborMajorOf(l)!=='somo') return; var fi=s9FluidIdxByJob(v,S9_JOBKEY_BY_CAT[l.job_category||'']); if(fi>=0) cov[fi]=1; });
      var out=[]; (v.fluids||[]).forEach(function(f,fi){ if(cov[fi]) return; var k=s9FluidJobKey(f); if(!k||!S9_PRICE_JOB[k]||!s9PriceMatch(v,f)) return; out.push({fi:fi,f:f,key:k,name:S9_PRICE_JOB[k]}); }); return out; }
    function s9DocEmbed(url){ if(!url) return '';
      var m=url.match(/drive\.google\.com\/file\/d\/([^\/?#]+)/); if(m) return 'https://drive.google.com/file/d/'+m[1]+'/preview';
      m=url.match(/docs\.google\.com\/(presentation|document|spreadsheets)\/d\/([^\/?#]+)/); if(m) return 'https://docs.google.com/'+m[1]+'/d/'+m[2]+'/preview';
      m=url.match(/[?&]id=([^&]+)/); if(m) return 'https://drive.google.com/file/d/'+m[1]+'/preview';
      return url; }
    function s9MethodRow(url){
      if(url && /^https?:/i.test(url)) return '<a class="s9-pm-mlink" href="#" data-doc="'+esc(s9DocEmbed(url))+'">작업방법 보기 \u25b8</a>';
      return '<span class="s9-pm-soon">준비중</span>';
    }
    function s9PriceCard(v,f){
      var mt=s9PriceMatch(v,f); if(!mt) return ''; var P=S9_PRICE, head='', sub='', method=s9MethodRow(''), dual=false, pane;
      function tbl(rows,tot){ return '<table class="s9-ptbl"><tbody>'+rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td'+(r[2]?' class="s9-pl"':'')+'>'+(typeof r[1]==='number'?s9won(r[1]):r[1])+'</td></tr>';}).join('')+(tot?('<tr class="s9-ptot"><td>'+esc(tot[0])+'</td><td>'+s9won(tot[1])+'</td></tr>'):'')+'</tbody></table>'; }
      function brNote(br){ return br==='gm' ? '<div class="s9-pm-brnote sep">작업비 · VAT 별도 (제품가 기준)</div>' : '<div class="s9-pm-brnote inc">작업비 포함</div>'; }
      if(mt.type==='engine'){ dual=true; var L=mt.liter; head='엔진오일'; sub='필요 용량 '+mt.cap+'L · '+L+'L 기준가'+(mt.cap>12?' (가격표 최대 12L — 초과분은 매장 문의)':'');
        pane=function(br){ var arr=P.engine[br]; return '<table class="s9-ptbl"><thead><tr><th>등급</th><th>가격</th></tr></thead><tbody>'+
          P.engine.grades.map(function(g,i){return '<tr><td>'+esc(g)+'</td><td>'+s9won(arr[L][i])+'</td></tr>';}).join('')+'</tbody></table>'+brNote(br); };
      } else if(mt.type==='coolant'){ head='냉각수'; sub='VAT 포함';
        pane=function(){ return tbl(P.coolant.items.map(function(it){return [it[0],it[1]];}), ['합계',P.coolant.total]); };
      } else if(mt.type==='trans'){ var t=mt.item; head='자동변속기 오일'; sub=t.label+(t.time?(' · '+t.time+'h'):'')+' · 공임 포함'; method=s9MethodRow(t.method);
        pane=function(){ var rows=[['공임 포함 가격',t.price]]; if(t.note) rows.push(['구성',esc(t.note),true]); return tbl(rows,null); };
      } else if(mt.type==='dsg'){ var dd=mt.item, T0=s9EstTotals(dd); dual=true; head=(/^D[QL]\d/i.test(mt.code||'')?'DSG 오일 교환':'자동변속기 오일'); sub=esc(dd.label||mt.code)+' · 필터·레벨링 포함'+(dd.time?(' · '+esc(dd.time)+'h'):'')+' · VAT 포함';
        pane=function(br){ if(br==='gj'){ if(dd.branch&&dd.branch.gj===false) return '<div class="s9-est-soon">광주점 가격은 준비 중입니다.<br>광명점 견적 기준 <b>'+s9won(T0.total)+'</b> 을 참고해 주세요.</div>'; if(dd.lines_gj&&dd.lines_gj.length) return s9EstHTML(Object.assign({},dd,{lines:dd.lines_gj,basis:(dd.basis_gj||'광주점 견적 기준')})); } return s9EstHTML(dd); };
      } else if(mt.type==='diff'){ var oil=P.diff.oils[mt.grade]||0, lab=mt.rear?P.diff.rear:P.diff.front, tot=Math.round((oil+lab)*P.diff.vat);
        head=(mt.rear?'리어':'프론트')+' 디퍼런셜 오일'; sub='규격 '+mt.grade+' · VAT 포함';
        pane=function(){ return tbl([['오일 ('+mt.grade+')',oil],['작업비용',lab]], ['합계',tot]); };
      } else if(mt.type==='transfer'){ head='트랜스퍼 케이스 오일'; sub='VAT 포함';
        pane=function(){ return tbl([['오일',P.transfer.oil],['작업비용',P.transfer.labor]], ['합계',P.transfer.total]); };
      } else if(mt.type==='ac' && !mt.gas){ head='에어컨 냉매'; sub='냉매 종류 미확인 — 차량 라벨 확인';   // 종류 미기재 → 두 단가 모두 안내
        pane=function(){ return tbl([['R134a (100g당)',P.ac['R134a']],['R1234yf (100g당)',P.ac['1234yf']],['장비 사용',P.ac.equip]],null); };
      } else if(mt.type==='ac'){ var rate=P.ac[mt.gas], est=mt.cap?Math.round(rate*mt.cap/100):null; head='에어컨 냉매'; sub=mt.gas+' · '+s9won(rate)+'/100g';
        pane=function(){ var rows=[]; if(mt.cap) rows.push(['충전량 '+mt.cap+'g 기준',est]); rows.push(['장비 사용',P.ac.equip]); return tbl(rows,null); };
      } else if(mt.type==='battery'){ dual=true; head='배터리'; var listed=mt.model && P.battery.all.some(function(r){ return r[0]===mt.model; }); var mName=listed?mt.model:s9AgmFor(mt.cap);
        sub = listed ? ('로케트 '+mName+' 적용'+(mt.cap?(' · '+mt.cap+'Ah'):'')) : (mName ? ('차량 사양 '+mt.cap+'Ah → '+mName+' 적용') : '전체 가격 (광명점/광주점)');
        pane=function(br){ var bi=(br==='gm')?1:2; var all=P.battery.all;
          function tb(rows){ return '<table class="s9-ptbl"><thead><tr><th>품명</th><th>가격</th></tr></thead><tbody>'+
            rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+s9won(r[bi])+'</td></tr>';}).join('')+'</tbody></table>'; }
          var matched = mName ? all.filter(function(r){return r[0]===mName;}) : [];
          var full = tb(all);
          if(matched.length){ return tb(matched)+
            '<button class="s9-pm-more" data-pmexpand="1"><span class="s9-mc">전체 가격 보기 \u25be</span><span class="s9-me">접기 \u25b4</span></button>'+
            '<div class="s9-pm-full">'+full+'</div>'+brNote(br); }
          return full+brNote(br); };
      }
      var gmPane=pane('gm'), gjPane=(dual?pane('gj'):gmPane);
      var seg='<div class="s9-seg-wrap"><button class="s9-seg on" data-pmtab="gm">광명점</button><button class="s9-seg" data-pmtab="gj">광주점</button></div>';
      var flag=dual?'':'<div class="s9-pm-flag">광명점·광주점 공통 가격입니다.</div>';
      return '<div class="s9-pm-hd"><div class="s9-pm-eyebrow">가격 안내</div><div class="s9-pm-ttl">'+esc(head)+'</div><div class="s9-pm-sub">'+sub+'</div><button class="s9-pm-x" data-pmx="1">\u00d7</button></div>'+
        seg+'<div class="s9-pm-bd">'+flag+
        '<div class="s9-pm-pane on" data-pane="gm">'+gmPane+'</div>'+
        '<div class="s9-pm-pane" data-pane="gj">'+gjPane+'</div>'+
        ''+
        '<div class="s9-pm-note">※ 차량 상태·옵션에 따라 실제 금액은 달라질 수 있습니다. 정확한 견적은 매장에 문의해 주세요.'+(S9_PRICE_META.updated_at?('<br>가격표 기준 '+esc(String(S9_PRICE_META.updated_at).slice(0,10))+(S9_PRICE_META.note?(' · '+esc(S9_PRICE_META.note)):'')):'')+'</div></div>';
    }
    var s9pmEl=null;
    function s9EnsurePModal(){ if(s9pmEl) return s9pmEl;
      s9pmEl=document.createElement('div'); s9pmEl.className='s9-pm-ov'; s9pmEl.innerHTML='<div class="s9-pm-card"></div>';
      s9pmEl.addEventListener('click',function(e){ var t=e.target;
        if(t===s9pmEl||(t.getAttribute&&t.getAttribute('data-pmx'))){ s9pmEl.classList.remove('on'); document.body.classList.remove('s9-pm-open'); return; }
        var dl=t.closest&&t.closest('[data-doc]');
        if(dl){ if(e.preventDefault) e.preventDefault(); s9OpenDoc(dl.getAttribute('data-doc')); return; }
        var expBtn=t.closest&&t.closest('[data-pmexpand]');
        if(expBtn){ var ec=s9pmEl.querySelector('.s9-pm-card'); if(ec) ec.classList.toggle('s9-exp'); return; }
        var tab=t.getAttribute&&t.getAttribute('data-pmtab');
        if(tab){ var card=s9pmEl.querySelector('.s9-pm-card');
          card.querySelectorAll('[data-pmtab]').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-pmtab')===tab); });
          card.querySelectorAll('[data-pane]').forEach(function(p){ p.classList.toggle('on', p.getAttribute('data-pane')===tab); }); }
      });
      document.body.appendChild(s9pmEl); return s9pmEl; }
    function s9ShowPrice(vk,fi){ var v=DATA.variants[vk]; if(!v) return; var f=v.fluids[fi]; if(!f) return;
      var card=s9PriceCard(v,f); if(!card) return; var el=s9EnsurePModal(); var pc=el.querySelector('.s9-pm-card'); pc.innerHTML=card; pc.classList.remove('s9-exp'); pc.classList.toggle('s9-est-card', card.indexOf('s9-est-tbl')>=0); el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    var s9dvEl=null;
    var S9_PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', S9_PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    function s9PdfLib(){ if(window.pdfjsLib) return Promise.resolve(window.pdfjsLib); if(window.__s9PdfP) return window.__s9PdfP;
      window.__s9PdfP=new Promise(function(res,rej){ var s=document.createElement('script'); s.src=S9_PDFJS;
        s.onload=function(){ if(window.pdfjsLib){ window.pdfjsLib.GlobalWorkerOptions.workerSrc=S9_PDFJS_WORKER; res(window.pdfjsLib); } else rej(new Error('pdfjs')); };
        s.onerror=function(){ window.__s9PdfP=null; rej(new Error('pdfjs load')); }; document.head.appendChild(s); });
      return window.__s9PdfP; }
    function s9IsPdf(url){ return /\.pdf(\?|#|$)/i.test(url) || /\/storage\/v1\/object\/(sign|public)\//.test(url); }
    function s9EnsureDocViewer(){ if(s9dvEl) return s9dvEl;
      s9dvEl=document.createElement('div'); s9dvEl.className='s9-dv-ov';
      s9dvEl.innerHTML='<div class="s9-dv-box"><div class="s9-dv-bar"><span class="s9-dv-ttl">작업방법</span><span class="s9-dv-r"><a class="s9-dv-open" href="#" target="_blank" rel="noopener">새 창</a><button class="s9-dv-x" data-dvx="1">\u00d7</button></span></div><iframe class="s9-dv-frame" referrerpolicy="no-referrer" allowfullscreen></iframe><div class="s9-dv-pdf" style="display:none"></div></div>';
      s9dvEl.addEventListener('click',function(e){ var t=e.target; if(t.tagName==='IMG'&&t.closest('.s9-dv-step, .s9-dv-srcs')){ e.preventDefault(); e.stopPropagation(); s9OpenLightbox(t.getAttribute('src')); return; } if(t===s9dvEl||(t.getAttribute&&t.getAttribute('data-dvx'))){ s9dvEl.classList.remove('on'); s9dvEl._seq=(s9dvEl._seq||0)+1; var fr=s9dvEl.querySelector('iframe'); if(fr) fr.src='about:blank'; var pv=s9dvEl.querySelector('.s9-dv-pdf'); if(pv) pv.innerHTML=''; } });
      document.body.appendChild(s9dvEl); return s9dvEl; }
    // 문서 뷰어: 구글 문서·일반 주소는 iframe, PDF(Storage 매뉴얼)는 pdf.js 로 페이지 안에 그림 (휴대폰 iframe PDF 문제 회피)
    function s9OpenDoc(url,title){ if(!url) return; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=title||'작업방법'; op.href=url; op.style.display=''; el.classList.add('on'); var seq=(el._seq=(el._seq||0)+1);
      if(/^structured:/.test(url)){ var it=s9MethodByRef(url); op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML=it?s9DocHTML(it):'<div class="s9-dv-msg">내용을 찾지 못했습니다.</div>'; pv.scrollTop=0; return; }
      if(!s9IsPdf(url)){ pv.style.display='none'; pv.innerHTML=''; fr.style.display=''; fr.src=url; return; }
      fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML='<div class="s9-dv-msg">매뉴얼을 불러오는 중…</div>';
      s9PdfLib().then(function(lib){ return lib.getDocument({url:url}).promise; }).then(function(pdf){ if(seq!==el._seq) return; pv.innerHTML='';
        var w=Math.max(300, pv.clientWidth-12), dpr=Math.min(window.devicePixelRatio||1, 2), chain=Promise.resolve();
        for(var i=1;i<=pdf.numPages;i++){ (function(n){ chain=chain.then(function(){ if(seq!==el._seq) return; return pdf.getPage(n).then(function(page){ if(seq!==el._seq) return;
          var vp0=page.getViewport({scale:1}), sc=w/vp0.width, vp=page.getViewport({scale:sc*dpr}); var c=document.createElement('canvas'); c.className='s9-dv-page'; c.setAttribute('data-page',n);
          c.width=Math.floor(vp.width); c.height=Math.floor(vp.height); c.style.width=Math.floor(w)+'px'; pv.appendChild(c);
          return page.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; }); }); })(i); }
        return chain; })
      .catch(function(){ if(seq!==el._seq) return; pv.innerHTML='<div class="s9-dv-msg">페이지 안에서 표시할 수 없습니다.<br>오른쪽 위 <b>새 창</b> 버튼으로 열어 주세요.</div>'; });
    }
    var s9fxEl=null;
    function s9EnsureFixModal(){ if(s9fxEl) return s9fxEl;
      s9fxEl=document.createElement('div'); s9fxEl.className='s9-pm-ov s9-fx-ov';
      s9fxEl.innerHTML='<div class="s9-pm-card s9-fx-card"></div>';
      s9fxEl.addEventListener('click',function(e){ var t=e.target;
        if(t===s9fxEl||(t.getAttribute&&t.getAttribute('data-pmx'))){ s9fxEl.classList.remove('on'); document.body.classList.remove('s9-pm-open'); return; }
        if(t.closest&&t.closest('[data-fxcopy]')){ s9FixCopy(); return; }
        if(t.closest&&t.closest('[data-fxsend]')){ s9FixSend(); return; } });
      document.body.appendChild(s9fxEl); return s9fxEl; }
    function s9FixCopyFallback(txt,done){ try{ var t=document.createElement('textarea'); t.value=txt; t.style.position='fixed'; t.style.opacity='0'; document.body.appendChild(t); t.focus(); t.select(); document.execCommand('copy'); document.body.removeChild(t); done&&done(); }catch(e){} }
    function s9FixCopy(){ var ta=s9fxEl&&s9fxEl.querySelector('.s9-fx-ta'); if(!ta) return; var txt='받는사람: '+S9_FIX_EMAIL+'\n\n'+ta.value;
      var done=function(){ var b=s9fxEl.querySelector('[data-fxcopy]'); if(b){ var o=b.textContent; b.textContent='복사됨 ✓'; setTimeout(function(){b.textContent=o;},1500); } };
      try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done,function(){s9FixCopyFallback(txt,done);}); } else s9FixCopyFallback(txt,done); }catch(e){ s9FixCopyFallback(txt,done); } }
    function s9FixSend(){ var ta=s9fxEl&&s9fxEl.querySelector('.s9-fx-ta'); var sub=(s9fxEl&&s9fxEl.getAttribute('data-subject'))||'[수정요청]'; if(!ta) return;
      var href='mailto:'+S9_FIX_EMAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(ta.value);
      try{ window.location.href=href; }catch(e){ try{ window.open(href,'_blank'); }catch(_){} } }
    function s9OpenFix(vk,fi){ var v=DATA.variants[vk]; if(!v) return; var f=v.fluids[fi]; if(!f) return; var tp=s9FixTemplate(v,f);
      var el=s9EnsureFixModal(); el.setAttribute('data-subject', tp.subject);
      var html='<div class="s9-pm-hd"><div class="s9-pm-eyebrow">수정 요청 · 이메일</div><div class="s9-pm-ttl">'+esc(f.system||'')+'</div><div class="s9-pm-sub">'+esc(tp.car)+'</div><button class="s9-pm-x" data-pmx="1">\u00d7</button></div>'
        +'<div class="s9-pm-bd">'
        +'<div class="s9-fx-to">받는사람 · <b>'+esc(S9_FIX_EMAIL)+'</b></div>'
        +'<textarea class="s9-fx-ta" spellcheck="false">'+esc(tp.body)+'</textarea>'
        +'<div class="s9-fx-btns"><button class="s9-fx-b2" data-fxcopy="1">내용 복사</button><button class="s9-fx-b1" data-fxsend="1">메일 앱 열기</button></div>'
        +'<div class="s9-pm-note">메일 앱이 안 열리면 [내용 복사] 후 네이버 메일에 붙여넣어 '+esc(S9_FIX_EMAIL)+' 으로 보내주세요.</div>'
        +'</div>';
      el.querySelector('.s9-fx-card').innerHTML=html; el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    function bindPrice(){ root.querySelectorAll('.s9-price[data-vk]').forEach(function(b){ if(b.dataset.bound) return; b.dataset.bound='1';
      b.onclick=function(e){ e.stopPropagation(); s9ShowPrice(b.dataset.vk, +b.dataset.fi); }; }); }
    function bindFix(){ root.querySelectorAll('button.s9-fix').forEach(function(b){ if(b.dataset.fbound) return; b.dataset.fbound='1';
      b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); s9OpenFix(b.getAttribute('data-fxvk'), +b.getAttribute('data-fxfi')); }); }); }
    function laborGroupOrder(v,major){var seen={},list=[];
      (v.labor||[]).forEach(function(l){if(laborMajorOf(l)!==major)return;var g=l.job_category||'기타';if(!seen[g]){seen[g]=1;list.push(g);}});
      if(major==='somo'){list.sort(function(a,b){var la=SOMO_ORDER.indexOf(laborSubOf({job_category:a})||'기타'),lb=SOMO_ORDER.indexOf(laborSubOf({job_category:b})||'기타');if(la!==lb)return la-lb;var FO=['엔진오일','에어컨,히터 필터','연료필터','프론트 브레이크','리어 브레이크','디퍼런셜','자동변속기','트랜스퍼 케이스','할덱스 커플링 오일'];var fa=FO.indexOf(a),fb=FO.indexOf(b);if(fa<0)fa=99;if(fb<0)fb=99;if(fa!==fb)return fa-fb;return a.localeCompare(b,'ko');});}
      else{list.sort(function(a,b){var na=parseInt((a.match(/\d+/)||[999])[0],10),nb=parseInt((b.match(/\d+/)||[999])[0],10);if(na!==nb)return na-nb;return a.localeCompare(b,'ko');});}
      return list;}
    function s9GojangSearch(v,q){
      var my=++S9_LB.seq;
      fetch(S9_LABOR_SEARCH_URL,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({token:S9_CATALOG.token,series:S9_CATALOG.series,generation_key:v.generation_key,engine_code:v.engine_code,variant_key:v.variant_key,q:q})})
      .then(function(r){return r.json().then(function(d){return {ok:r.ok,st:r.status,d:d};});})
      .then(function(x){ if(my!==S9_LB.seq) return;
        S9_LB.loading=false;
        if(!x.ok||!x.d||x.d.error){ S9_LB.remote=[]; S9_LB.fb=null; S9_LB.rlock=!!(x.d&&x.d.locked); S9_LB.rerr=(x.st===429?'요청이 너무 많습니다. 잠시 후 다시 시도해주세요.':S9_LB.rlock?((x.d.need_open&&x.d.error)||S9_SUB_TABS.labor):(x.d&&x.d.error)||('오류 '+x.st)); s9SumReset(); }
        else { S9_LB.remote=x.d.items||[]; S9_LB.fb=x.d.fallback||null; S9_LB.rq=q; S9_LB.rerr=''; S9_LB.rcount=x.d.count||S9_LB.remote.length; S9_LB.rtrunc=!!x.d.truncated; s9SumSchedule(v,q); }   // [261226] fallback: 현재 세대에 없을 때 형제 차종·같은 엔진 결과(준용 참고) · [261226c] 결과가 오면 AI 요약 예약
        laborRefresh(v); })
      .catch(function(e){ if(my!==S9_LB.seq) return; S9_LB.loading=false; S9_LB.remote=[]; S9_LB.fb=null; S9_LB.rlock=false; S9_LB.rerr='검색 실패: '+(e&&e.message?e.message:e); s9SumReset(); laborRefresh(v); });
    }
    // ── [261226c] 2층: 검색 결과 AI 요약 카드 ──
    //   결과(현재 차량·준용·같은 엔진)가 온 뒤 0.6초 입력이 없으면 labor-summary 에 "그 결과 표"를 보내 2~3문장 요약·추천 행(picks)을 받아 표 맨 위에 띄움.
    //   AI 는 표 안의 값만 정리(추정 금지). 회원 전용(403 이면 조용히 숨김) · 같은 결과는 서버 캐시 · 한도(429)면 한 줄 안내.
    var S9_SUM={q:'',gen:'',st:'idle',data:null,err:'',timer:null,seq:0};
    function s9SumReset(){ if(S9_SUM.timer){ clearTimeout(S9_SUM.timer); S9_SUM.timer=null; } S9_SUM.seq++; S9_SUM.st='idle'; S9_SUM.data=null; S9_SUM.err=''; S9_SUM.q=''; }
    function s9SumHasResults(){ var FB=S9_LB.fb||{}; return !!((S9_LB.remote||[]).length || (FB.siblings||[]).length || (FB.engine||[]).length); }
    function s9SumSchedule(v,q){
      q=(q||'').trim();
      if(S9_SUM.timer){ clearTimeout(S9_SUM.timer); S9_SUM.timer=null; }
      if(!v||q.length<2||!s9SumHasResults()){ s9SumReset(); return; }
      if(S9_SUM.q===q && S9_SUM.gen===v.generation_key && (S9_SUM.st==='done'||S9_SUM.st==='loading'||S9_SUM.st==='off')) return;   // 같은 검색이면 그대로
      S9_SUM.q=q; S9_SUM.gen=v.generation_key; S9_SUM.st='wait'; S9_SUM.data=null; S9_SUM.err='';
      S9_SUM.timer=setTimeout(function(){ S9_SUM.timer=null; s9SumFetch(v,q); }, 600);
    }
    function s9SumFetch(v,q){
      var my=++S9_SUM.seq; S9_SUM.st='loading'; s9SumRender(v);
      var FB=S9_LB.fb||{};
      var slim=function(it){ return {category:it.category||'', name:it.name||'', hours:(it.hours!=null?it.hours:null), s9_hours:(it.s9_hours!=null?it.s9_hours:null), ref:it.ref?{series_label:it.ref.series_label||'', codes:it.ref.codes||'', engine:it.ref.engine||''}:undefined}; };
      var payload={ token:S9_CATALOG.token, series:S9_CATALOG.series, generation_key:v.generation_key, variant_key:v.variant_key, engine_code:v.engine_code||'', model_label:s9FbCarLabel(v), q:q,
        items:(S9_LB.remote||[]).slice(0,12).map(slim), fallback:{ siblings:(FB.siblings||[]).slice(0,10).map(slim), engine:(FB.engine||[]).slice(0,6).map(slim), vehicle_rows:(FB.vehicle_rows!=null?FB.vehicle_rows:null) } };
      fetch(S9_LABOR_SUMMARY_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
        .then(function(r){ return r.json().then(function(d){ return {ok:r.ok,st:r.status,d:d}; }); })
        .then(function(x){ if(my!==S9_SUM.seq) return;
          if(x.ok&&x.d&&x.d.summary){ S9_SUM.st='done'; S9_SUM.data=x.d; }
          else if(x.st===429&&x.d&&x.d.error){ S9_SUM.st='err'; S9_SUM.err=x.d.error; }
          else { S9_SUM.st='off'; S9_SUM.data=null; }   // 회원 아님(403)·결과 없음·오류 → 카드 숨김
          s9SumRender(v); })
        .catch(function(){ if(my!==S9_SUM.seq) return; S9_SUM.st='off'; s9SumRender(v); });
    }
    function s9SumRowHTML(){
      if(S9_LB.major!=='gojang') return '';
      if(S9_SUM.st==='loading'||S9_SUM.st==='wait') return '<tr class="s9-aisum ld" id="s9SumRow"><td colspan="5"><div class="s9-aisum-box"><span class="s9-aisum-i">AI</span><span class="s9-aisum-t"><span class="s9-aisum-dot"></span>검색 결과를 정리하는 중…</span></div></td></tr>';
      if(S9_SUM.st==='err') return '<tr class="s9-aisum ld" id="s9SumRow"><td colspan="5"><div class="s9-aisum-box"><span class="s9-aisum-i">AI</span><span class="s9-aisum-t">'+esc(S9_SUM.err)+'</span></div></td></tr>';
      if(S9_SUM.st!=='done'||!S9_SUM.data) return '';
      var d=S9_SUM.data, picks=(d.picks||[]).filter(function(p){ return p&&p.name; });
      var chips=picks.map(function(p){ return '<button type="button" class="s9-aisum-p'+(p.kind==='data'?'':' sib')+'" data-aisum-pick="1" data-pn="'+esc(p.name)+'" data-ph="'+esc(p.hours!=null?p.hours:'')+'" title="'+esc(p.kind==='data'?'현재 차량 등록값':(p.kind==='sibling'?'형제 차종 준용값':'같은 엔진 참고값')+(p.src?' · '+p.src:''))+'">'+esc(p.name)+(p.hours!=null?' <b>'+esc(p.hours)+'h</b>':'')+'</button>'; }).join('');
      var cov=d.coverage==='data'?'':(d.coverage==='sibling'?'<span class="s9-aisum-cov">형제 차종 준용값 기준</span>':'<span class="s9-aisum-cov">같은 엔진 참고값 기준</span>');
      return '<tr class="s9-aisum" id="s9SumRow"><td colspan="5"><div class="s9-aisum-box"><span class="s9-aisum-i">AI</span><div class="s9-aisum-b">'
        +'<div class="s9-aisum-t">'+cov+esc(d.summary)+'</div>'
        +(d.caution?'<div class="s9-aisum-c">\u26a0 '+esc(d.caution)+'</div>':'')
        +'<div class="s9-aisum-r">'+chips+'<button type="button" class="s9-aisum-more" data-aisum-ask="1">AI에게 더 물어보기 \u203a</button><span class="s9-aisum-n">결과 표 안의 값만 정리한 요약입니다 · 공임 산정은 표의 값으로</span></div>'
        +'</div></div></td></tr>';
    }
    function s9SumRender(v){ var b=$('s9LaborBody'); if(!b) return; var html=s9SumRowHTML(); var row=b.querySelector('#s9SumRow');
      if(row){ if(html){ var t=document.createElement('tbody'); t.innerHTML=html; row.replaceWith(t.firstElementChild); } else row.remove(); }
      else if(html && S9_LB.major==='gojang' && !S9_LB.loading && !S9_LB.rerr){ var t2=document.createElement('tbody'); t2.innerHTML=html; var first=b.firstElementChild; if(first) b.insertBefore(t2.firstElementChild, first); else b.appendChild(t2.firstElementChild); }
      s9SumMark(); }
    function s9SumRows(){ var b=$('s9LaborBody'); return b?[].slice.call(b.querySelectorAll('tr.s9-lrow')):[]; }
    function s9SumFindRow(name,hours){ name=String(name||'').trim(); hours=String(hours==null?'':hours); var rows=s9SumRows(), best=null;
      rows.forEach(function(tr){ if(best) return; var td=tr.querySelector('td'); var tx=td?(td.childNodes[0]&&td.childNodes[0].nodeType===3?td.childNodes[0].textContent:td.textContent):''; tx=String(tx||'').trim();
        var tc=tr.querySelector('.s9-time'); var th=tc?String(tc.textContent||'').trim():''; if(tx===name && (!hours||th.indexOf(hours+'h')===0)) best=tr; });
      if(!best) rows.forEach(function(tr){ if(best) return; var td=tr.querySelector('td'); if(td&&String(td.textContent||'').indexOf(name)===0) best=tr; });
      return best; }
    function s9SumMark(){ s9SumRows().forEach(function(tr){ tr.classList.remove('s9-pick'); }); if(S9_SUM.st!=='done'||!S9_SUM.data) return;
      (S9_SUM.data.picks||[]).forEach(function(p){ var tr=s9SumFindRow(p.name,p.hours); if(tr) tr.classList.add('s9-pick'); }); }
    function s9SumGo(name,hours){ var tr=s9SumFindRow(name,hours); if(!tr) return; tr.scrollIntoView({block:'center',behavior:'smooth'}); tr.classList.remove('s9-flash'); void tr.offsetWidth; tr.classList.add('s9-flash'); setTimeout(function(){ tr.classList.remove('s9-flash'); },1700); }
    function s9AskAiAboutLabor(){
      window.S9_AI_EXTRA_LABOR=(S9_LB.remote||[]).slice(0,12).concat(((S9_LB.fb&&S9_LB.fb.siblings)||[]).slice(0,8).map(function(it){ var r=it.ref||{}; return {category:'[준용 '+(r.series_label||'')+' '+String(r.codes||'').split(' / ')[0]+'] '+(it.category||''), name:it.name, hours:it.hours}; }));
      var q=(S9_LB.q||'').trim();
      window.S9_AI_ASK&&window.S9_AI_ASK(q?('"'+q+'" 작업의 표준 작업시간 알려줘'):'');
    }
    // [261226] 1층 — 현재 차량 등록값이 없을 때 형제 차종(같은 플랫폼)·같은 엔진 계열 등록값을 '준용 참고'로 표에 그대로 보여줌 (labor-search v5 fallback)
    function s9FbRow(v,it){
      var r=it.ref||{}; var code=String(r.codes||'').split(' / ')[0]; var lab=(r.series_label||'')+(code?' '+code:'')+(r.engine?' \u00b7 '+r.engine:'');
      return '<tr class="s9-lrow s9-fbrow"><td>'+esc(it.name)+' <span class="s9-fbtag" title="'+esc(((r.series_label||'')+' '+(r.codes||'')+' '+(r.years||'')).trim())+'">준용 '+esc(lab)+'</span></td>'
        +'<td class="s9-time">'+(it.hours!=null?esc(it.hours)+'h':'-')+(it.s9_hours!=null?'<span class="s9-s9h" title="S9 실측값">실측 '+esc(it.s9_hours)+'h</span>':'')+'</td>'
        +'<td>'+s9OneCell(s9GojangMethodCell(v,it),s9GojangExtrasCell(v,it))+'</td><td class="s9-pricecell">'+S9_NOPRICE+'</td>'
        +'<td class="s9-fixcell">'+window.s9TimeBtn('VW '+s9CarModel(v),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.category||''),(it.name||''),(it.hours!=null?it.hours:''))+'</td></tr>';
    }
    // [261226b] 준용 구간 머리말 — ① "현재 차량에는 없다"를 크게, ② 그 다음에 "아래는 형제 차종 값을 준용한 근접 참고값"이라는 설명 (혼동 방지)
    function s9FbCarLabel(v){ var gen=(v&&v.generation_key)?String(v.generation_key).replace(S9_CATALOG.series+'_','').toUpperCase():'';
      var sub=[gen,(v&&v.engine_code)||''].filter(Boolean).join(' \u00b7 ');
      return ('VW '+s9CarModel(v)+(sub?' ('+sub+')':'')).trim(); }
    function s9FbTitle(v,FB,q){
      var car=esc(s9FbCarLabel(v));
      var t=(FB&&FB.vehicle_rows===0)
        ? '현재 차량 <b>'+car+'</b> 에는 등록된 고장수리 작업시간이 <u>아직 없습니다</u>'
        : '현재 차량 <b>'+car+'</b> 에는 \u201c<b>'+esc(q)+'</b>\u201d 작업시간이 <u>등록되어 있지 않습니다</u>';
      return '<div class="s9-fbbox-t"><span class="s9-fbbox-i" aria-hidden="true">!</span><span>'+t+'</span></div>';
    }
    function s9FallbackRows(v,FB,q){
      if(!FB) return ''; var S=FB.siblings||[], E=FB.engine||[]; if(!S.length&&!E.length) return '';
      var h='', title=s9FbTitle(v,FB,q), titled=false;
      if(S.length){ var g=S[0].ref||{}; var first=(g.series_label||'')+(g.codes?' '+g.codes:'');
        h+='<tr class="s9-cgrp s9-fbhead"><td colspan="5"><div class="s9-fbbox">'+title
          +'<div class="s9-fbbox-s"><span class="s9-fbhead-t">근접 참고값 \u00b7 형제 차종 준용</span>아래 <b>'+S.length+'건</b>은 같은 플랫폼 형제 차종 <b>'+esc(first)+(g.engine?' \u00b7 '+esc(g.engine)+' 엔진':'')+'</b>의 등록값을 그대로 가져온 <b>근접 참고값</b>입니다.</div>'
          +'<div class="s9-fbhead-n">작업 구성은 비슷하지만 차체 차이로 실제 시간이 다를 수 있습니다 \u2014 담당자 확인 전까지는 참고용으로만 보세요. 이 검색은 기록되어 확인 후 현재 차량 데이터로 등록됩니다.</div>'
          +'</div></td></tr>'; titled=true;
        S.forEach(function(it){ h+=s9FbRow(v,it); }); }
      if(E.length){ var ge=E[0].ref||{};
        h+='<tr class="s9-cgrp s9-fbhead s9-fbhead2"><td colspan="5"><div class="s9-fbbox">'+(titled?'':title)
          +'<div class="s9-fbbox-s"><span class="s9-fbhead-t">근접 참고값 \u00b7 같은 엔진 계열</span>아래 <b>'+E.length+'건</b>은 <b>'+esc(ge.engine||'같은')+' 엔진</b>을 쓰는 다른 차종의 등록값입니다. <b>엔진 쪽 작업에만</b> 참고하세요.</div>'
          +'<div class="s9-fbhead-n">섀시\u00b7차체 작업은 플랫폼이 달라 맞지 않을 수 있습니다.'+(titled?'':' 이 검색은 기록되어 확인 후 현재 차량 데이터로 등록됩니다.')+'</div>'
          +'</div></td></tr>';
        E.forEach(function(it){ h+=s9FbRow(v,it); }); }
      return h;
    }
    function gojangAiRow(){
      return '<tr><td colspan="5" style="padding:13px 18px;background:#fafcfb"><button type="button" id="s9LaborAiBtn" class="s9-mini-btn">\uD83E\uDD16 AI 어시스턴트에게 물어보기</button><span class="s9-muted" style="font-size:12px;margin-left:10px">원하는 작업이 안 보이면 AI에게 질문해 보세요</span></td></tr>';
    }
    function gojangTbody(v){
      var q=(S9_LB.q||'').trim();
      if(q.length<2) return '<tr class="s9-empty-row"><td colspan="5">작업명을 2자 이상 입력하면 해당 작업의 표준시간과 매뉴얼이 표시됩니다.<br><span class="s9-muted" style="font-size:12.5px">예: 마운트, 미미, 출력축, 워터펌프, 인젝터</span></td></tr>'+gojangAiRow();
      var MR=s9ManualRows(v,q);
      if(S9_LB.loading) return MR+'<tr class="s9-empty-row"><td colspan="5">검색 중...</td></tr>';
      if(S9_LB.rerr) return '<tr class="s9-empty-row"><td colspan="5">'+(S9_LB.rlock?s9SubLockHTML('labor'):esc(S9_LB.rerr))+'</td></tr>'+gojangAiRow();
      var R=S9_LB.remote||[]; var FBR=s9FallbackRows(v,S9_LB.fb,q); var SUM=(R.length||FBR)?s9SumRowHTML():'';   // [261226c] AI 요약 카드(결과가 있을 때만)
      if(!R.length) return SUM+MR+(FBR||(MR?'':'<tr class="s9-empty-row"><td colspan="5">"'+esc(q)+'" 검색 결과가 없습니다.</td></tr>'))+gojangAiRow();
      var h=SUM+MR,byc={},order=[];
      R.forEach(function(it){var c=it.category||'기타';if(!byc[c]){byc[c]=[];order.push(c);}byc[c].push(it);});
      order.forEach(function(c){
        h+='<tr class="s9-cgrp"><td colspan="5">'+esc(c)+'<span class="s9-grp-cnt">'+byc[c].length+'건</span></td></tr>';
        byc[c].forEach(function(it){
          h+='<tr class="s9-lrow"><td>'+esc(it.name)+'</td>'
            +'<td class="s9-time">'+(it.hours!=null?esc(it.hours)+'h':'-')+'</td>'
            +'<td>'+s9OneCell(s9GojangMethodCell(v,it),s9GojangExtrasCell(v,it))+'</td><td class="s9-pricecell">'+S9_NOPRICE+'</td>'
            +'<td class="s9-fixcell">'+window.s9TimeBtn('VW '+s9CarModel(v),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.category||''),(it.name||''),(it.hours!=null?it.hours:''))+'</td></tr>';
        });
      });
      if(S9_LB.rtrunc) h+='<tr><td colspan="5" class="s9-muted" style="padding:8px 18px;font-size:12px">총 '+(S9_LB.rcount||R.length)+'건 중 상위 '+R.length+'건 표시 — 검색어를 더 구체적으로 입력하세요</td></tr>';
      return h+FBR+gojangAiRow();
    }
    function bindLaborAi(){var ab=$('s9LaborAiBtn');if(ab)ab.onclick=function(){ s9AskAiAboutLabor(); };}   // [261226c] 3층 연결은 s9AskAiAboutLabor (요약 카드의 '더 물어보기'와 공용)
    // ── [작업 매뉴얼] Storage PDF 목록 (Edge Function method-docs · 엔진코드+차대로 자동 매칭) ──
    function s9MethodItems(v){ var m=v&&S9_MD[v.variant_key]; return (m&&m.items)||[]; }
    function s9MethodOk(x){ return !!(x&&(x.url||x.doc)); }
    function s9MethodFor(v,jobKey){ var it=s9MethodItems(v).filter(function(x){ return (!jobKey||x.job_key===jobKey) && s9MethodOk(x); }); return it[0]||null; }
    function s9MethodBtn(it){ if(!s9MethodOk(it)) return ''; return '<a class="s9-method" href="#" data-doc="'+esc(it.url||('structured:'+it.id))+'" data-doc-ttl="'+esc(it.title||'작업방법')+'">작업방법 \u25b8</a>'; }
    // ── [작업영상] method-docs v9 의 video 항목(Vimeo/YouTube) — 행 버튼 '작업영상 ▸' · 탭 상단 카드 목록 · 플레이어 모달 ──
    function s9VideoOk(x){ return !!(x&&x.video&&x.video.embed); }
    function s9VideoItems(v){ return s9MethodItems(v).filter(s9VideoOk); }
    function s9VideosByJob(v,jobKey,text){ text=String(text||''); return s9VideoItems(v).filter(function(x){ if(jobKey&&x.job_key===jobKey) return true; if(!x.job_match||!text) return false; try{ return new RegExp(x.job_match,'i').test(text); }catch(e){ return false; } }); }
    function s9VideoBtn(it,lab){ if(!s9VideoOk(it)) return ''; return '<a class="s9-method s9-vbtn" href="#" data-video="'+esc(String(it.id))+'" title="'+esc(it.title||'작업영상')+'">'+esc(lab||'작업방법')+'</a>'; }
    // 영상 버튼 묶음: 문서(작업방법)가 있으면 '영상', 없으면 첫 영상이 곧 '작업방법' (두 번째부터 '영상 2'…)
    function s9VideoCellBtns(vids,hasDoc){ return vids.map(function(x,i){ return s9VideoBtn(x, hasDoc?('영상'+(vids.length>1?' '+(i+1):'')):(i===0?'작업방법':('영상 '+(i+1)))); }).join(''); }
    function s9VideoBtns(v,jobKey,text,hasDoc){ return s9VideoCellBtns(s9VideosByJob(v,jobKey,text),!!hasDoc); }
    // 특이사항 버튼 묶음: 연결된 문서·영상 중 특이사항(적용 예외·작업시간 비고·규정값·주의)이 있는 것만
    function s9ExtrasBtns(items){ var its=(items||[]).filter(function(x){ return x&&x.extras&&x.extras.has; }); if(!its.length) return ''; return its.map(function(x){ var ref=x.url||('structured:'+x.id); return '<a class="s9-method" href="#" data-extras="'+esc(ref)+'">특이사항 \u25b8</a>'; }).join(''); }
    function s9VideoById(id){ var vk=state.vk, m=vk&&S9_MD[vk]; return ((m&&m.items)||[]).filter(function(x){ return String(x.id)===String(id) && s9VideoOk(x); })[0]||null; }
    function s9Dur(sec){ sec=Number(sec); if(!isFinite(sec)||sec<=0) return ''; var m=Math.floor(sec/60), s=Math.round(sec%60); if(s===60){ m++; s=0; } return m+':'+(s<10?'0':'')+s; }
    function s9VideoSub(x){ return [x.job_label, (x.labor_time_h!=null&&x.labor_time_h!==''?('S9 작업시간 '+x.labor_time_h+'h'):'')].filter(Boolean).join(' · '); }
    function s9VideoListHTML(v){ var items=s9VideoItems(v); if(!items.length) return '';   // [v6] 한 줄 띠 — 누르면 작업영상 탭
      var names=items.map(function(x){ return x.job_label||x.title||''; }).filter(Boolean); var t=names.slice(0,3).join(' · ')+(names.length>3?' 외 '+(names.length-3)+'편':'');
      return '<button type="button" class="s9-vstrip" data-vtab="videos" title="작업영상 탭 열기"><b>\u25b6 이 차량 작업영상</b><span class="c">'+items.length+'</span><span class="t">'+esc(t)+'</span><span class="go">전체 보기 \u203a</span></button>'; }
    // ── [작업영상 탭] 이 차량 영상 전부 (검색으로 거르기) · 작업시간 탭에는 한 줄 띠만 ──
    function s9VideoCard(x){ var d=s9Dur(x.video.duration);
      return '<button type="button" class="s9-vcard" data-video="'+esc(String(x.id))+'" data-q="'+esc(s9Norm([x.title,x.job_label,x.keywords,x.labor_note].join(' ')))+'"><span class="s9-vthumb"'+(x.video.thumb?' style="background-image:url(&quot;'+esc(x.video.thumb)+'&quot;)"':'')+'>'+(d?'<span class="s9-vdur">'+d+'</span>':'')+'</span><span class="s9-vtx"><b>'+esc(x.title||'작업영상')+'</b><span class="s9-vsub">'+esc(s9VideoSub(x)||'작업영상')+'</span>'+(x.labor_note?'<span class="s9-vnote">'+esc(x.labor_note)+'</span>':'')+'</span></button>'; }
    function s9VideosPanelHTML(v){ var m=v&&S9_MD[v.variant_key]; var items=s9VideoItems(v);
      if(!items.length) return '<div class="s9-vempty">'+((m&&m.loading)?'작업영상을 불러오는 중…':'이 모델에 등록된 작업영상이 없습니다.')+'</div>';
      return '<input type="search" class="s9-vq" id="s9VideoQ" placeholder="작업명·키워드로 찾기 (예: 에어 스트럿)" autocomplete="off"><div class="s9-vcards">'+items.map(s9VideoCard).join('')+'</div>'; }
    function s9VideoFilter(q){ q=s9Norm(q); root.querySelectorAll('.s9-vpanel .s9-vcard').forEach(function(c){ c.classList.toggle('s9-hide', !!q && (c.getAttribute('data-q')||'').indexOf(q)<0); }); }
    function s9VideoBadge(v){ var n=s9VideoItems(v).length; var tb=root.querySelector('.s9-tab[data-t="videos"]');
      if(!tb){ if(!n) return;   // [261226d] 영상이 뒤늦게 확인되면 숨겨 두었던 탭·패널을 '데이터 현황' 앞에 끼워 넣음
        var anchor=root.querySelector('.s9-tab[data-t="cleaning"]'), tabs=$('s9Tabs'), panels=$('s9Panels'); if(!tabs||!panels) return;
        tb=document.createElement('button'); tb.className='s9-tab'+(s9TabLock('videos',v)?' s9-tab-lock':''); tb.setAttribute('data-t','videos'); tb.innerHTML='작업영상';
        if(anchor) tabs.insertBefore(tb,anchor); else tabs.appendChild(tb);
        var pn=document.createElement('div'); pn.className='s9-panel'; pn.setAttribute('data-p','videos'); pn.innerHTML=panelHTML('videos',v);
        var ap=panels.querySelector('.s9-panel[data-p="cleaning"]'); if(ap) panels.insertBefore(pn,ap); else panels.appendChild(pn);
        tb.onclick=function(){ state.tab='videos'; tabs.querySelectorAll('.s9-tab').forEach(function(x){ x.classList.toggle('on',x.dataset.t===state.tab); }); panels.querySelectorAll('.s9-panel').forEach(function(x){ x.classList.toggle('on',x.dataset.p===state.tab); }); bindPN(); };
      }
      if(s9TabLock('videos',v)) return; var c=tb.querySelector('.c'); if(!c){ c=document.createElement('span'); c.className='c'; tb.appendChild(c); } c.textContent=n; }
    // ── [261226d] "데이터 현황 · 내 요청" 탭 (작업영상 탭 자리) — my-status(세대 데이터 현황·형제 차종·요청 집계·내 기록) ──
    var S9_STATUS_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/my-status";
    var S9_ST = {};   // generation_key → {state:'loading'|'ok'|'err', data, err, at}
    var S9_ST_NAMES={'vw_polo':'폴로','vw_golf':'골프','vw_jetta':'제타','vw_passat':'파사트','vw_cc_arteon':'CC·아테온','vw_phaeton':'페이톤','vw_troc':'티록','vw_tiguan':'티구안','vw_touareg':'투아렉','vw_atlas':'아틀라스','vw_id4':'ID.4','vw_id5':'ID.5','vw_beetle':'비틀','vw_scirocco':'시로코','vw_eos':'이오스'};
    function s9StLabel(series){ var s=String(series||''); return S9_ST_NAMES[s]||s.replace(/^[a-z]+_/,'').replace(/_/g,' ').toUpperCase(); }
    function s9StDate(x){ if(!x) return ''; var d=new Date(x); if(isNaN(d)) return String(x).slice(0,10); return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0'); }
    function s9StStatus(q){ if(q.coverage==='data') return ['답변 완료','ok']; var st=q.status; return st==='registered'?['등록 완료','ok']:st==='exported'?['담당자 확인 중','mid']:st==='skipped'?['등록 대상 아님','off']:['접수','new']; }
    function s9StCoverage(c){ return c==='data'?'등록값으로 답함':c==='sibling'?'형제 차종 준용값으로 답함':c==='est'?'AI 추정(미검증)':c==='none'?'데이터 없음':'기록됨'; }
    function s9StatusLoad(v,force){ if(!v) return; var g=v.generation_key, st=S9_ST[g];
      if(!force && st && (st.state==='loading' || (st.state==='ok' && Date.now()-st.at<60000))) { s9StatusRender(v); return; }
      S9_ST[g]={state:'loading',at:Date.now()}; s9StatusRender(v);
      fetch(S9_STATUS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:S9_CATALOG.token,series:S9_CATALOG.series,generation_key:g})})
        .then(function(r){ return r.json().then(function(d){ return {ok:r.ok,st:r.status,d:d}; }); })
        .then(function(x){ if(x.ok&&x.d&&!x.d.error) S9_ST[g]={state:'ok',data:x.d,at:Date.now()}; else S9_ST[g]={state:'err',err:(x.st===401?'접근 권한이 없습니다 (회원 토큰 확인)':(x.d&&x.d.error)||('오류 '+x.st)),at:Date.now()}; s9StatusRender(v); })
        .catch(function(){ S9_ST[g]={state:'err',err:'현황을 불러오지 못했습니다',at:Date.now()}; s9StatusRender(v); }); }
    function s9StatusRender(v){ root.querySelectorAll('[data-stpanel]').forEach(function(p){ p.innerHTML=s9StatusPanelHTML(v); }); }
    function s9ContribSend(v){
      var f=root.querySelector('#s9ContribForm'); if(!f||!v) return; var msg=f.querySelector('[data-contrib-msg]'), btn=f.querySelector('[data-contrib-send]');
      var work=(f.work.value||'').trim(), hours=parseFloat(f.hours.value), hk=f.hk.value, src=f.src.value, memo=(f.memo.value||'').trim();
      function say(t,bad){ if(msg){ msg.textContent=t; msg.classList.toggle('bad',!!bad); } }
      if(work.length<2){ say('작업명을 2자 이상 적어 주세요.',true); f.work.focus(); return; }
      if(!(hours>0&&hours<=60)){ say('시간은 0.1~60 사이(h)로 적어 주세요.',true); f.hours.focus(); return; }
      if(src==='other'&&memo.length<5){ say("근거가 '기타'이면 메모에 출처나 상황을 적어 주세요.",true); f.memo.focus(); return; }
      if(btn){ btn.disabled=true; btn.textContent='보내는 중…'; } say('');
      fetch(S9_STATUS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'contribute',token:S9_CATALOG.token,series:S9_CATALOG.series,generation_key:v.generation_key,variant_key:v.variant_key,model_label:s9FbCarLabel(v),engine_code:v.engine_code||'',work_name:work,hours:hours,hours_kind:hk,source:src,memo:memo})})
        .then(function(r){ return r.json().then(function(d){ return {ok:r.ok,d:d}; }); })
        .then(function(x){ if(x.ok&&x.d&&x.d.ok){ say(x.d.message||'접수됐어요.'); setTimeout(function(){ s9StatusLoad(v,true); },900); }
          else { say((x.d&&x.d.error)||'접수하지 못했습니다.',true); if(btn){ btn.disabled=false; btn.textContent='제안 보내기'; } } })
        .catch(function(){ say('접수하지 못했습니다. 잠시 후 다시 시도해 주세요.',true); if(btn){ btn.disabled=false; btn.textContent='제안 보내기'; } });
    }
    function s9StatusPanelHTML(v){
      var st=S9_ST[v.generation_key]||{state:'idle'};
      if(st.state==='idle'||st.state==='loading') return '<div class="s9-st-empty"><span class="s9-aisum-dot"></span>데이터 현황을 불러오는 중…</div>';
      if(st.state==='err') return '<div class="s9-st-empty">'+esc(st.err)+' <button type="button" class="s9-mini-btn" data-st-reload="1">다시 시도</button></div>';
      function tile(n,l,sub,cls){ return '<div class="s9-st-tile'+(cls?' '+cls:'')+'"><b>'+n+'</b><span>'+l+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</div>'; }
      var d=st.data, gen=d.generation||{}, rows=+d.repair_rows||0;
      var somo=laborCounts(v).somo, md=s9MethodItems(v).length, issues=s9IssuesForModel(v).length;
      var h='<div class="s9-st">';
      h+='<div class="s9-st-h"><b>이 차량 데이터 현황</b><span>'+esc(s9FbCarLabel(v))+(gen.year_label?' · '+esc(gen.year_label):'')+'</span></div>';
      h+='<div class="s9-st-grid">'
        +tile(rows.toLocaleString(),'고장수리 작업시간', rows?('공통 '+(+d.repair_common||0)+' · 엔진 '+(+d.repair_engine||0)+((d.repair_engines||[]).length?' ('+d.repair_engines.slice(0,3).map(function(e){ return esc(e.engine_key); }).join('·')+')':'')):'이 세대 표 미등록 — 형제 차종 값을 준용 중', rows?'':'warn')
        +tile(String(somo),'소모품 작업시간','엔진오일·필터·브레이크 등')
        +tile(String(md),'작업 매뉴얼·영상','작업시간 표의 작업방법 버튼')
        +tile(String(issues),'트러블노트','이 세대의 알려진 문제')
        +tile(String(+d.s9_measured||0),'S9 실측값','현장 실측 시간이 붙은 작업')
        +tile(String(+d.member_registered||0),'회원 문의로 등록','질문·요청으로 추가된 작업')
        +'</div>';
      var sib=d.siblings||[];
      h+='<div class="s9-st-h"><b>'+(rows<3?'준용 중인 형제 차종':'형제 차종 (현재 값이 없을 때 준용)')+'</b></div>';
      if(!sib.length) h+='<div class="s9-st-note">연결된 형제 차종이 없습니다. 담당자가 형제 차종을 연결하면 준용 참고가 켜집니다.</div>';
      else h+='<ul class="s9-st-list">'+sib.map(function(x){ return '<li><span class="s9-st-pri p'+(+x.priority||3)+'">'+(+x.priority||3)+'순위</span><b>'+esc(s9StLabel(x.series))+' '+esc(x.codes||x.sibling_key)+'</b>'+(x.year_label?'<span class="s9-muted">'+esc(x.year_label)+'</span>':'')+'<span>· 고장수리 '+(+x.rows||0).toLocaleString()+'행</span>'+(x.note?'<span class="s9-muted">— '+esc(x.note)+'</span>':'')+'</li>'; }).join('')+'</ul>';
      var rq=d.requests||{}, gp=d.gaps||{};
      h+='<div class="s9-st-h"><b>이 세대에 접수된 데이터 요청</b></div>';
      h+='<div class="s9-st-req"><span class="s9-st-b new">접수 '+(+rq.new||0)+'</span><span class="s9-st-b mid">담당자 확인 중 '+(+rq.exported||0)+'</span><span class="s9-st-b ok">등록 완료 '+(+rq.registered||0)+'</span><span class="s9-st-b off">검색 공백 '+(+gp.total||0)+'개 검색어</span>'+((+rq.member||0)?'<span class="s9-st-b mem">회원 제안 '+(+rq.member)+(+rq.member_registered?' · 등록 '+(+rq.member_registered):'')+'</span>':'')+'</div>';
      h+='<div class="s9-st-note">AI 질문과 결과 0건 검색은 매일 아침 담당자 리포트로 나가고, 담당자가 매뉴얼·실측으로 확인한 값만 이 차량 표에 등록됩니다. 등록되면 고장수리 검색과 AI 답변에 바로 반영됩니다.</div>';
      var rc=d.recent||[];
      if(rc.length){ h+='<div class="s9-st-h"><b>최근 30일 등록·갱신</b></div><ul class="s9-st-list">'+rc.map(function(r){ return '<li><b>'+esc(r.name)+'</b><span class="s9-time">'+(r.s9_hours!=null?esc(r.s9_hours)+'h 실측':(r.hours!=null?esc(r.hours)+'h':''))+'</span>'+(r.d?'<span class="s9-muted">'+esc(s9StDate(r.d))+'</span>':'')+'</li>'; }).join('')+'</ul>'; }
      // [261227] 회원 직접 등록 제안 — 검수 후 등록되면 열람권 1건 (DB 트리거)
      h+='<div class="s9-st-h"><b>작업시간 직접 등록 제안</b><span>알고 있는 작업시간을 보내 주세요 · 검수 후 등록되면 <b>열람권 1건</b>이 추가됩니다</span></div>';
      if(d.mine_locked) h+=s9SubLockHTML('mine');
      else { var mm=d.mine||{}; var used=+mm.contribs_today||0, lim=+d.contrib_day_limit||10;
        h+='<form class="s9-ctb" id="s9ContribForm" onsubmit="return false">'
          +'<div class="s9-ctb-car">대상 차량 <b>'+esc(s9FbCarLabel(v))+'</b>'+(gen.year_label?' <span class="s9-muted">'+esc(gen.year_label)+'</span>':'')+'</div>'
          +'<div class="s9-ctb-row"><label>작업명<input name="work" type="text" maxlength="120" placeholder="예: 엔진 우측 마운트 교환" autocomplete="off"></label>'
          +'<label class="s9-ctb-h">시간(h)<input name="hours" type="number" step="0.1" min="0.1" max="60" inputmode="decimal" placeholder="2.5"></label>'
          +'<label>구분<select name="hk"><option value="std">표준시간(매뉴얼·가이드)</option><option value="measured">실측시간(직접 작업)</option></select></label>'
          +'<label>근거<select name="src"><option value="manual">공식 매뉴얼(ElsaPro·ODIS 등)</option><option value="measured">현장 실측</option><option value="guide">공임 가이드·견적 경험</option><option value="other">기타(메모 필수)</option></select></label></div>'
          +'<div class="s9-ctb-row"><label class="s9-ctb-memo">메모 · 조건<input name="memo" type="text" maxlength="300" placeholder="예: 4MOTION 포함 · 서브프레임 내림 · ElsaPro 작업 기준" autocomplete="off"></label>'
          +'<button type="button" class="s9-ctb-send" data-contrib-send="1"'+(used>=lim?' disabled':'')+'>제안 보내기</button></div>'
          +'<div class="s9-ctb-foot"><span>오늘 '+used+'/'+lim+'건 · 중복·무관한 제안은 등록되지 않고 보상도 없습니다'+(d.member?'':' · 열람권 보상은 로그인 회원에게 지급됩니다')+'</span><span class="s9-ctb-msg" data-contrib-msg></span></div>'
          +'</form>'; }
      if(!d.mine_locked){ var m=d.mine||{}, qs=m.questions||[], gs=m.gaps||[];
        h+='<div class="s9-st-h"><b>내 질문·제안·검색 기록</b><span>최근 30건 · 모든 차종'+(+m.rewards?' · 기여 보상 '+(+m.rewards)+'건':'')+'</span></div>';
        if(!qs.length&&!gs.length) h+='<div class="s9-st-note">아직 기록이 없습니다. 고장수리 검색 결과가 없거나 AI에게 질문하거나 위에서 제안을 보내면 여기에 쌓이고, 처리 상태가 표시됩니다.</div>';
        else { h+='<div class="s9-table-wrap"><table class="s9-st-tbl"><thead><tr><th>날짜</th><th>차종</th><th>질문 · 제안 · 검색어</th><th>정리</th><th>상태</th></tr></thead><tbody>';
          qs.forEach(function(q){ var b=s9StStatus(q); var isM=q.kind==='member';
            h+='<tr'+(isM?' class="s9-st-mem"':'')+'><td>'+esc(s9StDate(q.asked_at))+'</td><td>'+esc(q.model_label||q.generation_key||'')+'</td><td>'+(isM?'<span class="s9-st-tag">직접 제안</span>':'')+esc(isM?(q.work_name||q.question||''):(q.question||''))+(isM&&q.basis?'<div class="s9-muted s9-st-sub">'+esc(String(q.basis).replace(/^회원 제안 · /,''))+'</div>':'')+'</td>'
              +'<td>'+(isM?(q.estimate_min_h!=null?'<b>'+esc(q.estimate_min_h)+'h</b>':''):esc(q.work_name||s9StCoverage(q.coverage))+(q.estimate_min_h!=null?'<span class="s9-muted"> · '+esc(q.estimate_min_h)+'~'+esc(q.estimate_max_h)+'h 추정</span>':''))+'</td>'
              +'<td><span class="s9-st-b '+b[1]+'">'+b[0]+'</span>'+(q.rewarded_at?'<span class="s9-st-b rew">열람권 +1</span>':'')+'</td></tr>'; });
          gs.forEach(function(g){ h+='<tr><td>'+esc(s9StDate(g.day))+'</td><td>'+esc(s9StLabel(g.series))+' '+esc(String(g.generation_key||'').replace(String(g.series||'')+'_','').toUpperCase())+'</td><td>'+esc(g.q||'')+'</td><td><span class="s9-muted">검색 결과 0건</span></td><td><span class="s9-st-b off">리포트 대상</span></td></tr>'; });
          h+='</tbody></table></div>'; } }
      h+='</div>'; return h;
    }
    var s9vdEl=null;
    function s9EnsureVideo(){ if(s9vdEl) return s9vdEl; s9vdEl=document.createElement('div'); s9vdEl.className='s9-vd-ov';
      s9vdEl.innerHTML='<div class="s9-vd-box"><div class="s9-vd-bar"><span class="s9-vd-ttl">작업영상</span><span class="s9-vd-r"><a class="s9-vd-open" href="#" target="_blank" rel="noopener">새 창</a><button type="button" class="s9-vd-x" data-vdx="1">\u00d7</button></span></div><div class="s9-vd-wrap"><iframe class="s9-vd-frame" src="about:blank" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="작업영상"></iframe></div><div class="s9-vd-foot"></div></div>';
      s9vdEl.addEventListener('click',function(e){ var t=e.target; if(t===s9vdEl||(t.getAttribute&&t.getAttribute('data-vdx'))) s9CloseVideo(); });
      document.addEventListener('keydown',function(e){ if((e.key==='Escape'||e.key==='Esc')&&s9vdEl.classList.contains('on')) s9CloseVideo(); });
      document.body.appendChild(s9vdEl); return s9vdEl; }
    function s9CloseVideo(){ if(!s9vdEl) return; s9vdEl.classList.remove('on'); var fr=s9vdEl.querySelector('iframe'); if(fr) fr.src='about:blank'; document.body.classList.remove('s9-pm-open'); }
    function s9OpenVideo(id){ var it=s9VideoById(id); if(!it) return; var el=s9EnsureVideo(); var fr=el.querySelector('iframe'), ttl=el.querySelector('.s9-vd-ttl'), op=el.querySelector('.s9-vd-open'), ft=el.querySelector('.s9-vd-foot');
      ttl.textContent=it.title||'작업영상'; op.href=it.video.embed||it.video.url; op.style.display='';   // 새 창: 플레이어 주소 (비메오에서 숨김 설정이어도 s9a.co.kr 에서 연 창은 재생됨)
      var sub=[it.job_label, it.labor_note||(it.labor_time_h!=null&&it.labor_time_h!==''?('S9 작업시간 '+it.labor_time_h+'h'):'')].filter(Boolean).join(' · ');
      ft.textContent=(sub?sub+' · ':'')+'구독자 전용 영상 · 외부 공유 금지';
      fr.src=it.video.embed+(it.video.embed.indexOf('?')>=0?'&':'?')+'autoplay=1'; el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    function s9JobDisp(l){ var nm=l.job_name||''; var cat=l.job_category||''; var tag=l.job_tag||''; var full=l.job_name_full||nm;
      if(!l.job_tag && /교환/.test(nm)){
        var short_=nm.replace(/\s*교환\/점검$/,'');
        if(/트랜스퍼/.test(cat)){ nm='트랜스퍼 케이스 오일 교환'; tag=short_; }
        else if(/할덱스/.test(cat)){ nm='할덱스 커플링 오일 교환'; tag=short_; }
        else if(/디퍼런셜/.test(cat)){ nm=(/리어|뒤/.test(short_)?'뒤 ':(/프론트|앞/.test(short_)?'앞 ':''))+'디퍼런셜 오일 교환'; tag=short_.replace(/\s*(리어|프론트|앞|뒤)?\s*디퍼런셜 오일$/,''); }
        if(tag===nm) tag=''; }
      return esc(nm)+(tag?'<span class="s9-opcode" title="'+esc(full)+'">'+esc(tag)+'</span>':''); }
    function s9LaborExtrasCell(v,l){
      var text=(l.job_category||'')+' '+(l.job_name||''); var k=S9_JOBKEY_BY_CAT[l.job_category||'']; var it=k?s9MethodFor(v,k):s9MethodByJob(v,text); var vids=s9VideosByJob(v,k,text);
      var xb=s9ExtrasBtns((it?[it]:[]).concat(vids));   // [261226] 소모품 행에서는 '부품 n' 버튼을 빼고 작업방법·특이사항만 (부품은 작업방법 문서 안에서 봄)
      if(!xb) return '<span class="s9-buy-soon">준비중</span>';
      return '<div class="s9-mbtns s9-mb2">'+xb+'</div>';
    }
    function s9LaborMethodCell(v,l){
      var text=(l.job_category||'')+' '+(l.job_name||''); var k=S9_JOBKEY_BY_CAT[l.job_category||'']; var vids=s9VideosByJob(v,k,text);
      if(l.method_url){ var lb=s9VideoCellBtns(vids,true); return lb?('<div class="s9-mbtns s9-mb2">'+methodSoon(l.method_url)+lb+'</div>'):methodSoon(l.method_url); }
      var it=k?s9MethodFor(v,k):s9MethodByJob(v,text); var db=it?s9MethodBtn(it):''; var vb=s9VideoCellBtns(vids,!!db);
      if(!db&&!vb) return '<span class="s9-buy-soon">준비중</span>';
      return (db&&vb)?('<div class="s9-mbtns s9-mb2">'+db+vb+'</div>'):(db||vb);
    }
    var S9_MKIND={fluid:'오일류',repair:'고장수리',inspection:'점검·조정'};
    // 오일·용량 탭 시스템명 / 작업시간 분류 → 매뉴얼 job_key (catalog_methods.job_key 와 같은 값이면 그 행에 링크가 붙음)
    var S9_JOBKEY_BY_CAT={'엔진오일':'engine_oil','자동변속기':'atf','AT':'atf','자동변속기 오일':'atf','자동변속기오일':'atf',
      '트랜스퍼 케이스':'transfer','트랜스퍼 박스':'transfer','트랜스퍼케이스 오일':'transfer',
      '디퍼런셜 오일 (앞)':'front_diff','프론트 디퍼런셜':'front_diff','앞 차축 디퍼런셜':'front_diff','앞차축 디퍼렌셜':'front_diff',
      '디퍼런셜 오일 (뒤)':'rear_diff','리어 디퍼런셜':'rear_diff',
      '냉각수':'coolant','에어컨 냉매':'refrigerant','배터리 용량':'battery','배터리 (12V)':'battery','배터리':'battery','브레이크액':'brake_fluid',
      '프론트 브레이크':'front_brake','리어 브레이크':'rear_brake','에어컨,히터 필터':'cabin_filter','에어컨, 히터 필터':'cabin_filter','연료필터':'fuel_filter'};
    function s9TransText(v){ return (v&&v.fluids||[]).filter(function(f){ return /자동변속기/.test(f.system||''); }).map(function(f){ return [f.spec,f.fluid_name,f.service_note].filter(Boolean).join(' '); }).join(' '); }
    function s9MethodByJob(v,text){ text=String(text||''); if(!text) return null;
      var it=s9MethodItems(v).filter(function(x){ if(!s9MethodOk(x)||!x.job_match) return false; try{ return new RegExp(x.job_match,'i').test(text); }catch(e){ return false; } }); return it[0]||null; }
    function s9MethodByRef(ref){ var vk=state.vk, m=vk&&S9_MD[vk]; return ((m&&m.items)||[]).filter(function(x){ return x.url===ref || ('structured:'+x.id)===ref; })[0]||null; }
    function s9MethodTitleByUrl(url){ var it=s9MethodByRef(url); return it?it.title:''; }
    function s9FluidSlot(v,f){ return ''; }   // 작업방법은 작업시간·매뉴얼 탭에 모음 (오일·용량 탭·가격표에는 표시하지 않음)
    function s9GojangMethodCell(v,it){ var text=(it.category||'')+' '+(it.name||''); var m=s9MethodByJob(v,text); var db=m?s9MethodBtn(m):''; var vb=s9VideoBtns(v,'',text,!!db);
      if(!db&&!vb) return '<span class="s9-buy-soon">준비중</span>'; return (db&&vb)?('<div class="s9-mbtns s9-mb2">'+db+vb+'</div>'):(db||vb); }
    function s9GojangExtrasCell(v,it){ var text=(it.category||'')+' '+(it.name||''); var m=s9MethodByJob(v,text); var xb=s9ExtrasBtns((m?[m]:[]).concat(s9VideosByJob(v,'',text)));
      return xb?('<div class="s9-mbtns s9-mb2">'+xb+'</div>'):'<span class="s9-buy-soon">준비중</span>'; }
        function s9DocHTML(it){ var d=it.doc||{}; var esc_=esc; var h='<div class="s9-dv-doc">';
      if(d.summary) h+='<div>'+esc_(d.summary)+'</div>';
      if((d.warnings||[]).length) h+=d.warnings.map(function(w){ return '<div class="s9-dv-warn">\u26a0 '+esc_(w)+'</div>'; }).join('');
      if((d.specs||[]).length) h+='<h4>규정값</h4><table>'+d.specs.map(function(s){ return '<tr><td>'+esc_(s.name)+'</td><td><b>'+esc_(s.value)+'</b> '+esc_(s.unit||'')+(s.verified?'':' <span class="sm">(미확인)</span>')+'</td></tr>'; }).join('')+'</table>';
      if((d.parts||[]).length) h+='<h4>부품</h4><table>'+d.parts.map(function(p){ return '<tr><td>'+esc_(p.name)+'</td><td>'+esc_(p.part_no||'')+'</td><td>'+esc_(p.qty||'')+'</td></tr>'; }).join('')+'</table>';
      if((d.tools||[]).length) h+='<h4>전용공구</h4><table>'+d.tools.map(function(t){ return '<tr><td>'+esc_(t.name)+'</td><td>'+esc_(t.tool_no||'')+'</td></tr>'; }).join('')+'</table>';
      h+='<h4>작업 단계 ('+(d.steps||[]).length+')</h4>'+(d.steps||[]).map(function(s,i){ return '<div class="s9-dv-step"><b>'+(i+1)+'</b><div style="flex:1;min-width:0">'+esc_(s.text)+(s.caution?'<div class="c">\u26a0 '+esc_(s.caution)+'</div>':'')+(s.photo_url?'<img src="'+esc_(s.photo_url)+'" alt="" loading="lazy">':'')+'</div></div>'; }).join('');
      if((d.source_files||[]).length){ var n0=(d.steps||[]).length; h+='<h4>참고 자료 ('+d.source_files.length+')</h4>'+d.source_files.map(function(f,i){ return '<div class="s9-dv-step"><b>'+(n0+i+1)+'</b><div style="flex:1;min-width:0">'+esc_(f.note||f.name||'')+(f.url?'<img src="'+esc_(f.url)+'" alt="" loading="lazy">':'')+'</div></div>'; }).join(''); }
      h+='<div class="sm" style="margin-top:12px">'+(d.author_name?'작성 '+esc_(d.author_name)+' · ':'')+'구독자 전용 자료 · 외부 공유 금지</div></div>'; return h; }
    function s9MethodListHTML(v){ var items=s9MethodItems(v).filter(function(x){ return s9MethodOk(x)||s9VideoOk(x); }); if(!items.length) return '';
      return '<div class="s9-mlist-hd">작업 매뉴얼<span class="c">'+items.length+'</span></div>'+items.map(function(x){
        var sub=[x.job_label, x.source_doc, (x.pages?x.pages+'쪽':''), x.exclude_note, (x.tools_note?('전용공구: '+x.tools_note):'')].filter(Boolean).join(' · ');
        return '<div class="s9-mlist-row"><span class="s9-mkind s9-mkind-'+esc(x.kind||'fluid')+'">'+esc(S9_MKIND[x.kind]||'매뉴얼')+(x.doc_type==='structured'?' · 자체':(x.doc_type==='video'?' · 영상':''))+'</span><div class="s9-mlist-tx"><b>'+esc(x.title)+'</b>'+(sub?'<div class="s9-mlist-sub">'+esc(sub)+'</div>':'')+'</div>'+(s9VideoOk(x)?s9VideoBtn(x):s9MethodBtn(x))+'</div>'; }).join(''); }
    function s9MethodRefresh(v){
      root.querySelectorAll('[data-mslot]').forEach(function(el){ el.innerHTML=s9MethodBtn(s9MethodFor(v,el.getAttribute('data-mslot'))); });
      root.querySelectorAll('[data-mlist]').forEach(function(el){ el.innerHTML=s9MethodListHTML(v); });
      root.querySelectorAll('[data-vlist]').forEach(function(el){ el.innerHTML=s9VideoListHTML(v); });
      root.querySelectorAll('[data-vpanel]').forEach(function(el){ el.innerHTML=s9VideosPanelHTML(v); });
      s9VideoBadge(v);
      laborRefresh(v);
    }
    function s9LoadMethods(v){
      if(!v) return; var vk=v.variant_key, m=S9_MD[vk];   // [261205] 전기차도 조회 (작업영상은 연료와 무관)
      if(m && (m.loading || (m.items && Date.now()-m.at<50*60*1000))) return;   // 50분 캐시 (열람 주소는 1시간 유효)
      S9_MD[vk]={loading:true, items:null, at:Date.now()};
      var g=genOf(v.generation_key)||{};
      fetch(S9_METHOD_DOCS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:S9_CATALOG.token, series:S9_CATALOG.series, variant_key:((s9PerVariant()&&s9VarState(v)==='ok')?vk:undefined), engine_code:v.engine_code||'', codes:g.codes||'', model_type:v.model_type||'', trans:s9TransText(v)})})
        .then(function(r){ return r.ok?r.json():{items:[]}; })
        .then(function(d){ S9_MD[vk]={loading:false, items:(d&&d.items)||[], synonyms:(d&&d.synonyms)||[], at:Date.now()}; if(state.view==='detail'&&state.vk===vk) s9MethodRefresh(v); })
        .catch(function(){ S9_MD[vk]={loading:false, items:[], at:0}; });
    }
    // ── [매뉴얼] 고장수리 화면 — 매뉴얼 작업 행 (작업시간·작업방법·특이사항·수정요청), 동의어 표로 검색어 맞춤 ──
    function s9Norm(s){ return String(s||'').toLowerCase().replace(/[\s\-_·,./()]/g,''); }
    function s9SynTokens(v,q){ var m=v&&S9_MD[v.variant_key]; var syn=(m&&m.synonyms)||[]; var nq=s9Norm(q); var out={}; out[nq]=1;
      syn.forEach(function(r){ var sl=s9Norm(r.slang), sts=String(r.standards||'').split(',').map(s9Norm).filter(Boolean);
        if(sl && nq.indexOf(sl)>=0){ sts.forEach(function(t){ out[t]=1; out[nq.replace(sl,t)]=1; }); }
        sts.forEach(function(t){ if(t && nq.indexOf(t)>=0){ out[sl]=1; } }); });
      return Object.keys(out).filter(function(t){ return t.length>=2; }); }
    function s9ManualMatch(v,it,q){ if(!q) return true; var toks=s9SynTokens(v,q); var hay=s9Norm([it.title,it.keywords,it.job_label,it.job_key].join(' '));
      var re_=null; try{ re_=it.job_match?new RegExp(it.job_match,'i'):null; }catch(e){}
      return toks.some(function(t){ return hay.indexOf(t)>=0 || (re_&&re_.test(t)); }); }
    function s9ExtrasHTML(it){ var x=it.extras||{}; var h='<div class="s9-dv-doc s9-dv-ex">';
      if(it.video&&it.labor_time_h!=null&&it.labor_time_h!=='') h+='<h4>S9 작업시간</h4><div><b>'+esc(it.labor_time_h)+'h</b>'+(it.job_label?' · '+esc(it.job_label):'')+'</div>';
      if((x.warnings||[]).length) h+='<h4>주의사항</h4>'+x.warnings.map(function(w){ return '<div class="s9-dv-warn">\u26a0 '+esc(w)+'</div>'; }).join('');
      if((x.specs||[]).length) h+='<h4>규정값</h4><table>'+x.specs.map(function(s){ return '<tr><td>'+esc(s.name)+'</td><td><b>'+esc(s.value)+'</b> '+esc(s.unit||'')+(s.verified===false?' <span class="sm">(미확인)</span>':'')+'</td></tr>'; }).join('')+'</table>';
      if((x.tools||[]).length) h+='<h4>전용공구</h4><table>'+x.tools.map(function(t){ return '<tr><td>'+esc(t.name)+'</td><td>'+esc(t.tool_no||'')+'</td></tr>'; }).join('')+'</table>';
      if(x.exclude_note) h+='<h4>적용 예외</h4><div>'+esc(x.exclude_note)+'</div>';
      if(x.labor_note) h+='<h4>작업시간 비고</h4><div>'+esc(x.labor_note)+'</div>';
      return h+'</div>'; }
    // ── 사진 확대 보기 (작업방법·원본 자료의 사진을 누르면 전체 화면, 한 번 더 누르면 실제 크기) ──
    var s9lbEl=null;
    function s9EnsureLightbox(){ if(s9lbEl) return s9lbEl; s9lbEl=document.createElement('div'); s9lbEl.className='s9-lb-ov';
      s9lbEl.innerHTML='<div class="s9-lb-bar"><a class="s9-lb-open" href="#" target="_blank" rel="noopener">새 창</a><button type="button" class="s9-lb-x">닫기 \u00d7</button></div><div class="s9-lb-body"><img alt=""></div>';
      s9lbEl.addEventListener('click',function(e){ var t=e.target; if(t.classList.contains('s9-lb-x')||t===s9lbEl||t.classList.contains('s9-lb-body')){ s9lbEl.classList.remove('on','zoom'); s9lbEl.querySelector('img').src=''; return; } if(t.tagName==='IMG'){ s9lbEl.classList.toggle('zoom'); } });
      document.body.appendChild(s9lbEl); return s9lbEl; }
    function s9OpenLightbox(src){ if(!src) return; var el=s9EnsureLightbox(); el.querySelector('img').src=src; el.querySelector('.s9-lb-open').href=src; el.classList.remove('zoom'); el.classList.add('on'); el.scrollTop=0; }
    function s9OpenParts(ref){ var it=s9MethodByRef(ref); if(!it) return; var ps=(it.doc&&it.doc.parts)||[]; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=(it.title||'')+' · 부품'; op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display='';
      pv.innerHTML='<div class="s9-dv-doc"><table><thead><tr><th>부품명</th><th>품번</th><th>수량</th></tr></thead><tbody>'+ps.map(function(p){ return '<tr><td>'+esc(p.name||'')+'</td><td>'+esc(p.part_no||'')+'</td><td>'+esc(p.qty||'')+'</td></tr>'; }).join('')+'</tbody></table><div class="sm" style="margin-top:10px">품번은 매뉴얼 작성자가 적은 값입니다. 구매는 소모품 탭의 구매 링크를 이용하세요.</div></div>'; pv.scrollTop=0; el.classList.add('on'); el._seq=(el._seq||0)+1; }
    function s9OpenExtras(ref){ var it=s9MethodByRef(ref); if(!it) return; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=(it.title||'')+' · 특이사항'; op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML=s9ExtrasHTML(it); pv.scrollTop=0; el.classList.add('on'); el._seq=(el._seq||0)+1; }
    function s9ManualRow(v,it){ var ref=it.url||('structured:'+it.id); var ex=it.extras&&it.extras.has;
      var mBtn=(s9MethodOk(it)?'<a class="s9-method" href="#" data-doc="'+esc(ref)+'" data-doc-ttl="'+esc(it.title||'')+'">작업방법 \u25b8</a>':(s9VideoOk(it)?s9VideoBtn(it):'<span class="s9-buy-soon">준비중</span>'));
      var parts=(it.doc&&it.doc.parts)||[]; var xBtn='<div class="s9-mbtns">'+(ex?'<a class="s9-method" href="#" data-extras="'+esc(ref)+'">특이사항 \u25b8</a>':'<span class="s9-buy-soon">준비중</span>')+(parts.length?'<a class="s9-method" href="#" data-parts="'+esc(ref)+'">부품 '+parts.length+' \u25b8</a>':'')+'</div>';
      var ap=(it.doc&&it.doc.applies)||[]; var tgt=ap.length?ap.slice(0,4).map(function(a){ return [a.engine,a.chassis].filter(Boolean).join(' · '); }).filter(Boolean).join(', ')+(ap.length>4?' 외':''):(it.job_label||'-');
      var upd=(it.doc&&it.doc.reviewed_at)?String(it.doc.reviewed_at).slice(0,10):'';
      var lt=it.labor_time_h; if(lt==null||lt===''){ var sp=((it.extras&&it.extras.specs)||[]).filter(function(x){ return /^작업\s*시간$/.test(String(x.name||'').trim()); })[0]; if(sp&&isFinite(parseFloat(sp.value))) lt=parseFloat(sp.value); }
      var hrs=(lt!=null&&lt!=='')?(esc(lt)+'h'):'-';
      return '<tr class="s9-lrow s9-mrow"><td>'+esc(it.title)+'<span class="s9-mbadge">'+esc((S9_MKIND[it.kind]||'매뉴얼')+(it.doc_type==='structured'?' · 자체':(it.doc_type==='video'?' · 영상':' · 캡처')))+'</span></td>'
        +'<td class="s9-time">'+hrs+'</td><td>'+s9OneCell(mBtn,xBtn)+'</td><td class="s9-pricecell">'+S9_NOPRICE+'</td>'
        +'<td class="s9-fixcell">'+window.s9TimeBtn('VW '+s9CarModel(v),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.job_label||'매뉴얼'),(it.title||''),(lt!=null?lt:''))+'</td></tr>'; }
    function s9ManualRows(v,q){ var items=s9MethodItems(v).filter(function(x){ return (s9MethodOk(x)||s9VideoOk(x)) && s9ManualMatch(v,x,q); }); if(!items.length) return '';
      return '<tr class="s9-mhead"><td colspan="5">'+(q?'매뉴얼 작업':'이 차량 매뉴얼 작업')+' <span class="s9-grp-cnt">'+items.length+'건</span></td></tr>'+items.map(function(x){ return s9ManualRow(v,x); }).join(''); }
    function laborTbody(v){
      if(S9_LB.major==='gojang') return gojangTbody(v);
      var nq=(S9_LB.q||'').toLowerCase().replace(/\s+/g,'');
      var groups=laborGroupOrder(v,S9_LB.major), byg={};
      (v.labor||[]).forEach(function(l){if(laborMajorOf(l)!==S9_LB.major)return;var g=l.job_category||'기타';(byg[g]=byg[g]||[]).push(l);});
      function match(l){return !nq||[l.job_category,l.job_name,l.job_name_full,l.job_tag,l.related_part_category,l.related_part_no,l.code,l.op_code].filter(Boolean).join(' ').toLowerCase().replace(/\s+/g,'').indexOf(nq)>=0;}
      var any=false,h='',usedP={};
      groups.forEach(function(g){
        var items=(byg[g]||[]).filter(match); if(!items.length)return; any=true;
        var open=nq?true:((g in S9_LB.open)?S9_LB.open[g]:(S9_LB.major==='somo'));
        h+='<tr class="s9-grp" data-grp="'+esc(g)+'"><td colspan="5"><span class="s9-grp-ar">'+(open?'▾':'▸')+'</span>'+esc(g)+'<span class="s9-grp-cnt">'+items.length+'건</span></td></tr>';
        if(open){items.forEach(function(l){
          var mk=S9_JOBKEY_BY_CAT[l.job_category||'']; var mit=mk?s9MethodFor(v,mk):s9MethodByJob(v,(l.job_category||'')+' '+(l.job_name||'')); var mh=(mit&&mit.labor_time_h!=null&&mit.labor_time_h!=='')?mit.labor_time_h:null;
          var showH=(mh!=null)?mh:l.labor_time_h;   // 매뉴얼에 작업시간이 있으면 매뉴얼 값이 우선
          h+='<tr class="s9-lrow"><td>'+s9JobDisp(l)+(l.related_part_no?'<span class="s9-opcode">'+esc(l.related_part_no)+'</span>':'')+'</td>'
            +'<td class="s9-time">'+(showH!=null?esc(showH)+'h':'-')+(mh!=null?'<span class="s9-mbadge" title="매뉴얼에 적힌 작업시간'+(l.labor_time_h!=null&&String(l.labor_time_h)!==String(mh)?' (표준 '+esc(l.labor_time_h)+'h)':'')+'">매뉴얼</span>':'')+'</td>'
            +'<td>'+s9OneCell(s9LaborMethodCell(v,l),s9LaborExtrasCell(v,l))+'</td>'
            +'<td class="s9-pricecell">'+s9LaborPriceCell(v,l,usedP)+'</td>'+'<td class="s9-fixcell">'+window.s9TimeBtn('VW '+s9CarModel(v), ((v&&v.engine_code)||''), ((v&&v.generation_key)||''), (l.job_category||''), (mh!=null?(mit.title||l.job_name||''):(l.job_name||'')), (showH!=null?showH:''))+'</td></tr>';
        });}
      });
      var PG='가격표 안내', po=s9PriceOnlyItems(v).filter(function(x){ return !nq||(x.name+(x.f.system||'')+(x.f.fluid_name||'')).toLowerCase().replace(/\s+/g,'').indexOf(nq)>=0; });
      if(po.length){ any=true; var pOpen=nq?true:((PG in S9_LB.open)?S9_LB.open[PG]:true);
        h+='<tr class="s9-grp" data-grp="'+esc(PG)+'"><td colspan="5"><span class="s9-grp-ar">'+(pOpen?'▾':'▸')+'</span>'+esc(PG)+'<span class="s9-grp-cnt">'+po.length+'건</span></td></tr>';
        if(pOpen){ po.forEach(function(x){ var pl={job_category:x.f.system,job_name:x.name};
          h+='<tr class="s9-lrow s9-prow"><td>'+esc(x.name)+'</td><td class="s9-time">-</td><td>'+s9OneCell(s9LaborMethodCell(v,pl),s9LaborExtrasCell(v,pl))+'</td>'
            +'<td class="s9-pricecell">'+priceCellFluid(v,x.f,x.fi)+'</td><td class="s9-fixcell">'+S9_NOPRICE+'</td></tr>'; }); } }
      if(!any)return '<tr class="s9-empty-row"><td colspan="5">'+((S9_LB.major==='gojang'&&!S9_LABOR_OK&&!nq)?'작업시간(고장수리) 데이터를 불러오지 못했습니다. 잠시 후 새로고침(Ctrl+F5) 해주세요.':(nq?'검색 결과가 없습니다.':'소모품 작업시간 데이터는 준비 중입니다.'))+'</td></tr>';
      return h;
    }
    function bindLaborGrp(v){var p=$('s9Panels');if(!p)return;
      p.querySelectorAll('.s9-grp[data-grp]').forEach(function(tr){tr.onclick=function(){var g=tr.getAttribute('data-grp');var cur=(g in S9_LB.open)?S9_LB.open[g]:(S9_LB.major==='somo');S9_LB.open[g]=!cur;laborRefresh(v);};});}
    function laborHead(){ return '<tr><th>작업명</th><th>표준시간</th><th>작업방법 · 특이사항</th><th>가격</th><th>수정요청</th></tr>'; }
    function laborRefresh(v){var h=$('s9LaborHead');if(h)h.innerHTML=laborHead();var b=$('s9LaborBody');if(b){b.innerHTML=laborTbody(v);bindLaborGrp(v);bindPN();bindLaborAi();bindPrice();s9SumMark();}}
    function nod(m){return `<table><tbody><tr class="s9-empty-row"><td colspan="7">${m}</td></tr></tbody></table>`;}
    // ── S9 트러블노트(이 세대의 알려진 문제·해결) — known-issues Edge Function (catalog_known_issues 테이블) ──
    var S9_ISSUES_URL = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/known-issues';
    var S9_ISSUES = [];          // 이 시리즈의 published 항목
    var S9_KI_OPEN = false;      // 목록 화면 띠 펼침 상태
    function s9IssueApplies(it, v){
      if(!v) return true;
      if(it.generation_key && it.generation_key!==v.generation_key) return false;
      if(it.fuel && it.fuel!==v.fuel) return false;
      var ec=it.engine_codes||[];
      if(ec.length){
        var mine=String(v.engine_code||'').toUpperCase().split(/[\s,\/]+/).filter(Boolean);
        if(!ec.some(function(c){ c=String(c).toUpperCase(); return mine.some(function(m){ return m===c||m.indexOf(c)===0; }); })) return false;
      }
      return true;
    }
    var S9_ITEM_BASE = 'https://s9a.co.kr/vw_item/?idx=';   // 폭스바겐 상품(판매) 페이지. product_url 에 숫자(idx)만 적어도 주소가 됨
    function s9IssueUrl(it){ var u=String(it.product_url||'').trim(); if(!u) return ''; if(/^\d+$/.test(u)) return S9_ITEM_BASE+u; if(/^idx=\d+$/i.test(u)) return S9_ITEM_BASE+u.replace(/^idx=/i,''); if(/^\/?vw_item/i.test(u)) return 'https://s9a.co.kr/'+u.replace(/^\//,''); return u; }      // 상품 버튼: 상품 주소가 있을 때만
    function s9IssuesForGen(gk){ return S9_ISSUES.filter(function(it){ return !it.generation_key||it.generation_key===gk; }); }
    function s9IssuesForModel(v){ return v?S9_ISSUES.filter(function(it){ return s9IssueApplies(it,v); }):[]; }
    function s9IssueCard(it, v, lockMode){   // lockMode: '' 전체 · 'sub' 구독 안내 · 'var' 차종을 열면 보임 — [2026-12-22] 제목·증상은 모두에게, 원인·해결은 구독 회원에게
      var lm=lockMode||(s9SubLocked()?'sub':it.locked?'var':'');   // 구독 등급이 아니면 항상 안내 줄(서버가 locked 표시를 빠뜨려도)
      var codes=(it.fault_codes||[]).map(function(c){ return '<span class="s9-ki-code">'+esc(c)+'</span>'; }).join('');
      var tags='';
      if(it.coding_required) tags+='<span class="s9-ki-tag cod">코딩 필요</span>';
      if(it.level) tags+='<span class="s9-ki-tag lv-'+esc(it.level)+'">'+esc(it.level)+'</span>';
      if(it.source) tags+='<span class="s9-ki-tag'+(/S9/i.test(it.source)?' s9':'')+'">'+esc(it.source)+'</span>';
      var scope=[]; if((it.engine_codes||[]).length) scope.push('엔진 '+it.engine_codes.join(', ')); if(it.fuel) scope.push(FUELKR[it.fuel]||it.fuel);
      if(scope.length) tags+='<span class="s9-ki-tag">'+esc(scope.join(' · '))+'</span>';
      var rows=(lm?[['증상',it.symptoms]]:[['증상',it.symptoms],['원인',it.cause],['해결',it.solution],['코딩',it.coding_required?it.coding_note:''],['비고',it.note]]).filter(function(r){ return r[1]; });
      var lockRow=lm==='sub'?'<button type="button" class="s9-ki-lockrow" data-s9-sub="issues"><span class="tx">\uD83D\uDD12 원인 · 해결 방법은 구독 회원 전용입니다</span><span class="go">구독 안내 보기 \u203A</span></button>'
        :lm==='var'?'<div class="s9-ki-lockrow"><span class="tx">\uD83D\uDD12 원인 · 해결 방법은 이 차종을 열면 보입니다</span></div>':'';
      var foot='';
      if(lm) return '<div class="s9-ki-card'+(v&&s9IssueApplies(it,v)?' hit':'')+'" data-ki="'+esc(it.id)+'"><div class="s9-ki-head"><span class="s9-ki-title">'+esc(it.title)+'</span>'+codes+tags+'</div>'
        +(rows.length?'<dl class="s9-ki-body">'+rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'; }).join('')+'</dl>':'')+lockRow+'</div>';
      var url=s9IssueUrl(it);
      if(url) foot+='<a class="s9-buy" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(it.product_name||'해결 상품 보기')+' ▸</a>';
      else if(it.product_name) foot+='<span class="s9-soon" title="상품 준비중">'+esc(it.product_name)+' 준비중</span>';
      if(it.case_url) foot+='<a class="s9-ki-more" href="'+esc(it.case_url)+'" target="_blank" rel="noopener">자세히 보기</a>';   // 정비사례(입고 기록) 글
      if(it.labor_hours!=null) foot+='<span class="s9-time">작업 '+esc(it.labor_hours)+'h</span>';
      return '<div class="s9-ki-card'+(v&&s9IssueApplies(it,v)?' hit':'')+'" data-ki="'+esc(it.id)+'"><div class="s9-ki-head"><span class="s9-ki-title">'+esc(it.title)+'</span>'+codes+tags+'</div>'
        +'<dl class="s9-ki-body">'+rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'; }).join('')+'</dl>'
        +(foot?'<div class="s9-ki-foot">'+foot+'</div>':'')+'</div>';
    }
    function s9IssuesPanel(v, lk){   // lk: 이 차종의 탭 잠금 상태('' · 'sub' · 그 밖은 열람권 회원이 아직 열지 않은 차종)
      var list=s9IssuesForModel(v);
      if(!list.length) return '<div class="s9-ki-empty">이 모델에 등록된 트러블노트가 없습니다.</div>';
      var lm=lk==='sub'?'sub':lk?'var':'';
      return '<div class="s9-ki-panel">'+list.map(function(it){ return s9IssueCard(it,v,lm); }).join('')+'</div>';
    }
    function s9RenderIssueStrip(){
      var el=$('s9IssueStrip'); if(!el) return;
      var list=s9IssuesForGen(state.gen);
      if(!list.length){ el.innerHTML=''; el.classList.add('s9-hide'); return; }
      var g=(DATA.generations||[]).find(function(x){ return x.generation_key===state.gen; }); var code=g?String(g.codes||'').split(' / ')[0]:'';
      el.classList.remove('s9-hide'); el.classList.toggle('open', S9_KI_OPEN);
      el.innerHTML='<button type="button">⚠ '+(code?esc(code)+' 트러블노트':'이 세대의 트러블노트')+' <span class="n">'+list.length+'</span><span class="ar">'+(S9_KI_OPEN?'접기 ▴':'펼치기 ▾')+'</span></button>'
        +'<div class="s9-ki-list">'+list.map(function(it){ return s9IssueCard(it,null); }).join('')+'</div>';
      el.querySelector('button').onclick=function(){ S9_KI_OPEN=!S9_KI_OPEN; s9RenderIssueStrip(); };
    }
    async function s9LoadIssues(){
      try{
        var res=await fetch(S9_ISSUES_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:s9GetToken(),series:S9_CATALOG.series})});
        var payload=await res.json();
        if(!res.ok||payload.error) throw new Error(payload.error||('HTTP '+res.status));
        S9_ISSUES=Array.isArray(payload.items)?payload.items:[];
      }catch(err){ console.warn('[S9] 알려진 문제 로드 실패', err); S9_ISSUES=[]; }
      index=null;            // 통합 검색 색인에 알려진 문제 포함
      if(state.view==='browse') s9RenderIssueStrip(); else if(state.view==='detail') renderDetail();
    }
    function panelHTML(key,v){
      var s9lk=s9TabLock(key,v);   // [구독 R&D 2026-12-21]
      if(key==='issues') return ((s9lk&&s9lk!=='sub')?s9SubStateHTML(s9lk,v):'')+s9IssuesPanel(v,s9lk);   // [2026-12-22] 트러블노트: 제목·증상은 잠그지 않음
      if(s9lk==='sub') return '<div class="s9-sub-wrap">'+s9SubLockHTML(key)+'</div>';
      if(s9lk) return s9SubStateHTML(s9lk,v);
      if(key==='videos') return '<div class="s9-vpanel" data-vpanel>'+s9VideosPanelHTML(v)+'</div>';
      if(key==='status') return '<div class="s9-stpanel" data-stpanel>'+s9StatusPanelHTML(v)+'</div>';   // [261226d]
      if(key==='spec'){
        const rows=[['모델',v.model_type],['엔진코드',v.engine_code],['연료',FUELKR[v.fuel]||v.fuel],
          ['배기량',v.capacity_cc?Number(v.capacity_cc).toLocaleString()+' cc':null],
          ['엔진형식',v.engine_type],['기통',v.cylinders],['최고출력',v.power],
          ['변속기',s9TransSpec(v)],['구동방식',v.fuel==='Electric'?'':s9DriveLabel(v)],
          ['연식',v.model_year]].filter(r=>r[1]);
        return `<div class="s9-table-wrap"><table><tbody>${rows.map(r=>`<tr><td class="s9-spec-th">${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div><div class="s9-mlist" data-mlist>${s9MethodListHTML(v)}</div>`;
      }
      if(key==='consumables'){
        if(!v.consumables.length) return nod('등록된 소모품 정보가 없습니다.');
        return `<div class="s9-table-wrap"><table><thead><tr><th>분류</th><th>부품명</th><th>OEM 품번</th><th>구매</th></tr></thead><tbody>${
          v.consumables.map(c=>`<tr><td>${esc(c.part_category)}</td><td>${esc(c.part_name)}</td><td>${pn(c.oem_part_no)}</td><td>${buyBtn(c)}</td></tr>`).join('')}</tbody></table></div>`;
      }
      if(key==='fluids'){
        if(!v.fluids.length) return nod('등록된 오일·용량 정보가 없습니다.');
        return `<div class="s9-table-wrap"><table class="s9-fluids"><thead><tr><th>시스템</th><th>유종</th><th>스펙/점도</th><th>용량</th><th>비고</th><th>수정요청</th></tr></thead><tbody>${
          v.fluids.map((f,fi)=>`<tr><td>${esc(f.system)}</td><td>${esc(f.fluid_name)||'-'}</td>
          <td>${[f.spec,f.viscosity].filter(Boolean).map(esc).join(' / ')||'-'}</td>
          <td>${f.capacity!=null?`<span class="s9-time">${esc(f.capacity)} ${esc(f.unit)||''}</span>`:'<span class="s9-muted">-</span>'}</td>
          <td class="s9-muted s9-fnote">${f.service_note?`<span class="s9-fnote-t" title="${esc(f.service_note)}">${esc(f.service_note)}</span>`:'-'}</td>
          <td class="s9-fixcell">${window.s9FixBtn(v.variant_key, ("VW "+s9CarModel(v)+" ("+(v.engine_code||'')+")"), f.system, (f.fluid_name||''), ([f.spec,f.viscosity].filter(Boolean).join(" / ")), (f.capacity!=null?((f.capacity+" "+(f.unit||'')).trim()):''))}</td></tr>`).join('')}</tbody></table></div>`;
      }
      if(key==='labor'){
        const cc=laborCounts(v);
        return `<div class="s9-lb-top">
            <div class="s9-lb-tog">
              <button type="button" class="s9-lb-major ${S9_LB.major==='somo'?'on':''}" data-major="somo">소모품 <span class="c">${cc.somo}</span></button>
              <button type="button" class="s9-lb-major ${S9_LB.major==='gojang'?'on':''}" data-major="gojang">고장수리 <span class="c">검색</span></button>
            </div>
            <input id="s9LaborSearch" class="s9-inline-search" type="text" placeholder="${S9_LB.major==='gojang'?'작업명을 검색하면 해당 작업시간만 표시됩니다':'작업그룹·작업명·작업코드로 검색'}" value="${esc(S9_LB.q)}">
            ${S9_LB.major==='gojang'?'':'<div class="s9-lb-exp"><button type="button" class="s9-lb-xp" data-xp="open">전체 펼치기</button><button type="button" class="s9-lb-xp" data-xp="close">전체 접기</button></div>'}
          </div>
          <div class="s9-vlist" data-vlist>${s9VideoListHTML(v)}</div>
          <div class="s9-table-wrap"><table class="s9-labor-tbl"><colgroup><col style="width:38%"><col style="width:11%"><col style="width:26%"><col style="width:13%"><col style="width:12%"></colgroup><thead id="s9LaborHead">${laborHead()}</thead>
          <tbody id="s9LaborBody">${laborTbody(v)}</tbody></table></div>`;
      }
      if(key==='cleaning'){
        const rows=v.cleaning||[];
        const body = rows.length ? rows.map(c=>`<tr>
            <td>${esc(c.content)}</td>
            <td class="s9-time">${c.labor_time_h!=null&&c.labor_time_h!==''?esc(c.labor_time_h)+'h':'-'}</td>
            <td>${c.cost!=null&&c.cost!==''?esc(c.cost):'<span class="s9-muted">-</span>'}</td>
            <td>${methodLink(c.content,c.method_url)}</td><td class="s9-fixcell">${window.s9TimeBtn("VW "+s9CarModel(v), (v.engine_code||''), "", "클리닝", (c.content||''), (c.labor_time_h!=null?c.labor_time_h:''))}</td></tr>`).join('')
          : `<tr class="s9-empty-row"><td colspan="5">클리닝 작업 데이터는 준비 중입니다.</td></tr>`;
        return `<div class="s9-table-wrap"><table><thead><tr><th>작업내용</th><th>작업시간</th><th>작업비용</th><th>작업방법</th><th>수정요청</th></tr></thead><tbody>${body}</tbody></table></div>`;
      }
    }
    function renderDetail(){
      const v=DATA.variants[state.vk];
      const counts={spec:'',issues:s9IssuesForModel(v).length,consumables:v.consumables.length,fluids:v.fluids.length,labor:v.labor.length,videos:s9VideoItems(v).length,status:'',cleaning:v.cleaning.length};
      const TABS_ON=TABS.filter(t=>!t.hide0||counts[t.key]>0);   // [261226d] 작업영상은 영상이 있을 때만
      if(state.tab==='videos'&&!TABS_ON.some(t=>t.key==='videos')) state.tab='labor';
      $('s9Bar').innerHTML = [`<b>VW ${esc(s9CarModel(v))}</b>`, esc(v.engine_code), (FUELKR[v.fuel]||esc(v.fuel))].filter(Boolean).join(' · ');
      $('s9Tabs').innerHTML = TABS_ON.map(t=>{ const L = t.key==='issues'?'':s9TabLock(t.key,v);   // 잠금 탭은 건수 대신 자물쇠 (트러블노트는 제목·증상이 공개라 건수)
        return `<button class="s9-tab ${state.tab===t.key?'on':''}${L?' s9-tab-lock':''}" data-t="${t.key}">${t.label}${(L==='sub'||L==='over')?'<span class="c s9-lockc">\uD83D\uDD12</span>':L?'':(counts[t.key]!==''?`<span class="c">${counts[t.key]}</span>`:'')}</button>`; }).join('');
      $('s9Panels').innerHTML = TABS_ON.map(t=>`<div class="s9-panel ${state.tab===t.key?'on':''}" data-p="${t.key}">${panelHTML(t.key,v)}</div>`).join('');
      $('s9Tabs').querySelectorAll('.s9-tab').forEach(b=>b.onclick=()=>{
        state.tab=b.dataset.t;
        $('s9Tabs').querySelectorAll('.s9-tab').forEach(x=>x.classList.toggle('on',x.dataset.t===state.tab));
        $('s9Panels').querySelectorAll('.s9-panel').forEach(x=>x.classList.toggle('on',x.dataset.p===state.tab));
        if(state.tab==='status') s9StatusLoad(v);   // [261226d] 탭을 열 때 불러옴
        bindPN();
      });
      if(state.tab==='status') s9StatusLoad(v);
      const ls=$('s9LaborSearch');
      if(ls) ls.addEventListener('input',()=>{ S9_LB.q=ls.value;
        if(S9_LB.major==='gojang'){
          clearTimeout(S9_LB.timer); var q=ls.value.trim(); S9_LB.seq++;
          if(q.length<2){ S9_LB.remote=[]; S9_LB.rq=''; S9_LB.loading=false; S9_LB.rerr=''; laborRefresh(v); return; }
          S9_LB.loading=true; S9_LB.rerr=''; laborRefresh(v);
          S9_LB.timer=setTimeout(function(){ s9GojangSearch(v,q); },350);
        } else laborRefresh(v); });
      $('s9Panels').querySelectorAll('.s9-lb-major').forEach(b=>b.onclick=()=>{ if(S9_LB.major!==b.dataset.major){ S9_LB.major=b.dataset.major; S9_LB.q=''; S9_LB.open={}; renderDetail(); } });
      $('s9Panels').querySelectorAll('.s9-lb-xp').forEach(b=>b.onclick=()=>{ laborGroupOrder(v,S9_LB.major).forEach(g=>S9_LB.open[g]=(b.dataset.xp==='open')); laborRefresh(v); });
      bindLaborGrp(v);
      bindLaborAi();
      bindPN();
      bindPrice();
      bindFix();
      if(s9PerVariant() && !S9_VIEW[state.vk]){ s9OpenVariant(state.vk); return; }   // [구독 R&D] 구독자: 이 차종을 열람 한도 안에서 엶 (끝나면 다시 그림)
      if(!s9PerVariant() || s9VarState(v)==='ok') s9LoadMethods(v);
    }
    function bindPN(){
      root.querySelectorAll('.s9-pn[data-pn]').forEach(el=>{
        if(el.dataset.bound) return; el.dataset.bound='1';
        el.onclick=(e)=>{
          e.stopPropagation();
          if(navigator.clipboard) navigator.clipboard.writeText(el.dataset.pn);
          const t=el.textContent; el.classList.add('copied'); el.textContent='복사됨';
          setTimeout(()=>{el.classList.remove('copied');el.textContent=t;},900);
        };
      });
    }

    function buildIndex(){
      index=[];
      Object.values(DATA.variants).forEach(v=>{
        const base={vk:v.variant_key,gen:v.generation_key,model:v.model_type,engine:v.engine_code,fuel:v.fuel};
        v.consumables.forEach(c=>index.push({...base,kind:'소모품',tab:'consumables',
          text:[c.part_category,c.part_name,c.position,c.oem_part_no,c.aftermarket_part_no].filter(Boolean).join(' '),
          render:`${esc(c.part_category)} · ${esc(c.part_name)} ${pn(c.oem_part_no)} ${buyBtn(c)}`}));
        v.fluids.forEach(f=>index.push({...base,kind:'오일',tab:'fluids',
          text:[f.system,f.fluid_name,f.spec,f.viscosity].filter(Boolean).join(' '),
          render:`${esc(f.system)} · ${esc(f.fluid_name)||''} ${[f.spec,f.viscosity].filter(Boolean).map(esc).join(' / ')} ${f.capacity!=null?'· <span class="s9-time">'+esc(f.capacity)+esc(f.unit||'')+'</span>':''}`}));
        v.labor.forEach(l=>index.push({...base,kind:'작업',tab:'labor',
          text:[l.job_category,l.job_name,l.related_part_category,l.related_part_no].filter(Boolean).join(' '),
          render:`[${esc(l.job_category)}] ${esc(l.job_name)} ${l.related_part_no?pn(l.related_part_no):''} · <span class="s9-time">${esc(l.labor_time_h)}h</span>`}));
        s9IssuesForModel(v).forEach(it=>index.push({...base,kind:'트러블노트',tab:'issues',
          text:[it.title,(it.fault_codes||[]).join(' '),it.symptoms,it.product_name].filter(Boolean).join(' '),
          render:`${esc(it.title)} ${(it.fault_codes||[]).map(c=>'<span class="s9-ki-code">'+esc(c)+'</span>').join('')}${s9IssueUrl(it)?' <a class="s9-buy" href="'+esc(s9IssueUrl(it))+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">해결 상품 ▸</a>':''}`}));
        (v.cleaning||[]).forEach(c=>index.push({...base,kind:'클리닝',tab:'cleaning',
          text:[c.content,c.cost].filter(Boolean).join(' '),
          render:`${esc(c.content)} · <span class="s9-time">${esc(c.labor_time_h)}h</span> · ${esc(c.cost)||''}`}));
      });
    }
    const norm = s => (s||'').toLowerCase().replace(/\s+/g,'');
    function hl(html,q){
      const nq=norm(q); if(!nq) return html;
      return html.replace(/>([^<]+)</g,(m,txt)=>{
        if(norm(txt).includes(nq)){
          const re=new RegExp('('+q.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*')+')','ig');
          return '>'+txt.replace(re,'<mark>$1</mark>')+'<';
        } return m;
      });
    }
    function renderSearch(q){
      if(!index) buildIndex();
      const nq=norm(q);
      const hits=index.filter(it=>norm(it.text).includes(nq)||norm(it.model).includes(nq)||norm(it.engine).includes(nq));
      const sv=$('s9Search');
      const models=new Set(hits.map(h=>h.vk));
      $('s9Bar').innerHTML = `<b>통합 검색</b> · "${esc(q)}" — ${hits.length}건 · ${models.size}개 모델`;
      if(!hits.length){sv.innerHTML=`<div class="s9-hit-line s9-muted" style="padding:30px 0;text-align:center">"${esc(q)}" 검색 결과가 없습니다.</div>`;return;}
      sv.innerHTML = hits.slice(0,300).map((h,i)=>`
        <div class="s9-hit" data-i="${i}">
          <div class="s9-hit-top"><span class="s9-hit-model">${esc(s9CarModel({generation_key:h.gen, model_type:h.model}))}</span>
            <span class="s9-hit-gen">${esc(h.engine)} · ${esc(genOf(h.gen).codes)}</span>
            <span class="s9-hit-kind">${h.kind}</span></div>
          <div class="s9-hit-line">${hl(h.render,q)}</div>
        </div>`).join('') + (hits.length>300?`<div class="s9-hit-line s9-muted" style="padding:12px 0">상위 300건만 표시됩니다. 검색어를 더 구체적으로 입력하세요.</div>`:'');
      sv.querySelectorAll('.s9-hit').forEach((el,i)=>el.onclick=()=>{
        const h=hits[i]; state.gen=h.gen; state.vk=h.vk; state.tab=h.tab; state.view='detail';
        $('s9Keyword').value=''; render(); root.scrollIntoView({behavior:'smooth',block:'start'});
      });
      bindPN();
    }

    function render(){
      renderGens(); renderHero(); renderSummary();
      $('s9Browse').classList.toggle('s9-hide', state.view!=='browse');
      $('s9Detail').classList.toggle('s9-hide', state.view!=='detail');
      $('s9Search').classList.toggle('s9-hide', state.view!=='search');
      if(state.view!=='browse'){ var ks=$('s9IssueStrip'); if(ks) ks.classList.add('s9-hide'); }
      if(state.view==='browse') renderBrowse();
      else if(state.view==='detail') renderDetail();
    }

    let timer;
    $('s9Keyword').addEventListener('input',e=>{
      const val=e.target.value;
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(val.trim()){ state.view='search'; render(); renderSearch(val); }
        else { state.view='browse'; render(); }
      },140);
    });
    // [2026-11-24] 연료 버튼: 이 시리즈에 있는 연료만 표시(벤츠 페이지 방식) · 버튼 수가 홀수면 '전체'를 한 줄로
    function renderFuelButtons(){
      const have = new Set(Object.values(DATA.variants).map(v=>(v.fuel==='PHEV'?'Hybrid':v.fuel)).filter(Boolean));
      const list = [['all','전체']].concat([['Petrol','가솔린'],['Diesel','디젤'],['Hybrid','하이브리드'],['Electric','전기']].filter(f=>have.has(f[0])));
      if(!list.some(f=>f[0]===state.fuel)) state.fuel='all';
      const grid = $('s9FuelGrid'); if(!grid) return;
      grid.classList.toggle('s9-odd', list.length%2===1);
      grid.innerHTML = list.map(f=>`<button class="s9-fuel-btn ${state.fuel===f[0]?'active':''}" type="button" data-fuel="${f[0]}">${f[1]}</button>`).join('');
      grid.querySelectorAll('.s9-fuel-btn').forEach(b=>b.onclick=()=>{
        grid.querySelectorAll('.s9-fuel-btn').forEach(x=>x.classList.remove('active'));
        b.classList.add('active'); state.fuel=b.dataset.fuel;
        if(state.view==='browse') renderBrowse();
      });
    }
    root.querySelectorAll('.s9-fuel-btn').forEach(b=>b.onclick=()=>{
      root.querySelectorAll('.s9-fuel-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active'); state.fuel=b.dataset.fuel;
      if(state.view==='browse') renderBrowse();
    });

    // ── [v2] Supabase 카탈로그 로드 → 병합 → 최초 렌더 ──
    function s9GetToken(){
      // [v2.1] 입력창 제거: 회원 전용 페이지에 내장된 토큰 사용
      return (S9_CATALOG.token || '').trim();
    }
    function s9BootMsg(msg){
      var el = $('s9GenList');
      if(el) el.innerHTML = '<div style="padding:22px 26px;font-size:13px;color:#f7dfa0;line-height:1.6">'+esc(msg)+'</div>';
    }
    function s9Paint(repairList){
      s9PostProcess(repairList);
      // ?gen=mk7 / #gen=mk7 처럼 세대코드(또는 세대키)로 처음 보일 세대 지정 — 세대별 링크 연결용 (예전 폭스바겐 번들 그대로)
      var s9Want=''; try{ var s9m=(location.search+'&'+String(location.hash||'').replace('#','&')).match(/[?&]gen=([A-Za-z0-9_]+)/); s9Want=s9m?s9m[1].toLowerCase():''; }catch(e){}
      var s9Hit=s9Want ? DATA.generations.find(function(g){ return g.generation_key===s9Want || g.generation_key===S9_CATALOG.series+'_'+s9Want; }) : null;
      state.gen = (s9Hit||DATA.generations[0]).generation_key;
      renderFuelButtons();     // 데이터에 있는 연료만 버튼으로
      index = null;           // 검색 인덱스 재생성 유도
      render();
      s9LoadIssues();          // 트러블노트(비동기 · 실패해도 페이지는 그대로)
    }
    function s9Fallback(repairList){
      try{
        if(!S9_FALLBACK_DATA || !S9_FALLBACK_DATA.generations || !S9_FALLBACK_DATA.generations.length) return false;
        DATA = JSON.parse(JSON.stringify(S9_FALLBACK_DATA));
        s9Paint((repairList&&repairList.length)?repairList:(S9_FALLBACK_REPAIR||[]));
        console.warn('[S9] Supabase에 '+S9_CATALOG.series+' 카탈로그가 없어 내장 데이터로 표시합니다 — 모델 '+Object.keys(DATA.variants).length+'종');
        return true;
      }catch(e){ console.warn('[S9] 내장 데이터 표시 실패', e); return false; }
    }
    async function s9Boot(retry){
      if(window.S9Sub&&window.S9Sub.load){ try{ await window.S9Sub.load(); }catch(e){} }   // 정기구독 회원이면 구독자 전용 키를 먼저 받아 옴
      var token = s9GetToken();
      if(!token || token==='여기에_토큰값_입력'){ s9BootMsg('페이지 설정 오류: 관리자에게 문의하세요. (토큰 미설정)'); return; }
      var pricesP = s9LoadPrices();   // 가격표 서버본(관리자 페이지 저장분) — 카탈로그와 병렬 로드
      s9BootMsg('정비제원 데이터를 불러오는 중...');
      try{
        var res = await fetch(S9_CATALOG.functionUrl, {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ token: token, series: S9_CATALOG.series })
        });
        var payload = await res.json();
        if(!res.ok || payload.error){
          if(res.status === 401){
            if(window.S9Sub&&window.S9Sub.active&&window.S9Sub.active()){ window.S9Sub.drop(); return s9Boot(retry); }   // 구독자 키가 통하지 않으면 키 없이 다시 불러옴
            throw new Error('접근 권한 오류 — 페이지 내 토큰 설정을 확인하세요.');
          }
          throw new Error(payload.error || ('HTTP '+res.status));
        }
        DATA = payload.data || { generations:[], variants:{} };
        S9_TIER = payload.tier || null;   // [구독 R&D 2026-12-21]
        S9_VIEW_MODE = (payload.view_mode==='per_variant') ? 'per_variant' : null;
        S9_MEMBER = payload.member || null; if(S9_MEMBER&&S9_MEMBER.status==='active'){ try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} }
        S9_CREDIT=null; s9CreditSet(payload.view);   // [열람권 2026-12-22]
        if(S9_MEMBER&&S9_MEMBER.status==='must_change_pw'){ try{ localStorage.setItem('s9_member_mustpw','1'); }catch(e){} }   // 처음 비밀번호(휴대폰 뒤 네 자리)를 아직 안 바꿈 → 바로 바꾸기 창
        s9MemberBar(); if(window.S9Member&&window.S9Member.mustChange&&window.S9Member.mustChange()) setTimeout(s9PwOpen,300);
        await s9PricesReady(pricesP);
        if(!DATA.generations.length || !Object.keys(DATA.variants||{}).length){
          if(!s9Fallback(payload.repair_labor)) s9BootMsg('등록된 차량 데이터가 없습니다.');
          return;
        }
        s9Paint(payload.repair_labor);
        console.log('[S9] Supabase 카탈로그 로드 OK — 모델 '+Object.keys(DATA.variants).length+'종');
      }catch(err){
        console.warn('[S9] 카탈로그 로드 실패', err);
        await s9PricesReady(pricesP);
        if(s9Fallback(null)) return;
        s9BootMsg('데이터 로드 실패: '+(err && err.message ? err.message : err)+' — 새로고침 후 다시 시도하세요.');
      }
    }
    // ── [AI] 현재 화면 컨텍스트를 AI 모듈에 제공 (선택 차량의 오일/소모품/작업시간 원본 포함) ──
    root.addEventListener('input',function(e){ if(e.target&&e.target.id==='s9VideoQ') s9VideoFilter(e.target.value); });
    root.addEventListener('click',function(e){ var vt=e.target&&e.target.closest&&e.target.closest('[data-vtab]'); if(vt){ e.preventDefault(); e.stopPropagation(); var tb=root.querySelector('.s9-tab[data-t="'+vt.getAttribute('data-vtab')+'"]'); if(tb) tb.click(); return; }
      var vb=e.target&&e.target.closest&&e.target.closest('[data-video]'); if(vb){ e.preventDefault(); e.stopPropagation(); s9OpenVideo(vb.getAttribute('data-video')); return; } var pp=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-parts]'); if(pp){ e.preventDefault(); e.stopPropagation(); s9OpenParts(pp.getAttribute('data-parts')); return; } var x=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-extras]'); if(x){ e.preventDefault(); e.stopPropagation(); s9OpenExtras(x.getAttribute('data-extras')); return; } var a=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-doc]'); if(a){ e.preventDefault(); e.stopPropagation(); s9OpenDoc(a.getAttribute('data-doc'), a.getAttribute('data-doc-ttl')||''); } }, true);   // 캡처 단계: 행 클릭 처리보다 먼저
    window.S9_AI_GET_CTX = function(){
      try{
        var c = { series:'폭스바겐 투아렉' };
        if(state.gen){ var g=genOf(state.gen); if(g) c.generation=(g.codes||'')+(g.year_label?(' ('+g.year_label+')'):''); c.generation_key=state.gen; }   // [261226] 세대 키 — AI 재검색(형제 차종)용
        if(state.view==='detail' && state.vk && DATA.variants[state.vk]){
          var v=DATA.variants[state.vk]; c.variant_key=state.vk;
          c.model='VW '+s9CarModel(v); c.engine_code=v.engine_code||''; c.fuel=v.fuel||''; c.model_year=v.model_year||'';
          c.fluids=(v.fluids||[]).map(function(f){ return { system:f.system||'', name:f.fluid_name||'',
            spec:[f.spec,f.viscosity].filter(Boolean).join(' / '),
            capacity:(f.capacity!=null?(f.capacity+' '+(f.unit||'')).trim():''), note:f.service_note||'' }; });
          c.consumables=(v.consumables||[]).slice(0,60).map(function(x){ return { category:x.part_category||'', name:x.part_name||'', part_no:x.oem_part_no||'' }; });
          c._labor=v.labor||[];
        }
        return c;
      }catch(e){ return { series:'폭스바겐 투아렉' }; }
    };
    s9Boot();
  })();

  /* ============================================================
   * 7시리즈 공통 수정요청 모듈 (Formspree → mailto 폴백)
   *  · s9FixBtn : 오일·용량 탭 (연필 아이콘) — 용량/유종·스펙/기타
   *  · s9TimeBtn: 작업시간·클리닝 탭 (시계 아이콘) — 정확함/너무 김/너무 짧음
   * ============================================================ */
  (function(){
    function esc0(s){ return (''+s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    var GOLD='#8a6d2f';
    var EVOFF='flex:1;padding:9px 0;border:1px solid #d7dee2;border-radius:7px;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var EVON='flex:1;padding:9px 0;border:1px solid '+GOLD+';border-radius:7px;background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var SENDST='padding:9px 18px;border-radius:7px;border:1px solid '+GOLD+';background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CANCELST='padding:9px 18px;border-radius:7px;border:1px solid #d7dee2;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var S9_REQ_EMAIL='bae6461@naver.com';
    var S9_FORMSPREE='https://formspree.io/f/xjgqrvln';
    var freq={model:'',sys:'',fl:'',spec:'',cap:'',typeSel:null}, fov, fSendOk=false;
    function fToast(){
      var t=document.getElementById('s9treqtoast');
      if(!t){ t=document.createElement('div'); t.id='s9treqtoast'; t.className='s9-treq-toast'; document.body.appendChild(t); }
      t.textContent='\u2713 \uc218\uc815\uc694\uccad\uc774 \uc811\uc218\ub418\uc5c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4.';
      t.classList.add('show'); clearTimeout(t._tm); t._tm=setTimeout(function(){t.classList.remove('show');},2600);
    }
    function buildModal(){
      fov=document.createElement('div'); fov.className='s9-treq-ov';
      fov.innerHTML='<div class="s9-treq-modal"><div class="h">\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad</div>'
        +'<div class="sub" id="s9fctx"></div><div class="bd">'
        +'<label>\uc5b4\ub5a4 \uc815\ubcf4\uac00 \uc798\ubabb\ub410\ub098\uc694?</label>'
        +'<div class="s9-treq-eval" id="s9ftype">'
        +'<button type="button" data-v="\uc6a9\ub7c9 \uc624\ub958" style="'+EVOFF+'">\uc6a9\ub7c9 \uc624\ub958</button>'
        +'<button type="button" data-v="\uc720\uc885\u00b7\uc2a4\ud399 \uc624\ub958" style="'+EVOFF+'">\uc720\uc885\u00b7\uc2a4\ud399 \uc624\ub958</button>'
        +'<button type="button" data-v="\uae30\ud0c0" style="'+EVOFF+'">\uae30\ud0c0</button></div>'
        +'<label>\uc62c\ubc14\ub978 \uac12 (\uc120\ud0dd)</label>'
        +'<input id="s9fval" type="text" placeholder="예: 4.7L 또는 VW 507 00 5W-30" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid #d7dee2;border-radius:7px;font-family:inherit;font-size:14px;outline:none;margin-bottom:16px">'
        +'<label>\ucf54\uba58\ud2b8 (\uc120\ud0dd)</label><textarea id="s9fcmt" placeholder="\ucd94\uac00\ub85c \uc804\ub2ec\ud560 \ub0b4\uc6a9\uc774 \uc788\uc73c\uba74 \uc801\uc5b4\uc8fc\uc138\uc694"></textarea>'
        +'</div><div class="s9-treq-f">'
        +'<button type="button" id="s9fsend" style="'+SENDST+';opacity:.5;cursor:not-allowed">\uc804\uc1a1</button>'
        +'<button type="button" id="s9fcancel" style="'+CANCELST+'">\ucde8\uc18c</button></div></div>';
      document.body.appendChild(fov);
      var close=function(){ fov.classList.remove('on'); };
      fov.addEventListener('click',function(e){ if(e.target===fov) close(); });
      fov.querySelector('#s9fcancel').onclick=close;
      var val=fov.querySelector('#s9fval'), send=fov.querySelector('#s9fsend');
      function setSend(ok){ fSendOk=ok; send.setAttribute('style', SENDST+';opacity:'+(ok?'1':'.5')+';cursor:'+(ok?'pointer':'not-allowed')); }
      function upd(){ setSend(!!(freq.typeSel || val.value.trim())); }
      var tb=fov.querySelectorAll('#s9ftype button');
      tb.forEach(function(b){ b.onclick=function(){ var on=freq.typeSel===b.dataset.v; tb.forEach(function(x){x.setAttribute('style',EVOFF);}); if(!on){ b.setAttribute('style',EVON); freq.typeSel=b.dataset.v; } else freq.typeSel=null; upd(); }; });
      val.addEventListener('input',upd);
      send.onclick=function(){
        if(!fSendOk) return;
        var cmt=fov.querySelector('#s9fcmt').value.trim();
        var subj='[\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad] '+freq.model+' - '+freq.sys;
        var body='\u25a0 \uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad\n\n\ubaa8\ub378: '+freq.model+'\n\uc2dc\uc2a4\ud15c: '+freq.sys+'\n\uc720\uc885: '+(freq.fl||'-')+'\n\ud604\uc7ac \uac12: '+(freq.spec||'-')+(freq.cap?(' / '+freq.cap):'')+'\n\uc624\ub958 \uc720\ud615: '+(freq.typeSel||'-')+'\n\uc62c\ubc14\ub978 \uac12: '+(val.value.trim()||'-')+'\n\ucf54\uba58\ud2b8: '+(cmt||'-')+'\n\n\u2014 s9a.co.kr \uc815\ube44\uc81c\uc6d0 \ud398\uc774\uc9c0\uc5d0\uc11c \uc790\ub3d9 \uc791\uc131\ub428';
        fetch(S9_FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
          _subject:subj, '\uc720\ud615':'\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad', '\ubaa8\ub378':freq.model, '\uc2dc\uc2a4\ud15c':freq.sys, '\uc720\uc885':(freq.fl||'-'),
          '\ud604\uc7ac\uac12':((freq.spec||'-')+(freq.cap?(' / '+freq.cap):'')), '\uc624\ub958\uc720\ud615':(freq.typeSel||'-'),
          '\uc62c\ubc14\ub978\uac12':(val.value.trim()||'-'), '\ucf54\uba58\ud2b8':(cmt||'-'), '\ucd9c\ucc98':'s9a.co.kr 폭스바겐 투아렉 정비제원'
        })}).then(function(r){ if(r.ok){ close(); fToast(); } else { throw 0; } })
          .catch(function(){ window.location.href='mailto:'+S9_REQ_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); close(); });
      };
      fov._reset=function(){ tb.forEach(function(x){x.setAttribute('style',EVOFF);}); val.value=''; fov.querySelector('#s9fcmt').value=''; setSend(false); };
    }
    function openFreq(b){
      if(!fov) buildModal();
      freq.model=b.getAttribute('data-model')||''; freq.sys=b.getAttribute('data-sys')||'';
      freq.fl=b.getAttribute('data-fl')||''; freq.spec=b.getAttribute('data-spec')||'';
      freq.cap=b.getAttribute('data-cap')||''; freq.typeSel=null;
      fov.querySelector('#s9fctx').innerHTML='<b>'+esc0(freq.model)+'</b><br><b>'+esc0(freq.sys)+'</b>'+(freq.fl?(' \u00b7 '+esc0(freq.fl)):'')+(freq.spec?('<br>\ud604\uc7ac: '+esc0(freq.spec)):'')+(freq.cap?(' \u00b7 '+esc0(freq.cap)):'');
      fov._reset();
      fov.classList.add('on');
    }
    var PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    window.s9FixBtn=function(vk,model,sys,fl,spec,cap){
      return '<button type="button" class="s9-freq" title="\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad"'
        +' data-model="'+esc0(model)+'" data-sys="'+esc0(sys)+'" data-fl="'+esc0(fl)+'" data-spec="'+esc0(spec)+'" data-cap="'+esc0(cap)+'">'+PEN+'</button>';
    };
    document.addEventListener('click', function(e){
      var b=e.target&&e.target.closest?e.target.closest('.s9-freq'):null;
      if(b){ e.stopPropagation(); openFreq(b); }
    });
  })();

  (function(){
    var S9_REQ_EMAIL = 'bae6461@naver.com';
    var S9_FORMSPREE = 'https://formspree.io/f/xjgqrvln';
    var S9_REQ_FN = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-request'; // Supabase 접수(승인 대시보드 연동)
    var S9_REQ_TOKEN = (window.__s9Token ? window.__s9Token() : "");
    var S9_REQ_SERIES = 'vw_touareg';
    function esc(s){return (s==null?'':String(s)).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
    var GOLD='#8a6d2f';
    var EVOFF='flex:1;padding:9px 0;border:1px solid #d7dee2;border-radius:7px;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var EVON ='flex:1;padding:9px 0;border:1px solid '+GOLD+';border-radius:7px;background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var SENDST='padding:9px 18px;border-radius:7px;border:1px solid '+GOLD+';background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CANCELST='padding:9px 18px;border-radius:7px;border:1px solid #d7dee2;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CLK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    window.s9TimeBtn=function(model,engine,gen,cat,job,time){
      return '<button type="button" class="s9-treq" title="\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad"'
        +' data-model="'+esc(model)+'" data-engine="'+esc(engine)+'" data-gen="'+esc(gen)+'"'
        +' data-cat="'+esc(cat)+'" data-job="'+esc(job)+'" data-time="'+esc(time)+'">'+CLK+'</button>';
    };
    var ov, sendOk=false, cur={};
    function toast(msg){
      var t=document.getElementById('s9treqtoast');
      if(!t){ t=document.createElement('div'); t.id='s9treqtoast'; t.className='s9-treq-toast'; document.body.appendChild(t); }
      t.textContent=msg; t.classList.add('show'); clearTimeout(t._tm); t._tm=setTimeout(function(){t.classList.remove('show');},2600);
    }
    function build(){
      ov=document.createElement('div'); ov.className='s9-treq-ov'; ov.style.display='none';
      ov.innerHTML='<div class="s9-treq-modal"><div class="h">\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad</div>'
        +'<div class="sub" id="s9tctx"></div><div class="bd">'
        +'<label>\ud45c\uc2dc\ub41c \uc2dc\uac04\uc740\u2026</label>'
        +'<div class="s9-treq-eval" id="s9teval">'
        +'<button type="button" data-v="\uc815\ud655\ud568" style="'+EVOFF+'">\uc815\ud655\ud568</button>'
        +'<button type="button" data-v="\ub108\ubb34 \uae40" style="'+EVOFF+'">\ub108\ubb34 \uae40</button>'
        +'<button type="button" data-v="\ub108\ubb34 \uc9e7\uc74c" style="'+EVOFF+'">\ub108\ubb34 \uc9e7\uc74c</button></div>'
        +'<label>\uc815\ud655\ud55c \uc2dc\uac04 (\uc120\ud0dd)</label>'
        +'<div class="s9-treq-hr"><input type="number" id="s9thr" step="0.1" min="0" placeholder="#"><span>\uc2dc\uac04(h)</span></div>'
        +'<label>\ucf54\uba58\ud2b8 (\uc120\ud0dd)</label><textarea id="s9tcmt" placeholder="\ucd94\uac00\ub85c \uc804\ub2ec\ud560 \ub0b4\uc6a9\uc774 \uc788\uc73c\uba74 \uc801\uc5b4\uc8fc\uc138\uc694"></textarea>'
        +'</div><div class="s9-treq-f">'
        +'<button type="button" id="s9tsend" style="'+SENDST+';opacity:.5;cursor:not-allowed">\uc804\uc1a1</button>'
        +'<button type="button" id="s9tcancel" style="'+CANCELST+'">\ucde8\uc18c</button></div></div>';
      document.body.appendChild(ov);
      var close=function(){ ov.style.display='none'; };
      ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
      ov.querySelector('#s9tcancel').onclick=close;
      var hr=ov.querySelector('#s9thr'), send=ov.querySelector('#s9tsend');
      var setSend=function(ok){ sendOk=ok; send.setAttribute('style', SENDST+';opacity:'+(ok?'1':'.5')+';cursor:'+(ok?'pointer':'not-allowed')); };
      var upd=function(){ setSend(!!(cur.evalSel || (hr.value!=='' && parseFloat(hr.value)>=0))); };
      var tb=ov.querySelectorAll('#s9teval button');
      tb.forEach(function(b){ b.onclick=function(){ var on=cur.evalSel===b.dataset.v; tb.forEach(function(x){x.setAttribute('style',EVOFF);}); if(!on){ b.setAttribute('style',EVON); cur.evalSel=b.dataset.v; } else cur.evalSel=null; upd(); }; });
      hr.addEventListener('input',upd);
      send.onclick=function(){
        if(!sendOk) return;
        var cmt=ov.querySelector('#s9tcmt').value.trim();
        var modelTxt=cur.model+(cur.engine?(' ('+cur.engine+(cur.gen?(', '+cur.gen):'')+')'):'');
        var subj='[\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad] '+cur.model+' - '+cur.job;
        var body='\u25a0 \uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad\n\n\ubaa8\ub378: '+modelTxt+'\n\uc791\uc5c5\ubd84\ub958: '+(cur.cat||'-')+'\n\uc791\uc5c5\uba85: '+cur.job+'\n\ud604\uc7ac \ud45c\uc900\uc2dc\uac04: '+(cur.time!==''?cur.time+'h':'-')+'\n\ud3c9\uac00: '+(cur.evalSel||'-')+'\n\uc81c\uc548 \uc2dc\uac04: '+(hr.value!==''?hr.value+'h':'-')+'\n\ucf54\uba58\ud2b8: '+(cmt||'-')+'\n\n\u2014 s9a.co.kr \uc815\ube44\uc81c\uc6d0 \ud398\uc774\uc9c0\uc5d0\uc11c \uc790\ub3d9 \uc791\uc131\ub428';
        var ok=function(){ close(); toast('\u2713 \ubcc0\uacbd\uc694\uccad\uc774 \uc811\uc218\ub418\uc5c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4.'); };
        var viaFormspree=function(){
          fetch(S9_FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
            _subject:subj, '\uc720\ud615':'\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad', '\ubaa8\ub378':modelTxt, '\uc791\uc5c5\ubd84\ub958':(cur.cat||'-'), '\uc791\uc5c5\uba85':cur.job,
            '\ud604\uc7ac\ud45c\uc900\uc2dc\uac04':(cur.time!==''?cur.time+'h':'-'), '\ud3c9\uac00':(cur.evalSel||'-'),
            '\uc81c\uc548\uc2dc\uac04':(hr.value!==''?hr.value+'h':'-'), '\ucf54\uba58\ud2b8':(cmt||'-'), '\ucd9c\ucc98':'s9a.co.kr 폭스바겐 투아렉 정비제원'
          })}).then(function(r){ if(r.ok){ ok(); } else { throw 0; } })
            .catch(function(){ window.location.href='mailto:'+S9_REQ_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); close(); });
        };
        // 1\ucc28: Supabase \uc811\uc218 (\uc2b9\uc778 \ub300\uc2dc\ubcf4\ub4dc \uc5f0\ub3d9) \u2192 \uc2e4\ud328 \uc2dc Formspree \u2192 mailto
        fetch(S9_REQ_FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
          action:'submit', token:S9_REQ_TOKEN, series:S9_REQ_SERIES,
          generation_key:(cur.gen||''), model:modelTxt, category:(cur.cat||''), work_name:cur.job,
          current_hours:(cur.time!==''?cur.time:null), proposed_hours:(hr.value!==''?hr.value:null),
          evaluation:(cur.evalSel||''), comment:(cmt||'')
        })}).then(function(r){ if(r.ok){ ok(); } else { throw 0; } })
          .catch(viaFormspree);
      };
      ov._reset=function(){ tb.forEach(function(x){x.setAttribute('style',EVOFF);}); hr.value=''; ov.querySelector('#s9tcmt').value=''; setSend(false); };
    }
    function open(ds){
      if(!ov) build();
      cur={ model:ds.model||'', engine:ds.engine||'', gen:ds.gen||'', cat:ds.cat||'', job:ds.job||'', time:ds.time||'', evalSel:null };
      ov.querySelector('#s9tctx').innerHTML=(cur.model?'<b>'+esc(cur.model)+'</b>'+(cur.engine?(' \u00b7 '+esc(cur.engine)):'')+'<br>':'')
        +'\uc791\uc5c5: <b>'+esc(cur.job)+'</b> \u00b7 \ud604\uc7ac \ud45c\uc900\uc2dc\uac04 <b>'+(cur.time!==''?esc(cur.time)+'h':'-')+'</b>';
      ov._reset();
      ov.style.display='flex';
    }
    document.addEventListener('click',function(e){
      var b=e.target&&e.target.closest?e.target.closest('.s9-treq'):null;
      if(b){ e.stopPropagation(); open(b.dataset); }
    });
  })();

  /* ============================================================
   * S9 AI 정비 어시스턴트 — 플로팅 버튼 + 채팅 패널
   * · 데이터: Supabase Edge Function `ai-search` (회원 토큰 필수)
   * · 컨텍스트: window.S9_AI_GET_CTX() — 현재 선택 차량의 제원 자동 첨부
   * · 모달/패널은 document.body 에 부착 (아임웹 transform 이슈 회피)
   * ============================================================ */
  (function(){
    var S9_AI = {
      functionUrl: "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/ai-search",
      series: "vw_touareg",
      // 회원 전용 페이지에만 노출되는 접근 토큰 — S9_AI_TEST_TOKEN 시크릿과 동일하게 유지
      token: (window.__s9Token ? window.__s9Token() : ""),
      maxHistory: 8,          // 서버로 보내는 최근 대화 수 (질문+답변 쌍 기준 4쌍)
      maxLaborMatch: 25       // 질문 키워드로 추린 작업시간 항목 상한
    };
    var hist=[], panel=null, msgsEl=null, inEl=null, sendEl=null, busy=false;
    function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];}); }
    function fmt(s){ // 이스케이프 후 최소 마크다운(굵게/불릿/줄바꿈)만 허용
      var t=esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
      return t.split('\n').map(function(ln){
        var m=ln.match(/^\s*[-·•]\s+(.*)$/); return m?('<span class="li">'+m[1]+'</span>'):ln;
      }).join('<br>').replace(/(<br>)+(<span class="li">)/g,'<br>$2').replace(/(<\/span>)<br>(<span class="li">)/g,'$1$2');
    }
    function ctx(){ try{ return (window.S9_AI_GET_CTX && window.S9_AI_GET_CTX()) || {}; }catch(e){ return {}; } }
    // [261226] 답변 등급 배지 — 서버(ai-search v17)가 coverage 로 알려줌: data=현재 차량 등록값 · sibling=형제 차종 준용 · est=AI 추정(미검증) · none=없음
    function covBadge(d){
      var cv=String(d&&d.coverage||''), f=(d&&d.found)||{};
      var map={ data:['data','\u2713 S9 \ub4f1\ub85d\uac12'], sibling:['sib','\ud615\uc81c \ucc28\uc885 \ub4f1\ub85d\uac12 \u00b7 \uc900\uc6a9 \ucc38\uace0'], est:['est','AI \ucd94\uc815 \u00b7 \ubbf8\uac80\uc99d'], none:['none','\ub4f1\ub85d \ub370\uc774\ud130 \uc5c6\uc74c'] };
      var m=map[cv]; if(!m) return '';
      var parts=[]; if(f.vehicle) parts.push('\ud604\uc7ac \ucc28\ub7c9 '+f.vehicle+'\uac74'); if(f.siblings) parts.push('\ud615\uc81c \ucc28\uc885 '+f.siblings+'\uac74'); if(f.engine) parts.push('\uac19\uc740 \uc5d4\uc9c4 '+f.engine+'\uac74'); if(f.manuals) parts.push('\ub9e4\ub274\uc5bc '+f.manuals+'\uac74');
      return '<div class="s9-ai-cov '+m[0]+'"><span class="s9-ai-cov-b">'+m[1]+'</span>'+(parts.length?'<span class="s9-ai-cov-f">'+esc(parts.join(' \u00b7 '))+'</span>':'')+'</div>';
    }
    function laborMatches(c,q){
      var L=c._labor||[];
      var toks=String(q||'').toLowerCase().split(/[\s,./()]+/).filter(function(t){return t.length>=2;});
      var out=[];
      if(toks.length){
        for(var i=0;i<L.length && out.length<S9_AI.maxLaborMatch;i++){
          var l=L[i]; var hay=((l.job_category||'')+' '+(l.job_name||'')+' '+(l.related_part_category||'')).toLowerCase();
          for(var j=0;j<toks.length;j++){ if(hay.indexOf(toks[j])>=0){
            out.push({ category:l.job_category||'', job:l.job_name||'', part_no:l.related_part_no||'', hours:(l.labor_time_h!=null?l.labor_time_h:l.hours) }); break; } }
        }
      }
      // 고장수리 서버검색 결과가 있으면 컨텍스트에 포함 (AI 보조)
      var ex=window.S9_AI_EXTRA_LABOR||[];
      for(var k=0;k<ex.length && out.length<S9_AI.maxLaborMatch;k++){
        out.push({ category:ex[k].category||'', job:ex[k].name||ex[k].job||'', part_no:'', hours:(ex[k].hours!=null?ex[k].hours:null) });
      }
      return out;
    }
    function ctxLabel(c){
      if(c.model) return '<b>'+esc(c.model)+'</b>'+(c.engine_code?(' \u00b7 '+esc(c.engine_code)):'')+(c.model_year?(' \u00b7 '+esc(c.model_year)):'');
      if(c.generation) return '<b>VW Touareg</b> \u00b7 '+esc(c.generation);
      return '<b>폭스바겐 투아렉</b> \u00b7 \ucc28\ub7c9 \ubbf8\uc120\ud0dd';
    }
    function chipsFor(c){
      return c.model
        ? ['이 차 엔진오일 규격과 용량 알려줘','브레이크 관련 작업시간은?','이 차량 정비 시 주의사항은?']
        : ['7P 3.0 TDI 엔진오일 용량은?','7L과 7P 차이 알려줘','차량을 선택하면 무엇이 달라져?'];
    }
    function scrollBottom(){ if(msgsEl) msgsEl.scrollTop=msgsEl.scrollHeight; }
    function addMsg(role,html){ var d=document.createElement('div'); d.className='s9-ai-m '+role; d.innerHTML=html; msgsEl.appendChild(d); scrollBottom(); return d; }
    function addTyping(){ var d=document.createElement('div'); d.className='s9-ai-typing'; d.innerHTML='<i></i><i></i><i></i>'; msgsEl.appendChild(d); scrollBottom(); return d; }
    function renderHello(){
      var c=ctx();
      var w=document.createElement('div'); w.className='s9-ai-hello';
      w.innerHTML='<b>S9 AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8</b>\uc785\ub2c8\ub2e4.<br>'
        +(c.model?('\ud604\uc7ac \uc120\ud0dd\ub41c <b>'+esc(c.model)+'</b> \uae30\uc900\uc73c\ub85c \uc624\uc77c \uaddc\uaca9\u00b7\uc6a9\ub7c9, \uc18c\ubaa8\ud488, \ud45c\uc900 \uc791\uc5c5\uc2dc\uac04\uc744 \ubc14\ub85c \ub2f5\ubcc0\ud569\ub2c8\ub2e4.')
                :('\ucc28\ub7c9\uc744 \uc120\ud0dd\ud558\uba74 \ud574\ub2f9 \ubaa8\ub378 \uc81c\uc6d0 \uae30\uc900\uc73c\ub85c \ub354 \uc815\ud655\ud788 \ub2f5\ubcc0\ud569\ub2c8\ub2e4.'));
      msgsEl.appendChild(w);
      var ch=document.createElement('div'); ch.className='s9-ai-chips';
      chipsFor(c).forEach(function(q){ var b=document.createElement('button'); b.type='button'; b.className='s9-ai-chip'; b.textContent=q;
        b.onclick=function(){ inEl.value=q; send(); }; ch.appendChild(b); });
      msgsEl.appendChild(ch);
    }
    function ensurePanel(){
      if(panel) return panel;
      panel=document.createElement('div'); panel.className='s9-ai-panel';
      panel.innerHTML=''
        +'<div class="s9-ai-hd">'
        +  '<div class="s9-ai-eyebrow">S9 \uc815\ube44\uc5f0\uad6c\uc18c</div>'
        +  '<div class="s9-ai-ttl">AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8</div>'
        +  '<div class="s9-ai-ctx" id="s9aiCtx"></div>'
        +  '<button type="button" class="s9-ai-x" aria-label="\ub2eb\uae30">\u00d7</button>'
        +'</div>'
        +'<div class="s9-ai-msgs" id="s9aiMsgs"></div>'
        +'<div class="s9-ai-ft">'
        +  '<div class="s9-ai-inrow">'
        +    '<textarea class="s9-ai-in" rows="1" placeholder="\uc815\ube44 \uad00\ub828 \uc9c8\ubb38\uc744 \uc785\ub825\ud558\uc138\uc694"></textarea>'
        +    '<button type="button" class="s9-ai-send" aria-label="\uc804\uc1a1">\u27a4</button>'
        +  '</div>'
        +  '<div class="s9-ai-note">AI \ub2f5\ubcc0\uc740 \ucc38\uace0\uc6a9\uc785\ub2c8\ub2e4. \uacf5\uc784\u00b7\uac00\uaca9\uc740 \ud398\uc774\uc9c0 \ud45c\uc640 \uac00\uaca9 \ubc84\ud2bc \uae30\uc900\uc774 \uc6b0\uc120\uc785\ub2c8\ub2e4.</div>'
        +'</div>';
      document.body.appendChild(panel);
      msgsEl=panel.querySelector('#s9aiMsgs'); inEl=panel.querySelector('.s9-ai-in'); sendEl=panel.querySelector('.s9-ai-send');
      panel.querySelector('.s9-ai-x').onclick=function(){ panel.classList.remove('on'); };
      sendEl.onclick=send;
      inEl.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); } });
      inEl.addEventListener('input',function(){ inEl.style.height='auto'; inEl.style.height=Math.min(inEl.scrollHeight,110)+'px'; });
      renderHello();
      return panel;
    }
    function refreshCtxChip(){ var el=panel&&panel.querySelector('#s9aiCtx'); if(el) el.innerHTML=ctxLabel(ctx()); }
    async function send(){
      if(busy) return;
      var q=(inEl.value||'').trim(); if(!q) return;
      if(q.length>500) q=q.slice(0,500);
      inEl.value=''; inEl.style.height='auto';
      addMsg('user',esc(q));
      hist.push({role:'user',content:q});
      busy=true; sendEl.disabled=true;
      var tip=addTyping();
      try{
        var c=ctx();
        var payload={ token:S9_AI.token, series:S9_AI.series, question:q,
          history: hist.slice(-(S9_AI.maxHistory+1),-1),
          context:{ series:c.series, generation:c.generation||'', generation_key:c.generation_key||'', variant_key:c.variant_key||'', model:c.model||'', engine_code:c.engine_code||'',
            fuel:c.fuel||'', model_year:c.model_year||'', fluids:c.fluids||[], consumables:c.consumables||[],
            labor_matches: laborMatches(c,q) } };
        var res=await fetch(S9_AI.functionUrl,{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
        var data=null; try{ data=await res.json(); }catch(e){}
        tip.remove();
        if(res.status===401){ addMsg('err','\uc811\uadfc \uad8c\ud55c \uc624\ub958 \u2014 \ud68c\uc6d0 \uc804\uc6a9 \uae30\ub2a5\uc785\ub2c8\ub2e4. \uad00\ub9ac\uc790\uc5d0\uac8c \ubb38\uc758\ud558\uc138\uc694.'); hist.pop(); return; }
        if(!res.ok || !data || data.error || !data.answer){ throw new Error((data&&data.error)||('HTTP '+res.status)); }
        addMsg('ai',covBadge(data)+fmt(data.answer));
        window.S9_AI_LAST={ question:q, answer:data.answer, coverage:data.coverage||'', found:data.found||null, draft:data.draft||null, ctx:c, at:Date.now() };   // [261226] 2단계 '담당자에게 물어보기' 접수에 첨부할 마지막 답변
        hist.push({role:'assistant',content:data.answer});
        if(hist.length>S9_AI.maxHistory*2) hist=hist.slice(-S9_AI.maxHistory*2);
      }catch(err){
        if(tip&&tip.parentNode) tip.remove();
        addMsg('err','\ub2f5\ubcc0\uc744 \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 ('+esc(err&&err.message?err.message:err)+'). \uc7a0\uc2dc \ud6c4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.');
        hist.pop();
      }finally{ busy=false; sendEl.disabled=false; inEl.focus(); }
    }
    // ── 플로팅 버튼 ──
    var fab=document.createElement('button'); fab.type='button'; fab.className='s9-ai-fab'; fab.setAttribute('aria-label','AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8 \uc5f4\uae30');
    fab.innerHTML='AI<span class="sp">\u2726</span>';
    fab.onclick=function(){ var p=ensurePanel(); var on=p.classList.toggle('on'); if(on){ refreshCtxChip(); setTimeout(function(){ inEl&&inEl.focus(); },80); } };
    document.body.appendChild(fab);
    // 외부(고장수리 검색 등)에서 질문을 전달하는 훅
    window.S9_AI_ASK=function(q){ var p=ensurePanel(); if(!p.classList.contains('on')){ p.classList.add('on'); refreshCtxChip(); } setTimeout(function(){ inEl&&inEl.focus(); },80); if(q){ inEl.value=String(q); send(); } };
  })();

  
