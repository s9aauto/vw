#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
폭스바겐 차종 선택 위젯 HTML (아임웹 vw_select 코드 위젯 · <section id="s9-vw-model-selector">…) → pages/select.css + pages/select.js

  · 디자인·검색·탭·아임웹 이미지는 그대로 두고, 카드 링크만 `s9a.co.kr/<모델>_data` → 같은 페이지의 `?series=<key>` 로 바꿈
    (url: "https://s9a.co.kr/cc_arteon_data" → key: "cc_arteon")
  · select.js 는 루트 <section id="s9-vw-page"> 안에 선택 화면을 그림 (loader.js 가 ?series= 없는 주소에서 불러옴 · 단독 사용도 가능)

  사용: python3 tools/make_select.py src/vw_select_261215.html            (출력 폴더 기본 pages/)
"""
import sys, os, re, json, datetime


def build(html_path, out_dir):
    t = open(html_path, encoding='utf-8').read().replace('\r\n', '\n')
    m = re.search(r'<section id="s9-vw-model-selector">', t)
    if not m:
        raise SystemExit('<section id="s9-vw-model-selector"> 를 찾지 못함: ' + html_path)
    body = t[m.end():t.rfind('</section>')]
    sm = re.search(r'<style>(.*?)</style>', body, flags=re.S)
    css = sm.group(1).strip('\n')
    rest = body[sm.end():]
    js_start = rest.find('<script>'); js_end = rest.rfind('</script>')
    markup = rest[:js_start].strip()
    script = rest[js_start + len('<script>'):js_end]
    if '<script' in markup or '<style' in markup or '<script' in rest[js_end:]:
        raise SystemExit('style/script 블록이 하나가 아님: ' + html_path)

    # 1) url → key
    keys = []
    def to_key(mm):
        slug = mm.group(1).lower()                     # golf_data · cc_arteon_data · id4_data
        key = re.sub(r'_data$', '', slug)
        keys.append(key)
        return 'key: "%s"' % key
    script, n_url = re.subn(r'url: "https://s9a\.co\.kr/([a-z0-9_]+)"', to_key, script)
    if n_url == 0:
        raise SystemExit('카드 url 을 찾지 못함')
    if 'url: "' in script:
        raise SystemExit('변환되지 않은 url 이 남아 있음')
    script = script.replace('href="${esc(item.url)}"', 'href="${esc(seriesUrl(item.key))}"')
    assert 'seriesUrl(item.key)' in script, 'href 치환 실패'
    script = script.replace(
        'url   : 각 차종 클릭 시 이동할 페이지 주소 (규칙: s9a.co.kr/모델명_data, 예: golf_data)',
        'key   : loader.js 가 아는 차종 키 (pages/<key>.css|js) — 카드를 누르면 같은 페이지에 ?series=<key> 가 붙어 열림')

    # 2) document.getElementById / querySelectorAll → 선택 화면 섹션(sel) 안에서 찾기
    script, n_id = re.subn(r'document\.getElementById\("([A-Za-z0-9_-]+)"\)', r'sel.querySelector("#\1")', script)
    script, n_qs = re.subn(r'document\.querySelectorAll\("', 'sel.querySelectorAll("', script)
    if 'document.' in script.replace('document.createElement', '').replace('document.currentScript', '').replace('document.body', ''):
        raise SystemExit('document 참조가 남아 있음 — 확인 필요')

    # 3) 래퍼: 루트 #s9-vw-page 안에 <section id="s9-vw-model-selector"> 를 만들고 마크업을 넣은 뒤 원본 스크립트 실행
    inner = script.strip('\n')
    assert inner.lstrip().startswith('(function () {') and inner.rstrip().endswith('})();'), '스크립트가 즉시실행함수 하나가 아님'
    inner = inner.lstrip()[len('(function () {'):].rstrip()[:-len('})();')]
    today = datetime.date.today().strftime('%Y-%m-%d')
    head = ('/* S9 폭스바겐 차종 선택 — 기존 vw_select 위젯(검색·탭·네이비·블루·레드 스트라이프·아임웹 이미지) 그대로, 링크만 같은 페이지의 ?series=<key> 로 (%s)\n'
            '   loader.js 가 ?series= 없는 주소에서 select.css 와 함께 불러옴. 단독으로도 됨:\n'
            '     <section id="s9-vw-page"></section> + select.css + select.js\n'
            '   원본: %s → tools/make_select.py · 카드 이미지·연식 문구는 아래 vwModels 에서 고침\n'
            '   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/vw@main/pages/select.js (+ select.css) */\n'
            % (today, os.path.basename(html_path)))
    wrapper = ('(function () {\n'
               '  var host = document.getElementById("s9-vw-page");\n'
               '  if (!host) { host = document.createElement("section"); host.id = "s9-vw-page"; var cs = document.currentScript; (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(host, cs || null); }\n'
               '  var sel = document.createElement("section"); sel.id = "s9-vw-model-selector"; sel.innerHTML = %s; host.innerHTML = ""; host.appendChild(sel);\n'
               '  var BASE = location.pathname;                                   // 같은 페이지에 ?series= 를 붙여 연다\n'
               '  function seriesUrl(key) { return BASE + "?series=" + key; }\n'
               % json.dumps(markup, ensure_ascii=False))
    js = head + wrapper + inner.rstrip('\n') + '\n})();\n'
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, 'select.css'), 'w', encoding='utf-8', newline='\n').write(
        '/* S9 폭스바겐 차종 선택 — 기존 vw_select 위젯 디자인 그대로 (%s 이관) · 루트 #s9-vw-model-selector 스코프 */\n' % today + css + '\n')
    open(os.path.join(out_dir, 'select.js'), 'w', encoding='utf-8', newline='\n').write(js)
    print('select.css %d  select.js %d  cards %d (url→key %d · getElementById→sel %d · querySelectorAll→sel %d)' % (len(css), len(js), len(keys), n_url, n_id, n_qs))
    print('keys:', ' '.join(keys))
    return keys


if __name__ == '__main__':
    argv = sys.argv[1:]
    out = 'pages'
    if argv and argv[0] == '--out': out = argv[1]; argv = argv[2:]
    if not argv: print(__doc__); sys.exit(1)
    build(argv[0], out)
