#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
VW 제원 페이지 v5 — BMW 5시리즈 베타 패치(2026-12-15) 이식: 토큰 등급(무료·33,000원·회원 로그인) · 잠금/가입 안내 카드 · 차종 열기 한도 · 미리 보기 3대 · 가격표 서버 전용
  입력: v4 HTML (vw_<key>_supabase_token_261123_acbat_v4.html)  출력: vw_<key>_supabase_token_261216_tier_v5.html
  사용: python3 tools/patch_tier_v5.py --blocks src/bmw5_blocks.json --out src/dist_v5 src/dist/vw_*.html
  (bmw5_blocks.json = s9aauto/bmw pages/5series.js·css 에서 떼어 둔 공용 블록: 회원 로그인 모듈 · 등급 변수 · 가격표 줄 · 잠금 카드 함수 · CSS)

바뀌는 점 (BMW 5series 와 동일 · 폭스바겐 차이만 반영)
  · 회원 로그인 모듈(window.S9Member) — catalog·method-docs·known-issues·labor-search·ai-search 호출에 session 자동 첨부
  · 내장 가격표 삭제 → 가격표는 catalog 응답(prices · 33,000원 이상)에서만 · catalog-prices 호출 제거 · 오일·용량 탭 가격 칸 제거 → 작업시간·매뉴얼 탭 위 가격표 줄
  · 작업시간·클리닝·트러블노트 원인·해결·작업 매뉴얼: 서버가 잠그면 잠금/가입 안내 카드 · 탭에 🔒 · 모델 행 건수는 locked 건수
  · 33,000원 회원 토큰: 차종 하나씩 '이 차종 열기'(하루 10대·한 달 30대) · 무료 방문자: 미리 보기 3대 · 회원 상태 줄 · 로그인/비밀번호 바꾸기 창
  · AI 어시스턴트 403/429 안내에 구독 버튼
