(() => {
  const OFFICIAL_THEMES = [
    {
      id: 'air', code: '01', name: '极简留白', en: 'Air',
      tag: '随笔 / 观点 / 个人公众号',
      desc: '居中黑体、25px 宽留白、双倍行高、墨绿点缀与发丝短线',
      color: '#206953', ink: '#25332f', soft: '#edf6f1', line: '#d4e4de',
      fontFamily: 'sans', fontCss: '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',
      headingFontCss: '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',
      titleColor: '#25332f', bodyColor: '#25332f',
      fontSize: 16, lineHeight: 2, letterSpacing: 0.32, paraSpacing: 16, pagePadding: 25,
      headingTop: 40, headingBottom: 18, cardPadding: 14, cardRadius: 8, imgRadius: 0, imgWidth: 100, dividerThickness: 2,
      indent: false, justify: false,
      thumbPreview: '<div style="text-align:center;font-family:\'PingFang SC\',\'Microsoft YaHei\',sans-serif;"><div style="font-size:7px;font-weight:700;letter-spacing:1.6px;color:#206953;margin-bottom:2px;">NOTE</div><div style="font-size:11px;font-weight:700;color:#25332f;line-height:1.45;margin-bottom:4px;">极简留白标题</div><div style="width:16px;height:1.5px;background:#206953;margin:0 auto 4px;"></div><div style="text-align:left;font-size:8.5px;color:#316251;border-left:1.5px solid #85b39e;padding-left:6px;line-height:1.5;">双倍行高与宽裕呼吸感</div></div>'
    },
    {
      id: 'ledger', code: '02', name: '财经观察', en: 'Ledger',
      tag: '金融 / 经济 / 投研分析',
      desc: '深蓝报头粗细双线、宋体主标题、琥珀棕数字与斑马纹表格',
      color: '#87531e', ink: '#192f40', soft: '#f5f2eb', line: '#cfd8dc',
      fontFamily: 'sans', fontCss: '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',
      headingFontCss: '"Songti SC",STSong,"Noto Serif CJK SC",serif',
      titleColor: '#192f40', bodyColor: '#192f40',
      fontSize: 16, lineHeight: 1.8, letterSpacing: 0.32, paraSpacing: 16, pagePadding: 22,
      headingTop: 31, headingBottom: 14, cardPadding: 14, cardRadius: 0, imgRadius: 0, imgWidth: 100, dividerThickness: 3,
      indent: false, justify: false,
      thumbPreview: '<div style="font-family:\'Songti SC\',STSong,Georgia,serif;"><div style="font-size:7px;font-weight:700;color:#87531e;border-top:2.5px solid #192f40;border-bottom:1px solid #192f40;padding:1.5px 0;margin-bottom:3px;letter-spacing:1px;">LEDGER</div><div style="font-size:11px;font-weight:700;color:#192f40;border-bottom:1.5px solid #192f40;padding-bottom:2px;margin-bottom:4px;"><span style="color:#87531e;font-family:Georgia,serif;margin-right:4px;">01</span>财经观察标题</div><div style="display:flex;justify-content:space-between;font-size:8px;background:#f1f5f7;padding:2px 4px;color:#192f40;"><span>全年支出</span><strong style="color:#87531e;font-family:Georgia,serif;">£24.00</strong></div></div>'
    },
    {
      id: 'signal', code: '03', name: '科技数码', en: 'Signal',
      tag: '手机 / AI / 产品测评',
      desc: '钴蓝等宽编号徽章、青绿三级竖条、深海军蓝反白金句块',
      color: '#244acc', ink: '#131e3d', soft: '#edf2ff', line: '#c6d2f1',
      fontFamily: 'sans', fontCss: '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',
      headingFontCss: '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',
      titleColor: '#131e3d', bodyColor: '#131e3d',
      fontSize: 16, lineHeight: 1.82, letterSpacing: 0.32, paraSpacing: 16, pagePadding: 22,
      headingTop: 31, headingBottom: 14, cardPadding: 14, cardRadius: 8, imgRadius: 0, imgWidth: 100, dividerThickness: 1,
      indent: false, justify: false,
      thumbPreview: '<div style="font-family:\'PingFang SC\',\'Microsoft YaHei\',sans-serif;"><div style="font-size:7px;font-weight:700;font-family:Consolas,monospace;color:#244acc;border-left:4px solid #3455ff;padding-left:4px;margin-bottom:3px;">SIGNAL</div><div style="display:flex;align-items:center;gap:4px;margin-bottom:4px;"><span style="background:#244acc;color:#fff;font-family:Consolas,monospace;font-size:7.5px;font-weight:700;padding:1px 4px;border-radius:2px;">01</span><span style="font-size:11px;font-weight:700;color:#131e3d;">科技数码标题</span></div><div style="background:#13244f;color:#fff;font-size:8px;padding:3px 6px;border-radius:4px;">深海蓝反白重点引述</div></div>'
    },
    {
      id: 'atlas', code: '04', name: '杂志专栏', en: 'Atlas',
      tag: '深度长文 / 人物 / 专题',
      desc: '通篇宋体书卷、斜体 Georgia 大号朱红章节序、居中特稿引语',
      color: '#a23820', ink: '#302822', soft: '#faf3e8', line: '#dfd5c8',
      fontFamily: 'songti', fontCss: '"Songti SC",STSong,"Noto Serif CJK SC",serif',
      headingFontCss: '"Songti SC",STSong,"Noto Serif CJK SC",serif',
      titleColor: '#302822', bodyColor: '#302822',
      fontSize: 16, lineHeight: 1.98, letterSpacing: 0.32, paraSpacing: 16, pagePadding: 24,
      headingTop: 38, headingBottom: 14, cardPadding: 16, cardRadius: 0, imgRadius: 0, imgWidth: 100, dividerThickness: 1,
      indent: false, justify: false,
      thumbPreview: '<div style="text-align:center;font-family:\'Songti SC\',STSong,Georgia,serif;"><div style="font-size:13px;font-style:italic;color:#a23820;font-family:Georgia,serif;line-height:1;">01</div><div style="font-size:11px;font-weight:700;color:#302822;margin:1px 0 3px;">杂志专栏标题</div><div style="font-size:8px;color:#a23820;border-top:1px solid #dfd5c8;border-bottom:1px solid #dfd5c8;padding:2px 0;">朱红斜体与宋体特稿</div></div>'
    }
  ];
  const LEGACY_MAP = { minimal:'air', business:'ledger', finance:'ledger', tech:'signal', news:'signal', magazine:'atlas', warm:'air', classic:'atlas' };
  const DEFAULT_THEME_KEY = 'folio_default_theme_v2';
  const PERSONAL_TPL_KEY = 'folio_personal_templates_v1';
  function normalizeThemeId(id) { if (!id) return getDefaultThemeId(); if (OFFICIAL_THEMES.some(t => t.id === id)) return id; return LEGACY_MAP[id] || 'air'; }
  function getThemeById(id) { const nid = normalizeThemeId(id); return OFFICIAL_THEMES.find(t => t.id === nid) || OFFICIAL_THEMES[0]; }
  function getDefaultThemeId() { try { const s = localStorage.getItem(DEFAULT_THEME_KEY); if (s && OFFICIAL_THEMES.some(t => t.id === s)) return s; } catch {} return 'air'; }
  function setDefaultThemeId(id) { const nid = normalizeThemeId(id); try { localStorage.setItem(DEFAULT_THEME_KEY, nid); } catch {} return nid; }
  function loadPersonalTemplates() { try { const a = JSON.parse(localStorage.getItem(PERSONAL_TPL_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } }
  function savePersonalTemplates(list) { try { localStorage.setItem(PERSONAL_TPL_KEY, JSON.stringify(list)); } catch {} }
  function extractStyleParams(state) {
    return {
      themeId: normalizeThemeId(state.themeId), themeColor: state.themeColor, bodyColor: state.bodyColor, titleColor: state.titleColor,
      fontFamily: state.fontFamily, fontSize: state.fontSize, lineHeight: state.lineHeight, letterSpacing: state.letterSpacing,
      paraSpacing: state.paraSpacing, pagePadding: state.pagePadding, headingTop: state.headingTop, headingBottom: state.headingBottom,
      cardPadding: state.cardPadding, cardRadius: state.cardRadius, imgRadius: state.imgRadius, imgWidth: state.imgWidth,
      dividerThickness: state.dividerThickness, indent: !!state.indent, justify: !!state.justify
    };
  }
  function createPersonalTemplate(name, state) {
    const list = loadPersonalTemplates();
    const tpl = { id: 'ptpl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: String(name || '我的排版模板').trim().slice(0, 40), params: extractStyleParams(state), createdAt: Date.now() };
    list.unshift(tpl); savePersonalTemplates(list); return tpl;
  }
  function renamePersonalTemplate(id, newName) { const list = loadPersonalTemplates(); const it = list.find(x => x.id === id); if (it && newName && newName.trim()) { it.name = newName.trim().slice(0, 40); savePersonalTemplates(list); } return list; }
  function duplicatePersonalTemplate(id) { const list = loadPersonalTemplates(); const it = list.find(x => x.id === id); if (!it) return null; const copy = { id: 'ptpl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: (it.name + ' (副本)').slice(0, 40), params: JSON.parse(JSON.stringify(it.params)), createdAt: Date.now() }; list.unshift(copy); savePersonalTemplates(list); return copy; }
  function deletePersonalTemplate(id) { const list = loadPersonalTemplates().filter(x => x.id !== id); savePersonalTemplates(list); return list; }
  function importPersonalTemplatesJson(json) {
    const items = Array.isArray(json) ? json : (Array.isArray(json?.templates) ? json.templates : (json?.params ? [json] : []));
    if (!items.length) throw new Error('未识别到有效的个人模板数据');
    const existing = loadPersonalTemplates(); let added = 0;
    items.forEach(it => { if (!it || !it.params) return; existing.unshift({ id: 'ptpl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: String(it.name || '导入模板').slice(0, 40), params: extractStyleParams(it.params), createdAt: Date.now() }); added++; });
    savePersonalTemplates(existing); return added;
  }
  const FONT_CSS_MAP = {
    system: '-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Helvetica Neue",sans-serif',
    heiti: '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Heiti SC",sans-serif',
    songti: '"Songti SC",STSong,"Noto Serif CJK SC","SimSun",serif',
    kaiti: '"Kaiti SC","KaiTi","STKaiti",serif',
    serif: 'Georgia,"Songti SC",STSong,"Noto Serif CJK SC",serif',
    sans: '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
  };
  function applyThemeClasses(paperEl, themeId, state) {
    if (!paperEl) return getThemeById(themeId);
    const t = getThemeById(themeId);
    paperEl.classList.remove('air', 'ledger', 'signal', 'atlas');
    paperEl.classList.add('folio', t.id);
    paperEl.setAttribute('data-folio-theme', t.id);
    ['--accent','--ink','--folio-title-color','--folio-font-size','--folio-line-height','--folio-letter-spacing','--folio-para-mb','--folio-pad-x','--folio-font','--folio-indent','--folio-align'].forEach(p => paperEl.style.removeProperty(p));
    paperEl.classList.remove('has-custom-typo', 'has-custom-pad', 'has-custom-font');
    if (!state) return t;
    if (state.themeColor && state.themeColor.toLowerCase() !== t.color.toLowerCase()) paperEl.style.setProperty('--accent', state.themeColor);
    if (state.bodyColor && state.bodyColor.toLowerCase() !== t.ink.toLowerCase()) paperEl.style.setProperty('--ink', state.bodyColor);
    if (state.titleColor && state.titleColor.toLowerCase() !== t.titleColor.toLowerCase()) paperEl.style.setProperty('--folio-title-color', state.titleColor);
    if (state.fontFamily && state.fontFamily !== t.fontFamily) { paperEl.style.setProperty('--folio-font', FONT_CSS_MAP[state.fontFamily] || t.fontCss); paperEl.classList.add('has-custom-font'); }
    const diffFs = state.fontSize !== undefined && Number(state.fontSize) !== t.fontSize;
    const diffLh = state.lineHeight !== undefined && Math.abs(Number(state.lineHeight) - t.lineHeight) > 0.001;
    const diffLs = state.letterSpacing !== undefined && Math.abs(Number(state.letterSpacing) - t.letterSpacing) > 0.001;
    const diffPara = state.paraSpacing !== undefined && Number(state.paraSpacing) !== t.paraSpacing;
    const diffIndent = !!state.indent !== !!t.indent;
    const diffJustify = !!state.justify !== !!t.justify;
    if (diffFs || diffLh || diffLs || diffPara || diffIndent || diffJustify) {
      paperEl.classList.add('has-custom-typo');
      if (diffFs) paperEl.style.setProperty('--folio-font-size', state.fontSize + 'px');
      if (diffLh) paperEl.style.setProperty('--folio-line-height', String(state.lineHeight));
      if (diffLs) paperEl.style.setProperty('--folio-letter-spacing', state.letterSpacing + 'px');
      if (diffPara) paperEl.style.setProperty('--folio-para-mb', state.paraSpacing + 'px');
      if (diffIndent) paperEl.style.setProperty('--folio-indent', state.indent ? '2em' : '0');
      if (diffJustify) paperEl.style.setProperty('--folio-align', state.justify ? 'justify' : 'left');
    }
    if (state.pagePadding !== undefined && Number(state.pagePadding) !== t.pagePadding) { paperEl.style.setProperty('--folio-pad-x', state.pagePadding + 'px'); paperEl.classList.add('has-custom-pad'); }
    return t;
  }
  const EXPORT_WHITELIST = [
    'font-family','font-size','font-weight','font-style','line-height','letter-spacing',
    'color','background-color','margin-top','margin-right','margin-bottom','margin-left',
    'padding-top','padding-right','padding-bottom','padding-left',
    'border-top','border-right','border-bottom','border-left','border-radius',
    'text-align','text-indent','vertical-align','border-collapse','table-layout','overflow-wrap','list-style-type','display'
  ];
  const SEMANTIC_TO_SECTION = new Set(['ASIDE','FIGURE','FIGCAPTION','FOOTER','ARTICLE','HEADER']);
  function serializeForExport(sourceHtml, themeId, state, { platform = 'wechat', targetWidth = 390, clampBleed = true } = {}) {
    const t = getThemeById(themeId);
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;left:-9999px;top:0;width:' + targetWidth + 'px;background:#ffffff;pointer-events:none;visibility:hidden;';
    const paper = document.createElement('div');
    applyThemeClasses(paper, t.id, state);
    // Match the editor's direct-child typography selectors during measurement.
    const body = document.createElement('div');
    body.className = 'editor-body';
    body.innerHTML = sourceHtml || '';
    paper.appendChild(body);
    paper.querySelectorAll('.mp-img-selected,.mp-block-selected').forEach(n => n.classList.remove('mp-img-selected','mp-block-selected'));
    paper.querySelectorAll('[contenteditable]').forEach(n => n.removeAttribute('contenteditable'));
    paper.querySelectorAll('[data-mp-raster]').forEach(n => n.removeAttribute('data-mp-raster'));
    probe.appendChild(paper);
    document.body.appendChild(probe);
    const paperCs = window.getComputedStyle(paper);
    const rootStyle = ['background-color:#ffffff','color:'+paperCs.color,'font-family:'+paperCs.fontFamily,'font-size:'+paperCs.fontSize,'line-height:'+paperCs.lineHeight,'letter-spacing:'+paperCs.letterSpacing,'padding:'+paperCs.paddingTop+' '+paperCs.paddingRight+' '+paperCs.paddingBottom+' '+paperCs.paddingLeft,'overflow-wrap:anywhere','box-sizing:border-box'].join(';');
    // WeChat can discard flex layout while keeping blockified spans. Use a
    // native table only for repeated text rows with matching column counts.
    function exportRows(node, out) {
      const rows = Array.from(node.children);
      if (rows.length < 2 || !['DIV','SECTION'].includes(node.tagName)) return;
      const count = rows[0].children.length;
      const hasText = el => Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
      if (count < 2 || hasText(node) || !rows.every(row =>
        ['DIV','SECTION'].includes(row.tagName) && row.children.length === count &&
        getComputedStyle(row).display === 'flex' && getComputedStyle(row).flexDirection === 'row' &&
        !hasText(row) && !row.querySelector('img') &&
        Array.from(row.children).every(c => c.tagName === 'SPAN' && Number(getComputedStyle(c).flexGrow) > 0)
      )) return;
      const weights = Array.from(rows[0].children, c => Number(getComputedStyle(c).flexGrow));
      const sum = weights.reduce((a,b) => a+b, 0);
      // Flex padding belongs to the row. Distribute only the inner space by weight.
      const first = getComputedStyle(rows[0]);
      const left = parseFloat(first.paddingLeft);
      const right = parseFloat(first.paddingRight);
      const rowWidth = rows[0].getBoundingClientRect().width;
      const widths = weights.map((weight, i) => {
        const edge = (i === 0 ? left : 0) + (i === count - 1 ? right : 0);
        const ratio = weight / sum;
        const fraction = rowWidth > left + right ? (edge + ratio * (rowWidth - left - right)) / rowWidth : ratio;
        return (100 * fraction).toFixed(3) + '%';
      });
      const table = document.createElement('table');
      table.style.cssText = 'width:100%;table-layout:fixed;border-collapse:collapse;border-spacing:0;margin:0;border:none';
      const tbody = table.createTBody();
      Array.from(out.children).forEach(row => {
        const tr = tbody.insertRow();
        const style = row.style;
        Array.from(row.children).forEach((span, i) => {
          const td = tr.insertCell();
          const width = widths[i];
          td.setAttribute('width', width);
          td.style.cssText = 'border:none;box-sizing:border-box;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;width:' + width;
          for (const key of ['padding','borderBottom','borderTop','backgroundColor','textAlign','lineHeight','fontSize','color','fontWeight']) {
            if (style[key]) td.style[key] = style[key];
          }
          if (i > 0) td.style.paddingLeft = '0px';
          if (i < count - 1) td.style.paddingRight = '0px';
          span.style.display = 'inline';
          td.appendChild(span);
        });
      });
      out.replaceChildren(table);
    }
    function cloneWithInlineStyles(node) {
      if (node.nodeType === 3) return document.createTextNode(node.nodeValue || '');
      if (node.nodeType !== 1) return null;
      const tag = node.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE') return null;
      const cs = window.getComputedStyle(node);
      const out = document.createElement(SEMANTIC_TO_SECTION.has(tag) || (platform === 'wechat' && tag === 'DIV') ? 'section' : tag.toLowerCase());
      if (tag === 'A' && node.getAttribute('href')) { out.setAttribute('href', node.getAttribute('href')); out.setAttribute('target', '_blank'); }
      if (tag === 'IMG') { if (node.getAttribute('src')) out.setAttribute('src', node.getAttribute('src')); if (node.getAttribute('alt')) out.setAttribute('alt', node.getAttribute('alt')); }
      if (tag === 'TD' || tag === 'TH') { if (node.getAttribute('colspan')) out.setAttribute('colspan', node.getAttribute('colspan')); if (node.getAttribute('rowspan')) out.setAttribute('rowspan', node.getAttribute('rowspan')); }
      const decls = [];
      EXPORT_WHITELIST.forEach(prop => {
        let val = cs.getPropertyValue(prop);
        if (!val) return;
        if (prop === 'background-color' && (val === 'rgba(0, 0, 0, 0)' || val === 'transparent')) return;
        if (prop.startsWith('border-') && prop !== 'border-radius' && prop !== 'border-collapse' && /^0px\s/.test(val)) return;
        if (prop === 'border-radius' && val === '0px') return;
        if (prop === 'text-indent' && val === '0px') return;
        if (prop === 'vertical-align' && val === 'baseline') return;
        if (prop === 'list-style-type' && tag !== 'UL' && tag !== 'OL' && tag !== 'LI') return;
        if (prop === 'table-layout' && tag !== 'TABLE') return;
        if (prop === 'border-collapse' && tag !== 'TABLE') return;
        if (clampBleed && tag === 'FIGURE' && (prop === 'margin-left' || prop === 'margin-right') && parseFloat(val) < 0) val = '0px';
        decls.push(prop + ':' + val);
      });
      if (tag === 'IMG') { decls.push('width:' + (node.style.width || '100%')); decls.push('max-width:100%'); decls.push('height:auto'); }
      else if (tag === 'TABLE') { decls.push('width:100%'); }
      else if (tag === 'HR') { decls.push('width:' + (t.id === 'air' ? '32px' : (t.id === 'atlas' ? '45px' : '100%'))); decls.push('height:0'); }
      // Keep the number's minimum width without constraining heading text on paste.
      else if (t.id === 'air' && node.matches('h2 > span[data-mp-section-number]')) {
        decls.push('min-width:25px','max-width:100%');
      }
      decls.push('box-sizing:border-box');
      if (decls.length) out.setAttribute('style', decls.join(';'));
      Array.from(node.childNodes).forEach(ch => { const m = cloneWithInlineStyles(ch); if (m) out.appendChild(m); });
      if (platform === 'wechat') exportRows(node, out);
      return out;
    }
    const wrapper = document.createElement('section');
    wrapper.setAttribute('style', rootStyle);
    Array.from(body.childNodes).forEach(ch => { const m = cloneWithInlineStyles(ch); if (m) wrapper.appendChild(m); });
    document.body.removeChild(probe);
    return wrapper.outerHTML;
  }
  
  function detectHeadingLevel(el) {
    if (!el || el.nodeType !== 1) return 0;
    const tag = el.tagName;
    if (tag === 'H1' || tag === 'H2') return 2;
    if (tag === 'H3' || tag === 'H4') return 3;
    if (tag === 'UL' || tag === 'OL' || tag === 'LI' || tag === 'TABLE' || tag === 'BLOCKQUOTE' || tag === 'ASIDE' || tag === 'PRE' || tag === 'HR' || tag === 'IMG' || tag === 'FIGURE') return 0;
    if (el.querySelector('img, table, ul, ol, blockquote, pre')) return 0;
    if (el.querySelector('h1, h2, h3') && el.querySelectorAll('p').length > 0) return 0;
    const pNodes = Array.from(el.querySelectorAll('p'));
    if (pNodes.filter((p) => (p.textContent || '').replace(/\s+/g, '').length >= 25).length >= 2) return 0;
    const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim();
    const charLen = rawText.replace(/\s+/g, '').length;
    if (charLen < 2 || charLen > 55) return 0;
    const selfStyle = (el.getAttribute('style') || '').toLowerCase();
    if (el.hasAttribute('data-mp-soft-bg') || el.hasAttribute('data-mp-border-top')) return 0;
    if (/background(?:-color)?\s*:\s*(?!transparent|none|rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\))/.test(selfStyle) && charLen > 32) return 0;
    let maxFs = 0, isBold = false, hasHeadingBorder = el.hasAttribute('data-mp-border-left') || el.hasAttribute('data-mp-border-bottom-soft');
    function inspectStyle(node) {
      const st = (node.getAttribute && (node.getAttribute('style') || '').toLowerCase()) || '';
      const fsMatch = st.match(/font-size\s*:\s*([\d.]+)\s*px/);
      if (fsMatch) {
        const fs = parseFloat(fsMatch[1]);
        const t = (node.textContent || '').trim();
        if (!(fs >= 40 && /^\d{1,2}$/.test(t)) && fs > maxFs) maxFs = fs;
      }
      if (/font-weight\s*:\s*(bold|bolder|[6-9]00)/.test(st)) isBold = true;
      if (node.tagName === 'STRONG' || node.tagName === 'B') {
        const strongLen = (node.textContent || '').replace(/\s+/g, '').length;
        if (strongLen >= charLen * 0.7) isBold = true;
      }
      if (/border-left\s*:\s*[3-9]px|border-bottom\s*:\s*[1-4]px/.test(st)) hasHeadingBorder = true;
    }
    inspectStyle(el);
    el.querySelectorAll('p, span, div, strong, b').forEach(inspectStyle);
    if (el.getAttribute('data-mp-block') === '1') {
      if (maxFs >= 18 || hasHeadingBorder || (isBold && charLen <= 45)) return (maxFs > 0 && maxFs < 18 && !hasHeadingBorder) ? 3 : 2;
    }
    const endsWithPeriod = /[。；;]$/.test(rawText);
    if (maxFs >= 19 && (isBold || maxFs >= 20) && charLen <= 50) return 2;
    if (maxFs >= 17 && isBold && charLen <= 45 && !endsWithPeriod) return maxFs >= 18 ? 2 : 3;
    if (hasHeadingBorder && isBold && charLen <= 45 && !endsWithPeriod) return 2;
    if (isBold && charLen <= 36 && !endsWithPeriod && /^([一二三四五六七八九十]+、|第[一二三四五六七八九十\d]+[章节部分]|0?\d[\.、/\s·]|Part\s*\d)/i.test(rawText)) return 2;
    return 0;
  }
  function serializeToutiaoNative(sourceHtml) {
    const tmp = document.createElement('div');
    tmp.innerHTML = sourceHtml || '';
    tmp.querySelectorAll('script, style').forEach((n) => n.remove());
    tmp.querySelectorAll('.mp-img-selected, .mp-block-selected').forEach((n) => n.classList.remove('mp-img-selected', 'mp-block-selected'));
    tmp.querySelectorAll('[contenteditable]').forEach((n) => n.removeAttribute('contenteditable'));
    tmp.querySelectorAll('[data-mp-raster]').forEach((n) => n.removeAttribute('data-mp-raster'));
    const out = document.createElement('div');
    function nativeImage(node) {
      const im = document.createElement('img');
      for (const attr of ['src','alt']) if (node.hasAttribute(attr)) im.setAttribute(attr,node.getAttribute(attr));
      im.style.cssText = 'max-width:100%;height:auto;display:block;margin:12px auto;';
      return im;
    }
    function cleanInlineTextHtml(node) {
      const clone = node.cloneNode(true);
      clone.querySelectorAll('*').forEach((el) => {
        const tag = el.tagName;
        if (tag === 'IMG') { el.replaceWith(nativeImage(el)); }
        else if (tag === 'STRONG' || tag === 'B' || tag === 'EM' || tag === 'I' || tag === 'U' || tag === 'S' || tag === 'CODE' || tag === 'BR' || tag === 'A') {
          const href = tag === 'A' ? el.getAttribute('href') : null;
          Array.from(el.attributes).forEach((a) => el.removeAttribute(a.name));
          if (href) { el.setAttribute('href', href); el.setAttribute('target', '_blank'); }
        } else if (tag === 'SPAN') {
          const st = (el.getAttribute('style') || '').toLowerCase();
          const isBold = /font-weight\s*:\s*(bold|bolder|[6-9]00)/.test(st);
          if (isBold) { const strong = document.createElement('strong'); strong.innerHTML = el.innerHTML; el.replaceWith(strong); }
          else { Array.from(el.attributes).forEach((a) => el.removeAttribute(a.name)); }
        } else {
          Array.from(el.attributes).forEach((a) => el.removeAttribute(a.name));
        }
      });
      return clone.innerHTML;
    }
    function extractHeadingText(node) {
      const parts = Array.from(node.querySelectorAll('p, span, div')).filter((el) => !el.querySelector('p, div')).map((el) => (el.textContent || '').trim()).filter(Boolean);
      if (parts.length) return parts.filter((v, i) => i === 0 || v !== parts[i - 1]).join(' ');
      return (node.textContent || '').replace(/\s+/g, ' ').trim();
    }
    function emitNode(node) {
      if (node.nodeType === 3) {
        const t = (node.nodeValue || '').trim();
        if (t) { const p = document.createElement('p'); p.textContent = t; out.appendChild(p); }
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName;
      const hLevel = detectHeadingLevel(node);
      if (hLevel > 0) {
        const h = document.createElement(hLevel === 3 ? 'h3' : 'h2');
        h.setAttribute('style', hLevel === 3 ? 'font-size:17px;font-weight:bold;line-height:1.5;margin:20px 0 10px;' : 'font-size:20px;font-weight:bold;line-height:1.45;margin:24px 0 12px;');
        if (tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'H4') h.innerHTML = cleanInlineTextHtml(node);
        else h.textContent = extractHeadingText(node);
        out.appendChild(h); return;
      }
      if (tag === 'P') {
        const txt = (node.textContent || '').trim();
        if (!txt && !node.querySelector('img')) return;
        const p = document.createElement('p');
        p.innerHTML = node.querySelector('img') ? node.innerHTML : cleanInlineTextHtml(node);
        out.appendChild(p); return;
      }
      if (tag === 'BLOCKQUOTE' || tag === 'ASIDE') {
        const bq = document.createElement('blockquote');
        bq.setAttribute('style', 'border-left:3px solid #cbd5e1;padding:8px 12px;margin:14px 0;color:#374151;');
        bq.innerHTML = cleanInlineTextHtml(node);
        out.appendChild(bq); return;
      }
      if (tag === 'UL' || tag === 'OL') {
        const list = document.createElement(tag.toLowerCase());
        Array.from(node.children).forEach((li) => { if (li.tagName === 'LI') { const nli = document.createElement('li'); nli.innerHTML = cleanInlineTextHtml(li); list.appendChild(nli); } });
        out.appendChild(list); return;
      }
      if (tag === 'TABLE') {
        const tbl = node.cloneNode(true);
        tbl.setAttribute('style', 'width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;');
        tbl.querySelectorAll('th, td').forEach((c) => { c.setAttribute('style', 'border:1px solid #d1d5db;padding:8px;text-align:left;'); });
        out.appendChild(tbl); return;
      }
      if (tag === 'HR') { out.appendChild(document.createElement('hr')); return; }
      if (tag === 'IMG') {
        const p = document.createElement('p');
        p.appendChild(nativeImage(node)); out.appendChild(p); return;
      }
      if (tag === 'FIGURE') {
        // Figures can contain multiple illustrations and real paragraphs.
        Array.from(node.childNodes).forEach(emitNode);
        return;
      }
      if (tag === 'FIGCAPTION' && !node.querySelector('img')) {
        if (!node.textContent.trim()) return;
        const p = document.createElement('p');
        p.style.cssText = 'font-size:13px;color:#6b7280;text-align:center;';
        p.innerHTML = cleanInlineTextHtml(node);
        out.appendChild(p);
        return;
      }
      if (tag === 'PRE') { const pre = document.createElement('pre'); pre.textContent = node.textContent || ''; out.appendChild(pre); return; }
      if (node.getAttribute('data-mp-block') === '1' && !node.querySelector('h1,h2,h3,img,table') && (node.hasAttribute('data-mp-soft-bg') || node.hasAttribute('data-mp-border-left') || node.hasAttribute('data-mp-border-top'))) {
        const bq = document.createElement('blockquote');
        bq.setAttribute('style', 'border-left:3px solid #cbd5e1;padding:8px 12px;margin:14px 0;color:#374151;');
        Array.from(node.children).forEach((ch) => { const t = (ch.textContent || '').trim(); if (!t) return; const p = document.createElement('p'); p.innerHTML = cleanInlineTextHtml(ch); bq.appendChild(p); });
        if (bq.childNodes.length) { out.appendChild(bq); return; }
      }
      Array.from(node.childNodes).forEach(emitNode);
    }
    Array.from(tmp.childNodes).forEach(emitNode);
    return out.innerHTML;
  }
  window.FolioThemes = { LIST: OFFICIAL_THEMES, normalizeThemeId, getThemeById, getDefaultThemeId, setDefaultThemeId, applyThemeClasses, serializeForExport, detectHeadingLevel, serializeToutiaoNative, extractStyleParams, loadPersonalTemplates, createPersonalTemplate, renamePersonalTemplate, duplicatePersonalTemplate, deletePersonalTemplate, importPersonalTemplatesJson };
})();