"""
import sys, os, re, json

NAMES = {'polo':'폴로','golf':'골프','jetta':'제타','passat':'파사트','cc_arteon':'CC·아르테온','phaeton':'페이톤','troc':'티록','tiguan':'티구안',
         'touareg':'투아렉','atlas':'아틀라스','id4':'ID.4','id5':'ID.5','beetle':'비틀','scirocco':'시로코','eos':'이오스'}


def patch(html, key, B):
    name = NAMES[key]; rid = 's9-vw-' + key.replace('_', '-') + '-page'
    s = html.replace('\r\n', '\n')
    def rep(old, new, cnt=1):
        nonlocal s
        n = s.count(old)
        assert n == cnt, ('anchor x%d (expected %d): %s' % (n, cnt, old[:90]))
        s = s.replace(old, new)
    kr = lambda t: t.replace('BMW 5시리즈', '폭스바겐 ' + name)

    # 0) 스크립트·스타일 위치
    sec = s.index('<section id="%s">' % rid)
    st0 = s.index('<style>', sec); st1 = s.index('</style>', st0)
    sc0 = s.index('<script>', st1); sc1 = s.rindex('</script>')
    style = s[st0+7:st1]; script = s[sc0+8:sc1]

    # 1) CSS 덧붙임 (BMW 5series.css 의 추가분 · 루트 id 치환)
    css_add = B['css'].replace('#s9-bmw-5-series-page', '#' + rid).replace('5series.css 맨 끝에', key + '.css 맨 끝에')
    # 페이지 공통 리셋(#루트 button{border:none;background:none})에 덮이지 않게 상태 줄·잠금 카드의 버튼을 루트 id 로 고정 (BMW 에는 없는 보강)
    css_add += ('\n/* [VW 2026-12-16] 상태 줄·잠금 카드 버튼 — 페이지 button 리셋에 덮이지 않게 루트 id 고정 */\n'
        '#ROOT button.s9-mbar-btn,#ROOT button.s9-lock-login{display:inline-flex !important;align-items:center;padding:6px 12px !important;border-radius:5px !important;border:1px solid #0b5d3b !important;background:#0b5d3b !important;color:#fff !important;font-family:\'GmarketSansMedium\',\'Pretendard\',sans-serif !important;font-size:13px !important;line-height:1.2 !important;cursor:pointer;white-space:nowrap}\n'
        '#ROOT button.s9-mbar-btn:hover,#ROOT button.s9-lock-login:hover{background:#073f2a !important;border-color:#073f2a !important}\n'
        '#ROOT button.s9-mbar-out{display:inline-flex !important;align-items:center;padding:6px 10px !important;border-radius:5px !important;border:1px solid #d1d5db !important;background:#fff !important;color:#374151 !important;font-size:12px !important;line-height:1.2 !important;cursor:pointer}\n'
        '#ROOT button.s9-mbar-out:hover{background:#f3f4f6 !important}\n'
        '#ROOT .s9-mbar{font-size:13px !important;line-height:1.4}\n').replace('#ROOT', '#' + rid)
    style = style.rstrip('\n') + '\n' + css_add.rstrip('\n') + '\n'

    # 2) 스크립트
    js = script
    def jrep(old, new, cnt=1):
        nonlocal js
        n = js.count(old)
        assert n == cnt, ('js anchor x%d (expected %d): %s' % (n, cnt, old[:100]))
        js = js.replace(old, new)

    # 2-1) 회원 로그인 모듈 — 페이지 스크립트 맨 앞
    assert js.lstrip().startswith('(function(){'), js[:80]
    js = '\n' + B['mem'].rstrip('\n') + '\n' + js.lstrip('\n')

    # 2-2) 가격표: catalog-prices 로더 → catalog 응답(prices) 적용 함수
    i0 = js.index('    // ── 가격표 DB 연동 (catalog_prices 표 · Edge Function catalog-prices)')
    i1 = js.index('    var S9_LABOR_OK=false;')
    js = js[:i0] + (
        '    // ── [등급 2026-12-15] 가격표는 catalog 응답(prices · 33,000원 이상 토큰)에서만 받음 — 내장 가격표 없음 · catalog-prices 호출 안 함 (무료 토큰은 401) ──\n'
        '    var S9_PRICE_BRAND = "vw", S9_PRICE_META = { source:\'none\', updated_at:\'\', note:\'\', version:0 };\n'
        '    function s9ApplyPrices(pr){\n'
        '      try{\n'
        '        if(!pr || !pr.data || typeof pr.data!==\'object\'){ S9_PRICE_META.source = (S9_TIER===\'free\')?\'builtin\':\'none\'; return; }\n'
        '        Object.keys(pr.data).forEach(function(k){ S9_PRICE[k] = pr.data[k]; });\n'
        '        S9_PRICE_META = { source:\'server\', updated_at: pr.updated_at||\'\', note: pr.note||\'\', version: pr.version||0 };\n'
        '        console.log(\'[S9] 가격표(서버) v\'+S9_PRICE_META.version+\' \'+S9_PRICE_META.updated_at);\n'
        '      }catch(err){ console.warn(\'[S9] 가격표 적용 실패\', err); }\n'
        '    }\n') + js[i1:]
    # 등급 변수 (BMW 와 동일 · 결제/문의 주소 포함)
    jrep('    var S9_LABOR_OK=false;\n', '    var S9_LABOR_OK=false;\n' + B['tier'].rstrip('\n') + '\n')
    # 내장 가격표 → 빈 틀
    p0 = js.index('    // ── 오일·케미컬 가격표 (광명점/광주점), 2026-06-16 기준 ──\n    var S9_PRICE = {')
    p1 = js.index('\n    };\n', p0) + len('\n    };\n')
    js = js[:p0] + ('    // [등급 2026-12-15] 내장 가격표 삭제 — 가격표는 33,000원 회원에게만 서버(catalog 응답 prices · 가격표 관리자에서 수정)에서 내려줌. 아래는 빈 틀(형식만)\n'
                    '    var S9_PRICE = { engine:{grades:[],gm:{},gj:{}}, coolant:{items:[],vat:0.1,total:0}, trans:[], dsg:{}, diff:{oils:{},front:0,rear:0,vat:1.1},\n'
                    '      transfer:{oil:0,labor:0,total:0}, ac:{}, battery:{all:[]} };\n') + js[p1:]

    # 2-3) 모델 행 건수: 잠긴 경우 locked 건수
    jrep("return '<span class=\"s9-pills\">'+p('소모품',v.consumables.length)+p('오일',v.fluids.length)+p('작업',v.labor.length)+p('클리닝',v.cleaning.length)+'</span>';",
         "return '<span class=\"s9-pills\">'+p('소모품',v.consumables.length)+p('오일',v.fluids.length)+p('작업',v.locked?v.locked.labor:v.labor.length)+p('클리닝',v.locked?v.locked.cleaning:v.cleaning.length)+'</span>';")

    # 2-4) 가격 버튼: 서버 가격표가 아니면 잠금 표시 · 작업시간 탭 가격표 줄
    jrep("    function priceCellFluid(v,f,fi){\n      if(!s9PriceMatch(v,f)) return '<span class=\"s9-buy-soon\">준비중</span>';",
         "    function priceCellFluid(v,f,fi){\n      if(S9_PRICE_META.source!=='server') return '<span class=\"s9-buy-soon s9-lock-mini\" title=\"구독자 전용 가격표입니다\">\\uD83D\\uDD12 구독자 전용</span>';\n      if(!s9PriceMatch(v,f)) return '<span class=\"s9-buy-soon\">준비중</span>';")
    jrep("    function s9DocEmbed(url){ if(!url) return '';", B['strip'].rstrip('\n') + "\n    function s9DocEmbed(url){ if(!url) return '';")

    # 2-5) 작업 매뉴얼 목록: 잠금 줄
    jrep("    function s9MethodListHTML(v){ var items=s9MethodItems(v).filter(s9MethodOk); if(!items.length) return '';",
         "    function s9MethodListHTML(v){ var lm=v&&S9_MD[v.variant_key]; if(lm&&lm.locked&&lm.locked.manuals) return '<div class=\"s9-lock-line\">\\uD83D\\uDD12 이 차종 작업 매뉴얼 '+lm.locked.manuals+'건은 구독자 전용 자료입니다.</div>'; var items=s9MethodItems(v).filter(s9MethodOk); if(!items.length) return '';")
    # 2-6) method-docs 호출: device · 연 차종 variant_key · locked · view
    jrep("fetch(S9_METHOD_DOCS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:S9_CATALOG.token, series:S9_CATALOG.series, engine_code:v.engine_code||'', codes:g.codes||'', model_type:v.model_type||'', trans:s9TransText(v)})})",
         "fetch(S9_METHOD_DOCS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({device:s9Dev(), token:S9_CATALOG.token, series:S9_CATALOG.series, variant_key:(s9Opened(vk)?vk:undefined), engine_code:v.engine_code||'', codes:g.codes||'', model_type:v.model_type||'', trans:s9TransText(v)})})")
    jrep(".then(function(d){ S9_MD[vk]={loading:false, items:(d&&d.items)||[], synonyms:(d&&d.synonyms)||[], at:Date.now()}; if(state.view==='detail'&&state.vk===vk) s9MethodRefresh(v); })",
         ".then(function(d){ S9_MD[vk]={loading:false, items:(d&&d.items)||[], synonyms:(d&&d.synonyms)||[], locked:(d&&d.locked)||null, at:Date.now()}; if(d&&d.view) S9_VIEW_LAST=d.view; if(state.view==='detail'&&state.vk===vk) s9MethodRefresh(v); })")

    # 2-7) 트러블노트: 잠긴 원인·해결 줄 · 패널 위 잠금 카드
    jrep("      var rows=[['증상',it.symptoms],['원인',it.cause],['해결',it.solution],['코딩',it.coding_required?it.coding_note:''],['비고',it.note]].filter(function(r){ return r[1]; });\n      var foot='';",
         "      var rows=[['증상',it.symptoms],['원인',it.cause],['해결',it.solution],['코딩',it.coding_required?it.coding_note:''],['비고',it.note]].filter(function(r){ return r[1]; });\n      var lockRow=it.locked?'<dt>원인·해결</dt><dd class=\"s9-lock-dd\">\\uD83D\\uDD12 구독자 전용 내용입니다</dd>':'';\n      var foot='';")
    jrep("+'<dl class=\"s9-ki-body\">'+rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'; }).join('')+'</dl>'",
         "+'<dl class=\"s9-ki-body\">'+rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'; }).join('')+lockRow+'</dl>'")
    jrep("      return '<div class=\"s9-ki-panel\">'+list.map(function(it){ return s9IssueCard(it,v); }).join('')+'</div>';",
         "      var nl=list.filter(function(it){ return it.locked; }).length;\n      return '<div class=\"s9-ki-panel\">'+(nl?s9LockCard(v,'트러블노트 원인·해결',nl):'')+list.map(function(it){ return s9IssueCard(it,v); }).join('')+'</div>';")

    # 2-8) 잠금 카드 · 차종 열기 · 로그인 창 (BMW 블록 그대로 · 차종 이름만)
    lock = kr(B['lock']).rstrip('\n')
    lock = lock.replace("function s9AskHref(){ return S9_ASK_URL || ('mailto:'+S9_FIX_EMAIL+", "function s9AskHref(){ return S9_ASK_URL || ('mailto:'+(typeof S9_FIX_EMAIL!=='undefined'?S9_FIX_EMAIL:'')+")
    jrep('    function panelHTML(key,v){\n', lock + '\n    function panelHTML(key,v){\n')

    # 2-9) 패널: 오일·용량 가격 칸 제거 · 작업시간/클리닝 잠금 카드 · 가격표 줄
    jrep("<thead><tr><th>시스템</th><th>유종</th><th>스펙/점도</th><th>용량</th><th>가격</th><th>비고</th><th>수정요청</th></tr></thead>",
         "<thead><tr><th>시스템</th><th>유종</th><th>스펙/점도</th><th>용량</th><th>비고</th><th>수정요청</th></tr></thead>")
    jrep("          <td style=\"text-align:center\">${priceCellFluid(v,f,fi)}${s9FluidSlot(v,f)}</td>\n", "")
    jrep("      if(key==='labor'){\n        const cc=laborCounts(v);", "      if(key==='labor'){\n        if(v.locked) return s9LockCard(v,'작업시간·매뉴얼',v.locked.labor);\n        const cc=laborCounts(v);")
    jrep("          </div>\n          <div class=\"s9-table-wrap\"><table class=\"s9-labor-tbl\">",
         "          </div>\n          ${S9_LB.major==='somo'?s9LaborPriceStrip(v):''}\n          <div class=\"s9-table-wrap\"><table class=\"s9-labor-tbl\">")
    jrep("      if(key==='cleaning'){\n        const rows=v.cleaning||[];", "      if(key==='cleaning'){\n        if(v.locked) return s9LockCard(v,'클리닝',v.locked.cleaning);\n        const rows=v.cleaning||[];")

    # 2-10) 상세 탭: 잠금 건수 · 🔒
    jrep("      const counts={spec:'',issues:s9IssuesForModel(v).length,consumables:v.consumables.length,fluids:v.fluids.length,labor:v.labor.length,cleaning:v.cleaning.length};",
         "      const counts={spec:'',issues:s9IssuesForModel(v).length,consumables:v.consumables.length,fluids:v.fluids.length,labor:(v.locked?v.locked.labor:v.labor.length),cleaning:(v.locked?v.locked.cleaning:v.cleaning.length)};\n"
         "      const lockT={labor:!!v.locked,cleaning:!!v.locked,issues:s9IssuesForModel(v).some(function(it){ return it.locked; })};")
    jrep("$('s9Tabs').innerHTML = TABS.map(t=>`<button class=\"s9-tab ${state.tab===t.key?'on':''}\" data-t=\"${t.key}\">${t.label}${counts[t.key]!==''?`<span class=\"c\">${counts[t.key]}</span>`:''}</button>`).join('');",
         "$('s9Tabs').innerHTML = TABS.map(t=>`<button class=\"s9-tab ${state.tab===t.key?'on':''}\" data-t=\"${t.key}\">${t.label}${counts[t.key]!==''?`<span class=\"c\">${counts[t.key]}</span>`:''}${lockT[t.key]?'<span class=\"s9-tab-lock\" title=\"구독자 전용\">\\uD83D\\uDD12</span>':''}</button>`).join('');")

    # 2-11) 부팅: device · 회원/등급/열람 상태 · 가격표
    jrep("      s9LoadPrices();   // 가격표 DB (병렬 · 실패해도 페이지는 내장 가격표로 동작)\n", "")
    jrep("          body: JSON.stringify({ token: token, series: S9_CATALOG.series })\n", "          body: JSON.stringify({ device: s9Dev(), token: token, series: S9_CATALOG.series })\n")
    jrep("        DATA = payload.data || { generations:[], variants:{} };\n        if(!DATA.generations.length){ s9BootMsg('등록된 차량 데이터가 없습니다.'); return; }",
         "        DATA = payload.data || { generations:[], variants:{} };\n"
         "        S9_TIER = payload.tier || null; S9_VIEW_MODE = payload.view_mode || null; if(payload.view) S9_VIEW_LAST = payload.view;   // (BMW 와 달리 등급을 먼저 정해 무료 방문자에게도 상태 줄이 뜨게)\n"
         "        S9_MEMBER = payload.member || null; if(S9_MEMBER&&S9_MEMBER.status==='active'){ try{ localStorage.removeItem('s9_member_mustpw'); }catch(e){} } s9MemberBar(); if(window.S9Member&&window.S9Member.mustChange&&window.S9Member.mustChange()) setTimeout(s9PwOpen,300);\n"
         "        s9ApplyPrices(payload.prices);\n"
         "        if(!DATA.generations.length){ s9BootMsg('등록된 차량 데이터가 없습니다.'); return; }")

    # 2-12) 클릭: 로그인/비밀번호/로그아웃 · 이 차종 열기
    jrep("    root.addEventListener('click',function(e){ var pp=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-parts]');",
         "    root.addEventListener('click',function(e){ var lb=e.target&&e.target.closest&&e.target.closest('[data-s9-login]'); if(lb){ e.preventDefault(); s9LoginOpen(); return; } var pw=e.target&&e.target.closest&&e.target.closest('[data-s9-pw]'); if(pw){ e.preventDefault(); s9PwOpen(); return; } var lo=e.target&&e.target.closest&&e.target.closest('[data-s9-logout]'); if(lo){ e.preventDefault(); window.S9Member.logout().then(function(){ location.reload(); }); return; } });\n"
         "    root.addEventListener('click',function(e){ var ob=e.target&&e.target.closest&&e.target.closest('[data-open-vk]'); if(ob){ e.preventDefault(); e.stopPropagation(); s9OpenVariant(ob.getAttribute('data-open-vk')); } });\n"
         "    root.addEventListener('click',function(e){ var pp=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-parts]');")

    # 2-13) AI: 한도·등급 안내 + 구독 버튼
    jrep("        if(res.status===401){ addMsg('err','\\uc811\\uadfc \\uad8c\\ud55c \\uc624\\ub958",
         "        if((res.status===403||res.status===429)&&data&&data.error){ addMsg('err',esc(data.error)+(window.s9LockBtnsHTML?window.s9LockBtnsHTML():'')); hist.pop(); return; }\n        if(res.status===401){ addMsg('err','\\uc811\\uadfc \\uad8c\\ud55c \\uc624\\ub958")

    # 검증: 남은 참조
    for bad in ['s9LoadPrices(', 'S9_PRICES_URL', 'functions/v1/catalog-prices']:
        assert bad not in js, '남은 참조: ' + bad
    for need in ['function s9LockCard', 'function s9UpsellCard', 'function s9OpenVariant', 'function s9MemberBar', 'function s9LoginOpen', 'window.S9Member=', 's9LaborPriceStrip(v)', 'S9_PAY_URL', 's9ApplyPrices(payload.prices)']:
        assert need in js, '빠짐: ' + need

    out = s[:st0+7] + style + s[st1:sc0+8] + js + s[sc1:]
    # 문서 머리 주석
    out = out.replace('<!DOCTYPE html>', '<!-- v5 (2026-12-16): 토큰 등급·잠금 카드·회원 로그인·미리 보기 — BMW 5시리즈 베타 패치 이식 (tools/patch_tier_v5.py) -->\n<!DOCTYPE html>', 1)
    return out


def main(argv):
    out = 'dist_v5'; blocks = None; files = []
    i = 0
    while i < len(argv):
        if argv[i] == '--out': out = argv[i+1]; i += 2
        elif argv[i] == '--blocks': blocks = argv[i+1]; i += 2
        else: files.append(argv[i]); i += 1
    if not files or not blocks: print(__doc__); return 1
    B = json.load(open(blocks, encoding='utf-8'))
    os.makedirs(out, exist_ok=True)
    for f in sorted(files):
        base = os.path.basename(f)
        m = re.match(r'^vw_([a-z0-9_]+?)_supabase_token_\d{6}(?:_[a-z0-9]+)*\.html$', base)
        key = m.group(1)
        res = patch(open(f, encoding='utf-8').read(), key, B)
        dst = os.path.join(out, 'vw_%s_supabase_token_261216_tier_v5.html' % key)
        open(dst, 'w', encoding='utf-8', newline='\n').write(res)
        print('%-10s → %s (%d)' % (key, os.path.basename(dst), len(res)))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
