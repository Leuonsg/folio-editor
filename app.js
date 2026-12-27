(() => {
  const THEMES = [
    { id: 'dark', name: '极简黑', color: '#111827', fontSize: 16, lineHeight: 1.8 },
    { id: 'blue', name: '商务蓝', color: '#2563eb', fontSize: 15, lineHeight: 1.8 },
    { id: 'green', name: '微信绿', color: '#07c160', fontSize: 15, lineHeight: 1.8 },
    { id: 'orange', name: '活力橙', color: '#ea580c', fontSize: 15, lineHeight: 1.8 },
    { id: 'gold', name: '杂志金', color: '#b45309', fontSize: 15, lineHeight: 1.8 },
    { id: 'purple', name: '轻快紫', color: '#7c3aed', fontSize: 15, lineHeight: 1.8 }
  ];

  function buildGhostNumberHtml(num, eyebrow, title, color) {
    const c = color || state.themeColor;
    const esc = (s) => String(s || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<section data-mp-block="1" style="margin:28px 0 16px;"><p style="margin:0;font-size:64px;font-weight:800;line-height:1;color:#e5e7eb;letter-spacing:-2px;font-family:Georgia,'Helvetica Neue',Arial,sans-serif;">${esc(num)}</p>${eyebrow ? `<p data-mp-color="1" style="margin:-24px 0 6px 2px;font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${c};">${esc(eyebrow)}</p>` : ''}<p style="margin:0 0 12px;font-size:20px;font-weight:800;color:#111827;line-height:1.35;">${title}</p><section style="height:1px;background:#e5e7eb;font-size:0;line-height:0;">&nbsp;</section></section>`;
  }

  const FONT_MAP = { system:'-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Helvetica Neue",sans-serif', heiti:'"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Heiti SC",sans-serif', songti:'"Songti SC","SimSun","STSong",serif', kaiti:'"Kaiti SC","KaiTi","STKaiti",serif', serif:'Georgia,"Songti SC","Noto Serif SC",serif', sans:'"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif' };
  function createDefaultState(themeIdOverride) { const defId = themeIdOverride || (window.FolioThemes?.getDefaultThemeId?.() || 'air'); const t = window.FolioThemes?.getThemeById?.(defId); return { platform:'wechat', themeId:t?t.id:'air', themeColor:t?t.color:'#206953', fontFamily:t?t.fontFamily:'sans', fontSize:t?t.fontSize:16, lineHeight:t?t.lineHeight:2, letterSpacing:t?t.letterSpacing:0.32, paraSpacing:t?t.paraSpacing:16, pagePadding:t?t.pagePadding:25, headingTop:t?t.headingTop:40, headingBottom:t?t.headingBottom:18, cardPadding:t?t.cardPadding:14, cardRadius:t?t.cardRadius:8, imgRadius:t?t.imgRadius:0, imgWidth:t?t.imgWidth:100, dividerThickness:t?t.dividerThickness:2, bodyColor:t?t.bodyColor:'#25332f', titleColor:t?t.titleColor:'#25332f', indent:false, justify:false, toutiaoMode:'native', activeCat:'title' }; }
  const state = createDefaultState();
  let activeArticle = null, platformConfigs = { wechat: { rasterIdx: [] }, toutiao: { rasterIdx: [] } }, isLoadingArticle = false;

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16) || 37;
    const g = parseInt(clean.substring(2, 4), 16) || 99;
    const b = parseInt(clean.substring(4, 6), 16) || 235;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function getTemplates(c) {
    const soft = hexToRgba(c, 0.08);
    const mid = hexToRgba(c, 0.16);
    return {
      title: [
        { name: '幽灵数字标题（杂志风）', html: `<section data-mp-block="1" style="margin:28px 0 16px;"><p style="margin:0;font-size:64px;font-weight:800;line-height:1;color:#e5e7eb;letter-spacing:-2px;font-family:Georgia,'Helvetica Neue',Arial,sans-serif;">01</p><p data-mp-color="1" style="margin:-24px 0 6px 2px;font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${c};">SECTION 01 · INSIGHT</p><p style="margin:0 0 12px;font-size:20px;font-weight:800;color:#111827;line-height:1.35;">这里输入黑粗中文大标题</p><section style="height:1px;background:#e5e7eb;font-size:0;line-height:0;">&nbsp;</section></section>` },
        { name: '经典竖线标题', html: `<section data-mp-block="1" style="margin:22px 0 12px;padding-left:12px;border-left:4px solid ${c};" data-mp-border-left="1"><p style="margin:0;font-size:17px;font-weight:bold;color:#111827;line-height:1.4;">这里输入小节标题</p></section>` },
        { name: '胶囊底色标题', html: `<section data-mp-block="1" style="margin:24px 0 14px;text-align:center;"><span data-mp-bg="1" style="display:inline-block;padding:6px 20px;border-radius:999px;background:${c};color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:1px;">01 · 重点章节标题</span></section>` },
        { name: '序号下划线标题', html: `<section data-mp-block="1" style="margin:22px 0 12px;border-bottom:1px solid ${mid};padding-bottom:6px;" data-mp-border-bottom-soft="1"><span data-mp-bg="1" style="display:inline-block;padding:2px 8px;border-radius:4px;background:${c};color:#fff;font-size:13px;font-weight:bold;margin-right:8px;">01</span><span style="font-size:16px;font-weight:bold;color:#111827;">小节标题内容</span></section>` },
        { name: '居中装饰标题', html: `<section data-mp-block="1" style="margin:24px 0 14px;text-align:center;"><p style="margin:0;font-size:17px;font-weight:bold;color:${c};letter-spacing:1.5px;" data-mp-color="1">✦ 章节核心观点 ✦</p><p style="margin:4px 0 0;font-size:12px;color:#9ca3af;letter-spacing:2px;">SUBTITLE HERE</p></section>` }
      ],
      card: [
        { name: '重点提示卡片', html: `<section data-mp-block="1" data-mp-soft-bg="1" data-mp-border-left="1" style="margin:16px 0;padding:14px 16px;background:${soft};border-left:4px solid ${c};border-radius:6px;"><p style="margin:0 0 6px;font-weight:bold;color:${c};font-size:14px;" data-mp-color="1">💡 划重点</p><p style="margin:0;font-size:14px;color:#374151;line-height:1.75;">在这里写核心结论、避坑指南或数据亮点，读者一眼就能看到重点。</p></section>` },
        { name: '引号金句卡片', html: `<section data-mp-block="1" style="margin:18px 0;padding:18px 20px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;"><p data-mp-color="1" style="margin:0;font-size:28px;line-height:1;color:${c};font-family:Georgia,serif;">“</p><p style="margin:4px 0 8px;font-size:15px;color:#1f2937;line-height:1.8;font-weight:500;">把文章中最值得转发的一句金句放在这里，视觉层次瞬间提升。</p><p style="margin:0;text-align:right;font-size:12px;color:#9ca3af;">—— 来源 / 作者</p></section>` },
        { name: '白底阴影正文框', html: `<section data-mp-block="1" style="margin:16px 0;padding:16px 18px;background:#ffffff;border:1px solid #e5e7eb;border-top:3px solid ${c};border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.04);" data-mp-border-top="1"><p style="margin:0;font-size:14px;color:#374151;line-height:1.8;">适合放步骤清单、参数对比或案例拆解，清爽干净不杂乱。</p></section>` }
      ],
      image: [
        { name: '圆角配图 + 图注', html: `<section data-mp-block="1" style="margin:18px 0;text-align:center;"><img src="https://picsum.photos/800/450" style="width:100%;border-radius:8px;display:block;margin:0 auto;box-shadow:0 4px 12px rgba(0,0,0,0.08);" /><p style="margin:8px 0 0;font-size:12px;color:#9ca3af;text-align:center;">▲ 点击上方工具栏「插图」可替换为你本地的图片</p></section>` },
        { name: '双图并排对比', html: `<section data-mp-block="1" style="margin:18px 0;"><section style="display:flex;gap:10px;align-items:flex-start;"><section style="flex:1;text-align:center;"><img src="https://picsum.photos/400/300?1" style="width:100%;border-radius:8px;display:block;" /><p style="margin:6px 0 0;font-size:12px;color:#9ca3af;">图一说明</p></section><section style="flex:1;text-align:center;"><img src="https://picsum.photos/400/300?2" style="width:100%;border-radius:8px;display:block;" /><p style="margin:6px 0 0;font-size:12px;color:#9ca3af;">图二说明</p></section></section></section>` },
        { name: '左图右文推荐卡', html: `<section data-mp-block="1" style="margin:18px 0;padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;display:flex;gap:12px;align-items:center;"><img src="https://picsum.photos/200/200" style="width:88px;height:88px;object-fit:cover;border-radius:8px;flex-shrink:0;" /><section style="flex:1;"><p style="margin:0 0 4px;font-size:15px;font-weight:700;color:#111827;">图文卡片标题</p><p style="margin:0;font-size:13px;color:#64748b;line-height:1.6;">适合放产品推荐、人物介绍或延伸阅读卡片。</p></section></section>` }
      ],
      divider: [
        { name: '极简渐变分隔线', html: `<section data-mp-block="1" style="margin:24px 0;text-align:center;"><div data-mp-bg="1" style="height:2px;width:60%;margin:0 auto;background:linear-gradient(90deg,transparent,${c},transparent);"></div></section>` },
        { name: '三点呼吸分隔符', html: `<section data-mp-block="1" style="margin:22px 0;text-align:center;color:${c};letter-spacing:10px;font-size:14px;" data-mp-color="1">• • •</section>` },
        { name: '文末点赞关注引导卡', html: `<section data-mp-block="1" data-mp-soft-bg="1" style="margin:26px 0 10px;padding:16px;border-radius:10px;background:${soft};text-align:center;"><p data-mp-color="1" style="margin:0 0 6px;font-size:15px;font-weight:bold;color:${c};">觉得有帮助？别忘了点赞 + 在看 👍</p><p style="margin:0;font-size:13px;color:#64748b;">点击上方关注，持续分享实用干货与行业观察</p></section>` }
      ]
    };
  }

  const editor = document.getElementById('editor');
  const articleTitle = document.getElementById('articleTitle');
  const articleFrame = document.getElementById('articleFrame');
  const frameLabel = document.getElementById('frameLabel');
  const tplList = document.getElementById('tplList');
  const themeGrid = document.getElementById('themeGrid');
  const customColor = document.getElementById('customColor');
  const colorHex = document.getElementById('colorHex');
  const fontSizeRange = document.getElementById('fontSizeRange');
  const fontSizeVal = document.getElementById('fontSizeVal');
  const lineHeightRange = document.getElementById('lineHeightRange');
  const lineHeightVal = document.getElementById('lineHeightVal');
  const letterSpaceRange = document.getElementById('letterSpaceRange');
  const letterSpaceVal = document.getElementById('letterSpaceVal');
  const toggleIndent = document.getElementById('toggleIndent');
  const toggleJustify = document.getElementById('toggleJustify');
  const wordCount = document.getElementById('wordCount');
  const saveStatus = document.getElementById('saveStatus');
  const toast = document.getElementById('toast');

  document.getElementById('metaDate').textContent = new Date().toLocaleDateString('zh-CN');

  function showToast(msg, withJumpLinks = false) {
    if (withJumpLinks) {
      toast.innerHTML = `<span>${msg}</span><a class="toast-link" href="https://mp.weixin.qq.com/" target="_blank" rel="noopener">去公众号粘贴 ↗</a><a class="toast-link tt" href="https://mp.toutiao.com/" target="_blank" rel="noopener">去今日头条 ↗</a>`;
    } else {
      toast.textContent = msg;
    }
    toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.add('hidden'), withJumpLinks ? 6000 : 2600);
  }

  function renderThemes() {
    themeGrid.innerHTML = '';
    THEMES.forEach((t) => {
      const btn = document.createElement('div');
      btn.className = 'theme-chip' + (state.themeColor.toLowerCase() === t.color ? ' active' : '');
      btn.innerHTML = `<span class="theme-dot" style="background:${t.color}"></span><span>${t.name}</span>`;
      btn.addEventListener('click', () => { applyThemeColor(t.color); applyTypography(); });
      themeGrid.appendChild(btn);
    });
  }

  function renderTemplates() {
    const templates = getTemplates(state.themeColor);
    if (!Array.isArray(templates[state.activeCat])) state.activeCat = 'title';
    const list = templates[state.activeCat];
    document.querySelectorAll('#tplTabs [data-cat]').forEach(tab => {
      const active = tab.dataset.cat === state.activeCat;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    tplList.innerHTML = '';
    list.forEach((tpl, idx) => {
      const card = document.createElement('div');
      card.className = 'tpl-card';
      card.innerHTML = `<div class="tpl-name">${tpl.name}</div><div class="tpl-preview">${tpl.html}</div>`;
      card.addEventListener('mousedown', (e) => e.preventDefault());
      card.addEventListener('click', () => { if (window.FolioP1 && window.FolioP1.tryConvertSelection(state.activeCat, idx, tpl)) return; if (state.activeCat === 'title' && idx === 0) openGhostModal(); else { pushUndo(true); insertHtmlAtCursor(tpl.html + '<p><br></p>'); } });
      tplList.appendChild(card);
    });
  }

  function insertHtmlAtCursor(html) {
    editor.focus();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
      document.execCommand('insertHTML', false, html);
    } else {
      editor.insertAdjacentHTML('beforeend', html);
    }
    applyTypography();
    saveDraft();
    if (window.innerWidth <= 900) {
      setMobilePane('editor');
      showToast('✅ 已插入组件');
    }
  }

  const mobileNav = document.getElementById('mobileNav');
  function setMobilePane(pane) {
    document.body.classList.remove('mobile-pane-templates', 'mobile-pane-theme');
    if (pane === 'templates') document.body.classList.add('mobile-pane-templates');
    else if (pane === 'theme') document.body.classList.add('mobile-pane-theme');
    if (mobileNav) {
      mobileNav.querySelectorAll('.mnav-btn').forEach((b) => b.classList.toggle('active', b.dataset.pane === pane));
    }
  }
  if (mobileNav) {
    mobileNav.addEventListener('click', (e) => {
      const btn = e.target.closest('.mnav-btn');
      if (!btn) return;
      const pane = btn.dataset.pane;
      if (pane === 'drafts') { setMobilePane('editor'); document.getElementById('draftsDrawer')?.classList.remove('hidden'); window.FolioP1?.renderDraftsList?.(); } else if (pane === 'md') { setMobilePane('editor'); mdModal.classList.remove('hidden'); mdInput.focus(); }
      else setMobilePane(pane);
    });
  }

  function applyThemeColor(color) {
    state.themeColor = color;
    customColor.value = color;
    colorHex.textContent = color;
    document.documentElement.style.setProperty('--theme', color);
    document.documentElement.style.setProperty('--theme-soft', hexToRgba(color, 0.1));
    const soft = hexToRgba(color, 0.08);
    const mid = hexToRgba(color, 0.16);
    editor.querySelectorAll('[data-mp-border-left]').forEach((el) => (el.style.borderLeftColor = color));
    editor.querySelectorAll('[data-mp-border-top]').forEach((el) => (el.style.borderTopColor = color));
    editor.querySelectorAll('[data-mp-border-bottom-soft]').forEach((el) => (el.style.borderBottomColor = mid));
    editor.querySelectorAll('[data-mp-bg]').forEach((el) => {
      if (el.style.background && el.style.background.includes('gradient')) el.style.background = `linear-gradient(90deg,transparent,${color},transparent)`;
      else el.style.background = color;
    });
    editor.querySelectorAll('[data-mp-soft-bg]').forEach((el) => (el.style.background = soft));
    editor.querySelectorAll('[data-mp-color]').forEach((el) => (el.style.color = color));
    renderThemes();
    renderTemplates();
    saveDraft();
  }

  function countPlainWords(text) { return String(text || '').replace(/[\u00A0\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, '').length; }
  function countWordsFromHtml(html) { if (!html) return 0; const tmp = document.createElement('div'); tmp.innerHTML = html; tmp.querySelectorAll('script, style, [aria-hidden="true"], [data-mp-decor="1"]').forEach((n) => n.remove()); return countPlainWords(tmp.textContent || ''); }
  function markSectionNumbers(root) {
    for (const part of root.querySelectorAll('h2 > span')) {
      const number = !part.children.length && /^\d{1,3}$/.test(part.textContent.trim());
      part.toggleAttribute('data-mp-section-number', number);
    }
  }
  function applyTypography() {
    markSectionNumbers(editor);
    state.themeId = window.FolioThemes ? window.FolioThemes.normalizeThemeId(state.themeId) : (state.themeId || 'air');
    const articlePaper = document.getElementById('articlePaper');
    if (window.FolioThemes && articlePaper) {
      window.FolioThemes.applyThemeClasses(articlePaper, state.themeId, state);
      articlePaper.classList.toggle('has-inline-h1', !!editor.querySelector(':scope > h1, :scope > .kicker'));
    }
    editor.style.fontFamily = ''; editor.style.fontSize = ''; editor.style.lineHeight = ''; editor.style.letterSpacing = ''; editor.style.color = ''; editor.style.paddingLeft = ''; editor.style.paddingRight = '';
    if (articleTitle) { articleTitle.style.color = ''; articleTitle.style.fontFamily = ''; }
    updateStats(); window.FolioP1?.syncDualPreview?.();
  }
  function updateStats() { const bodyWords = countWordsFromHtml(editor.innerHTML), titleWords = countPlainWords(articleTitle.value), mins = Math.max(1, Math.ceil((bodyWords + titleWords) / 400)); wordCount.textContent = '正文 ' + bodyWords + ' 字 · 标题 ' + titleWords + ' 字 · 约 ' + mins + ' 分钟'; }
  function snapshotPlatformRaster(plat) { const blocks = Array.from(editor.querySelectorAll('[data-mp-block="1"], blockquote, table')), idx = []; blocks.forEach((b, i) => { if (b.getAttribute('data-mp-raster') === '1') idx.push(i); }); const extra = Array.from(editor.querySelectorAll('[data-mp-raster="1"]')).filter(n => !blocks.includes(n));
    const nodes = Array.from(editor.querySelectorAll('*'));
    const rasterExtra = extra.map(n => ({ index: nodes.indexOf(n), tag: n.tagName, text: n.textContent.slice(0, 80) }));
    platformConfigs[plat] = { ...(platformConfigs[plat] || {}), rasterIdx: idx, rasterExtra }; }
  function restorePlatformRaster(plat) { editor.querySelectorAll('[data-mp-raster="1"]').forEach((el) => el.removeAttribute('data-mp-raster')); const cfg = platformConfigs[plat]; if (cfg && Array.isArray(cfg.rasterIdx) && cfg.rasterIdx.length) { const blocks = Array.from(editor.querySelectorAll('[data-mp-block="1"], blockquote, table')); cfg.rasterIdx.forEach((i) => { if (blocks[i]) blocks[i].setAttribute('data-mp-raster', '1'); }); }
    if (cfg?.rasterExtra?.length) {
      const nodes = editor.querySelectorAll('*');
      cfg.rasterExtra.forEach(({index, tag, text}) => {
        const n = nodes[index];
        if (n?.tagName === tag && n.textContent.slice(0, 80) === text && !n.closest('[data-mp-raster]') && !n.querySelector('[data-mp-raster]')) n.setAttribute('data-mp-raster', '1');
      });
    }
    syncRasterButton();
  }
  function setPlatform(plat, { skipSave = false } = {}) { if (!plat) plat = 'wechat'; if (state.platform !== plat && !skipSave) snapshotPlatformRaster(state.platform); state.platform = plat; document.querySelectorAll('.plat-btn').forEach((b) => b.classList.toggle('active', b.dataset.platform === plat)); if (plat === 'wechat') { articleFrame.className = 'article-frame wechat-mode'; frameLabel.textContent = '微信公众号预览（手机端）'; } else { articleFrame.className = 'article-frame toutiao-mode'; frameLabel.textContent = '今日头条预览（宽屏模式）'; } if (!skipSave) { restorePlatformRaster(plat); saveDraft(true); } }
  let saveTimer = null;
  async function persistNow(manual = false) {
    if (isLoadingArticle) {
      if (manual) showToast('文章加载中，请稍后再保存');
      return;
    }
    if (manual) clearTimeout(saveTimer);
    snapshotPlatformRaster(state.platform);
    const payload = { title: articleTitle.value, html: editor.innerHTML, state: { ...state }, platformConfigs: JSON.parse(JSON.stringify(platformConfigs)) };
    try { localStorage.setItem('mopai_draft_v1', JSON.stringify(payload)); } catch {}
    if (window.FolioDB && activeArticle) {
      try {
        const record = { ...activeArticle, ...payload, title: payload.title || '未命名文章' };
        // An explicit save turns even an untouched editor into a listed draft.
        if (manual) delete record.emptyEditor;
        const saved = await window.FolioDB.saveArticle(record);
        if (activeArticle?.id === saved.id) {
          activeArticle = saved;
          await window.FolioDB.setMeta('activeArticleId', saved.id);
        }
        await window.FolioP1?.updateDraftsBadge?.();
        saveStatus.style.color = '#10b981';
        saveStatus.textContent = (manual ? '已手动保存 ' : '已保存 ') + new Date().toLocaleTimeString('zh-CN', { hour12: false });
        if (manual) {
          if (!document.getElementById('draftsDrawer')?.classList.contains('hidden')) {
            await window.FolioP1?.renderDraftsList?.();
          }
          showToast('已保存到草稿箱');
        }
      } catch (err) {
        saveStatus.style.color = '#dc2626';
        saveStatus.textContent = '保存失败';
        showToast('本地 IndexedDB 保存失败：' + (err.message || '存储空间不足'));
      }
    } else if (manual) {
      saveStatus.style.color = '#dc2626';
      saveStatus.textContent = '未保存到草稿箱';
      showToast('草稿箱暂不可用，请保留当前页面并稍后重试');
    } else {
      saveStatus.style.color = '#10b981';
      saveStatus.textContent = '已保存';
    }
  }
  function saveDraft(immediate = false) { if (isLoadingArticle) return; clearTimeout(saveTimer); if (immediate) persistNow(false); else saveTimer = setTimeout(() => persistNow(false), 180); }
  function buildExportHtml() { applyTypography(); if (window.FolioThemes && window.FolioThemes.serializeForExport) return window.FolioThemes.serializeForExport(editor.innerHTML, state.themeId, state, { platform: state.platform, targetWidth: 390, clampBleed: true }); const ff = FONT_MAP[state.fontFamily] || FONT_MAP.system; const wrapper = document.createElement('section'); wrapper.setAttribute('style', 'font-family:' + ff + ';font-size:' + state.fontSize + 'px;line-height:' + state.lineHeight + ';letter-spacing:' + state.letterSpacing + 'px;color:' + (state.bodyColor || '#2b2b2b') + ';padding:0 ' + (state.pagePadding ?? 22) + 'px;word-break:break-word;'); wrapper.innerHTML = editor.innerHTML; wrapper.querySelectorAll('[data-mp-raster]').forEach((el) => el.removeAttribute('data-mp-raster')); return wrapper.outerHTML; }

  function isChapterOrBodyContainer(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'P' || tag === 'UL' || tag === 'OL' || tag === 'H1' || tag === 'H2' || tag === 'H3') return false;
    const hasHeading = !!el.querySelector('h1, h2, h3');
    const pNodes = Array.from(el.querySelectorAll('p'));
    const bodyPCount = pNodes.filter((p) => countPlainWords(p.textContent) >= 25).length;
    const totalWords = countPlainWords(el.textContent);
    if (hasHeading && pNodes.length > 0) return true;
    if (bodyPCount >= 2) return true;
    if (tag !== 'TABLE' && totalWords > 200) return true;
    return false;
  }
  function hasOriginalImage(el) {
    return el.matches('img,picture') || !!el.querySelector('img,picture');
  }
  // A saved mark can predate an image insertion. Never flatten the photo,
  // its caption or the body inside a mixed card, even in visual mode.
  function protectedRasterTarget(el) {
    if (hasOriginalImage(el)) return true;
    for (let parent = el.parentElement; parent && parent !== editor; parent = parent.parentElement) {
      if ((parent.matches('figure,aside,blockquote,table,[data-mp-block="1"],[data-mp-border-left]') ||
           hasCardStyle(parent) || parent.style.borderLeftWidth) && hasOriginalImage(parent)) {
        return !el.matches('h1,h2,h3,h4') || parent.matches('figure');
      }
    }
    return false;
  }
  function clearStaleRasterMarks() {
    editor.querySelectorAll('[data-mp-raster="1"]').forEach(node => {
      if (protectedRasterTarget(node)) node.removeAttribute('data-mp-raster');
    });
  }
  function isAllowedHybridRaster(el) {
    if (!el || el.nodeType !== 1 || protectedRasterTarget(el)) return false;
    if (isChapterOrBodyContainer(el)) return false;
    const tag = el.tagName;
    if (tag === 'TABLE' || tag === 'BLOCKQUOTE' || tag === 'ASIDE') return true;
    if (el.getAttribute('data-mp-block') === '1') {
      const txt = countPlainWords(el.textContent);
      const isCard = el.hasAttribute('data-mp-soft-bg') || el.hasAttribute('data-mp-border-top') || /background\s*:/.test((el.getAttribute('style') || '').toLowerCase());
      return isCard && txt > 0 && txt <= 180;
    }
    return false;
  }
  function classifyTopLevelBlock(el) {
    if (!el || el.nodeType !== 1) return { kind: 'text', label: '普通正文', isBody: true };
    const tag = el.tagName;
    if (hasOriginalImage(el) && countPlainWords(el.textContent)) return { kind: 'mixed', label: '图文卡片（保留原图与文字）', isBody: false };
    if (tag === 'IMG' || (tag === 'FIGURE' && el.querySelector('img')) || (el.querySelector('img') && countPlainWords(el.textContent) < 40)) return { kind: 'orig-img', label: '原始图片', isBody: false };
    if (tag === 'TABLE' || el.querySelector('table')) return { kind: 'table', label: '数据表格', isBody: false };
    const hLvl = window.FolioThemes?.detectHeadingLevel ? window.FolioThemes.detectHeadingLevel(el) : ((tag === 'H1' || tag === 'H2') ? 2 : (tag === 'H3' ? 3 : 0)); if (hLvl > 0) return { kind: 'heading', label: hLvl === 3 ? '二级标题 (H3)' : '章节标题 (H2)', isBody: false };
    if (tag === 'BLOCKQUOTE' || tag === 'ASIDE') return { kind: 'card', label: '引用/提示卡片', isBody: false };
    if (tag === 'UL' || tag === 'OL') return { kind: 'list', label: '列表正文', isBody: true };
    if (tag === 'HR') return { kind: 'divider', label: '分隔线', isBody: false };
    if (isChapterOrBodyContainer(el)) return { kind: 'chapter', label: '章节正文容器（禁止整块转图）', isBody: true };
    if (hasCardStyle(el)) return { kind: 'card', label: '信息卡片', isBody: false };
    if (el.getAttribute('data-mp-block') === '1') {
      const words = countPlainWords(el.textContent);
      const isCard = el.hasAttribute('data-mp-soft-bg') || el.hasAttribute('data-mp-border-top') || /background\s*:/.test((el.getAttribute('style') || '').toLowerCase());
      if (isCard) return { kind: 'card', label: '信息卡片', isBody: false };
      if (words <= 55) return { kind: 'heading', label: '章节标题组件', isBody: false };
      return { kind: 'chapter', label: '复合正文块', isBody: true };
    }
    return { kind: 'text', label: '普通正文', isBody: true };
  }
  function analyzePublishPlan(mode) {
    const plat = state.platform;
    const effectiveMode = plat === 'toutiao' ? (mode || state.toutiaoMode || 'native') : 'wechat';
    const sourceTotalWords = countWordsFromHtml(editor.innerHTML);
    const origImgCount = editor.querySelectorAll('img').length;
    syncRasterButton();
    const allMarkedNodes = Array.from(editor.querySelectorAll('[data-mp-raster="1"]'));
    const activeRasterSet = new Set();
    if (effectiveMode === 'hybrid') allMarkedNodes.forEach((n) => { if (isAllowedHybridRaster(n)) activeRasterSet.add(n); });
    else if (effectiveMode !== 'native') allMarkedNodes.forEach((n) => activeRasterSet.add(n));
    const blocks = [];
    let rasterTextWords = 0, bodyRasterWarning = false;
    Array.from(editor.children).forEach((el, idx) => {
      const words = countPlainWords(el.textContent);
      if (words === 0 && !el.querySelector('img') && el.tagName !== 'HR') return;
      const meta = classifyTopLevelBlock(el);
      const isMarked = el.getAttribute('data-mp-raster') === '1' || !!el.querySelector('[data-mp-raster="1"]');
      const targets = activeRasterSet.has(el) ? [el] : Array.from(el.querySelectorAll('[data-mp-raster="1"]')).filter(n => activeRasterSet.has(n));
      const willRaster = targets.length > 0;
      const imageWords = targets.reduce((sum, n) => sum + [...headingPrefix(n), n].reduce((total, part) => total + countPlainWords(part.textContent), 0), 0);
      rasterTextWords += imageWords;
      if (targets.some(n => classifyTopLevelBlock(n).isBody || isChapterOrBodyContainer(n))) bodyRasterWarning = true;
      const canToggleRaster = effectiveMode === 'visual' ? (!protectedRasterTarget(el) && el.tagName !== 'HR') : (effectiveMode === 'hybrid' ? isAllowedHybridRaster(el) : false);
      blocks.push({ idx, el, imageWords, label: meta.label, kind: meta.kind, isBody: meta.isBody, words, snippet: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 46), isMarked, willRaster, canToggleRaster });
    });
    let nativePreviewHtml = '', exportedRealTextWords = Math.max(0, sourceTotalWords - rasterTextWords), nativeTextLoss = 0;
    if (effectiveMode === 'native') {
      nativePreviewHtml = window.FolioThemes?.serializeToutiaoNative ? window.FolioThemes.serializeToutiaoNative(editor.innerHTML) : editor.innerHTML;
      exportedRealTextWords = countWordsFromHtml(nativePreviewHtml);
      nativeTextLoss = Math.max(0, sourceTotalWords - exportedRealTextWords);
    }
    function countStructure(rootEl, useDetector) {
      let headings = 0; const seenH = new Set();
      if (useDetector && window.FolioThemes?.detectHeadingLevel) {
        rootEl.querySelectorAll('h1,h2,h3,h4,div,section,p').forEach((n) => {
          let p = n.parentElement; while (p && p !== rootEl) { if (seenH.has(p)) return; p = p.parentElement; }
          if (window.FolioThemes.detectHeadingLevel(n) > 0) { headings++; seenH.add(n); }
        });
      } else { headings = rootEl.querySelectorAll('h1,h2,h3,h4').length; }
      const bolds = rootEl.querySelectorAll('strong, b, span[style*="font-weight:bold"], span[style*="font-weight: bold"], span[style*="font-weight:700"], span[style*="font-weight: 700"], span[style*="font-weight:800"], span[style*="font-weight: 800"]').length;
      const lists = rootEl.querySelectorAll('ul, ol').length;
      const quotes = rootEl.querySelectorAll('blockquote, aside, [data-mp-soft-bg="1"]').length;
      return { headings, bolds, lists, quotes };
    }
    const origStruct = countStructure(editor, true);
    let expStruct = origStruct;
    if (effectiveMode === 'native') { const expDiv = document.createElement('div'); expDiv.innerHTML = nativePreviewHtml; expStruct = countStructure(expDiv, false); }
    const headingRetentionPct = origStruct.headings > 0 ? Math.min(100, Math.round((expStruct.headings / origStruct.headings) * 100)) : 100;
    const headingLoss = Math.max(0, origStruct.headings - expStruct.headings);
    const genImgCount = activeRasterSet.size;
    const retentionPct = sourceTotalWords > 0 ? Math.min(100, Math.round((exportedRealTextWords / sourceTotalWords) * 1000) / 10) : 100;
    return { plat, effectiveMode, sourceTotalWords, keptTextWords: exportedRealTextWords, rasterTextWords, retentionPct, origImgCount, genImgCount, legacyMarkedCount: allMarkedNodes.length, bodyRasterWarning, nativeTextLoss, nativePreviewHtml, origStruct, expStruct, headingRetentionPct, headingLoss, activeRasterNodes: Array.from(activeRasterSet), blocks };
  }
  async function executeFinalCopy(plan) {
    const platName = plan.plat === 'toutiao' ? '今日头条' : '微信公众号';
    if (plan.effectiveMode === 'native' && (plan.nativeTextLoss > 0 || plan.genImgCount > 0)) { showToast('❌ 已阻止复制：原生文字模式检测到 ' + plan.nativeTextLoss + ' 字丢失或存在转图'); return false; }
    let html = '';
    if (plan.effectiveMode === 'native') {
      html = plan.nativePreviewHtml;
    } else if (plan.activeRasterNodes.length > 0) {
      showToast('⏳ 正在将 ' + plan.activeRasterNodes.length + ' 个确认的组件渲染为 3x 高清图并复制...');
      plan.activeRasterNodes.forEach((n, i) => n.setAttribute('data-mp-export-r', String(i)));
      const tempEditor = document.createElement('div');
      tempEditor.innerHTML = editor.innerHTML;
      plan.activeRasterNodes.forEach((n) => n.removeAttribute('data-mp-export-r'));
      const clonedTargets = Array.from(tempEditor.querySelectorAll('[data-mp-export-r]'));
      for (let i = 0; i < plan.activeRasterNodes.length && i < clonedTargets.length; i++) {
        try {
          const origEl = plan.activeRasterNodes[i];
          const altText = (origEl.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80);
          const { dataUrl } = await renderElementToPng(origEl);
          const p = document.createElement('p'); p.setAttribute('style', 'margin:18px 0;text-align:center;');
          const imgEl = document.createElement('img'); imgEl.src = dataUrl; imgEl.alt = altText; imgEl.setAttribute('style', 'max-width:100%;height:auto;display:block;margin:0 auto;');
          p.appendChild(imgEl);
          headingPrefix(clonedTargets[i]).forEach(n => n.remove());
          clonedTargets[i].replaceWith(p);
        } catch (e) { console.warn('Rasterize on copy failed:', e); }
      }
      html = plan.plat === 'toutiao'
        ? (window.FolioThemes?.serializeToutiaoNative ? window.FolioThemes.serializeToutiaoNative(tempEditor.innerHTML) : tempEditor.innerHTML)
        : (window.FolioThemes?.serializeForExport ? window.FolioThemes.serializeForExport(tempEditor.innerHTML, state.themeId, state, { platform: state.platform, targetWidth: 390, clampBleed: true }) : tempEditor.innerHTML);
    } else {
      html = buildExportHtml();
    }
    const plain = editor.innerText || '';
    window.__folioLastClipboardHtml = html;
    window.__folioLastPublishPlan = { mode: plan.effectiveMode, sourceTotalWords: plan.sourceTotalWords, keptTextWords: plan.keptTextWords, rasterTextWords: plan.rasterTextWords, retentionPct: plan.retentionPct, origImgCount: plan.origImgCount, genImgCount: plan.genImgCount };
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const item = new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([plain], { type: 'text/plain' }) });
        await navigator.clipboard.write([item]);
        showToast('✅ 已复制' + platName + '格式（保留文字 ' + plan.keptTextWords + ' 字 / ' + plan.retentionPct + '%，新生成图片 ' + plan.genImgCount + ' 张）！', true);
        return true;
      }
    } catch (e) { console.warn('ClipboardItem fallback:', e); }
    const temp = document.createElement('div'); temp.innerHTML = html; temp.style.position = 'fixed'; temp.style.left = '-9999px'; document.body.appendChild(temp);
    const range = document.createRange(); range.selectNodeContents(temp); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    document.execCommand('copy'); sel.removeAllRanges(); document.body.removeChild(temp);
    showToast('✅ 已复制' + platName + '格式（保留文字 ' + plan.keptTextWords + ' 字 / ' + plan.retentionPct + '%，新生成图片 ' + plan.genImgCount + ' 张）！', true);
    return true;
  }
  const publishCheckModal = document.getElementById('publishCheckModal');
  const publishCheckTitle = document.getElementById('publishCheckTitle');
  const toutiaoModeRow = document.getElementById('toutiaoModeRow');
  const pubStatsGrid = document.getElementById('pubStatsGrid');
  const pubWarnBanner = document.getElementById('pubWarnBanner');
  const pubPreviewStage = document.getElementById('pubPreviewStage');
  const pubBlockCount = document.getElementById('pubBlockCount');
  const pubConfirmCopyBtn = document.getElementById('pubConfirmCopyBtn');
  let activePubTab = 'effect';
  function renderPublishCheckModal() {
    if (!publishCheckModal) return;
    const isToutiao = state.platform === 'toutiao';
    if (publishCheckTitle) publishCheckTitle.textContent = isToutiao ? '今日头条发布前检查与最终输出预览' : '微信公众号发布前检查与最终输出预览';
    if (toutiaoModeRow) {
      toutiaoModeRow.classList.toggle('hidden', !isToutiao);
      toutiaoModeRow.querySelectorAll('.pub-mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.tmode === (state.toutiaoMode || 'native')));
    }
    const p = analyzePublishPlan(state.toutiaoMode || 'native');
    if (pubStatsGrid) {
      const retCls = p.retentionPct === 100 ? 'ok' : (p.retentionPct >= 85 ? 'warn' : 'danger');
      pubStatsGrid.innerHTML = '<div class="pub-stat-card"><div class="pub-stat-label">原文总字数</div><div class="pub-stat-val">' + p.sourceTotalWords + '</div></div><div class="pub-stat-card"><div class="pub-stat-label">保留真实文字</div><div class="pub-stat-val ok">' + p.keptTextWords + '</div></div><div class="pub-stat-card"><div class="pub-stat-label">转图文字字数</div><div class="pub-stat-val ' + (p.rasterTextWords > 0 ? 'warn' : '') + '">' + p.rasterTextWords + '</div></div><div class="pub-stat-card"><div class="pub-stat-label">文字保留比例</div><div class="pub-stat-val ' + retCls + '">' + p.retentionPct + '%</div></div><div class="pub-stat-card"><div class="pub-stat-label">原始图片</div><div class="pub-stat-val">' + p.origImgCount + '</div></div><div class="pub-stat-card"><div class="pub-stat-label">新生成图片</div><div class="pub-stat-val ' + (p.genImgCount > 0 ? 'warn' : 'ok') + '">' + p.genImgCount + '</div></div>';
    }
    const pubStructStats = document.getElementById('pubStructStats');
    if (pubStructStats && p.origStruct && p.expStruct) {
      const hCls = p.headingLoss > 0 ? 'danger' : 'ok';
      pubStructStats.innerHTML = '<span>章节标题：<b>' + p.origStruct.headings + '</b> → <span class="' + hCls + '">' + p.expStruct.headings + '</span>（保留率 <span class="' + hCls + '">' + p.headingRetentionPct + '%</span>）</span><span>重点加粗：<b>' + p.origStruct.bolds + '</b> → <b>' + p.expStruct.bolds + '</b></span><span>列表：<b>' + p.origStruct.lists + '</b> → <b>' + p.expStruct.lists + '</b></span><span>引用/提示：<b>' + p.origStruct.quotes + '</b> → <b>' + p.expStruct.quotes + '</b></span>';
    }
    if (pubWarnBanner) {
      if (p.effectiveMode === 'native' && p.nativeTextLoss > 0) { pubWarnBanner.className = 'pub-warn-banner'; pubWarnBanner.innerHTML = '<strong>❌ 已阻止复制：</strong>原生文字模式下检测到 ' + p.nativeTextLoss + ' 字丢失，请检查文章结构。'; }
      else if (p.effectiveMode === 'native' && p.headingLoss > 0) { pubWarnBanner.className = 'pub-warn-banner'; pubWarnBanner.innerHTML = '<strong>⚠️ 标题层级提醒：</strong>检测到 ' + p.headingLoss + ' 个章节标题未能转换为原生标题（原始 ' + p.origStruct.headings + ' 个 → 导出 ' + p.expStruct.headings + ' 个），请检查标题结构。'; }
      
      else if (p.bodyRasterWarning) { pubWarnBanner.className = 'pub-warn-banner'; pubWarnBanner.innerHTML = '<strong>⚠️ 严重警告：</strong>检测到普通正文或整段章节被标记为转图（共 ' + p.rasterTextWords + ' 字将变成图片）！建议立即点击左下角「取消全部转图」或切换至「① 原生文字模式」。'; }
      else if (p.effectiveMode === 'native' && p.legacyMarkedCount > 0) { pubWarnBanner.className = 'pub-warn-banner info'; pubWarnBanner.innerHTML = 'ℹ️ 当前草稿保留了 ' + p.legacyMarkedCount + ' 个历史转图标记。在「① 原生文字模式」下已自动忽略这些标记（0 张自动转图，100% 保留真实文字）；也可点左下角一键清除历史标记。'; }
      else if (p.genImgCount > 0) { pubWarnBanner.className = 'pub-warn-banner info'; pubWarnBanner.innerHTML = 'ℹ️ 当前模式将把 ' + p.genImgCount + ' 个独立组件（共 ' + p.rasterTextWords + ' 字）渲染为 3x 高清图片，其余 ' + p.keptTextWords + ' 字保持可编辑真实文字。'; }
      else { pubWarnBanner.className = 'pub-warn-banner hidden'; pubWarnBanner.innerHTML = ''; }
    }
    if (pubConfirmCopyBtn) {
      const blocked = p.effectiveMode === 'native' && (p.nativeTextLoss > 0 || p.genImgCount > 0);
      pubConfirmCopyBtn.disabled = blocked;
      pubConfirmCopyBtn.textContent = blocked ? '检测到文字丢失，已阻止复制' : '确认并复制到剪贴板';
    }
    if (pubBlockCount) pubBlockCount.textContent = String(p.blocks.length);
    if (pubPreviewStage) {
      if (activePubTab === 'effect') {
        if (p.effectiveMode === 'native') {
          pubPreviewStage.innerHTML = '<div style="font-size:15px;line-height:1.8;color:#1f2937;">' + p.nativePreviewHtml + '</div>';
        } else {
          const previewWrap = document.createElement('div');
          if (window.FolioThemes) window.FolioThemes.applyThemeClasses(previewWrap, state.themeId, state);
          previewWrap.style.padding = '8px 4px';
          previewWrap.innerHTML = editor.innerHTML;
          previewWrap.querySelectorAll('[data-mp-raster="1"]').forEach((el) => {
            const willR = p.effectiveMode === 'hybrid' ? isAllowedHybridRaster(el) : true;
            if (willR) { el.style.outline = '2px dashed #d97706'; el.style.outlineOffset = '3px'; }
            else el.removeAttribute('data-mp-raster');
          });
          pubPreviewStage.innerHTML = ''; pubPreviewStage.appendChild(previewWrap);
        }
      } else {
        pubPreviewStage.innerHTML = '';
        p.blocks.forEach((b) => {
          const row = document.createElement('div'); row.className = 'pub-struct-row';
          const badge = b.kind === 'orig-img' ? '<span class="pub-tag orig-img">原图保留</span>' : (b.willRaster ? '<span class="pub-tag ' + (b.isBody ? 'danger' : 'raster') + '">转图部分 (' + b.imageWords + '字)</span>' : '<span class="pub-tag text">真实文字 (' + b.words + '字)</span>');
          row.innerHTML = '<div style="min-width:0;flex:1;"><div style="font-weight:600;color:#111827;">#' + (b.idx + 1) + ' ' + b.label + '</div><div style="font-size:11.5px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (b.snippet || '（图片/分隔线）').replace(/</g, '&lt;') + '</div></div><div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' + badge + (b.canToggleRaster ? '<label style="font-size:11.5px;cursor:pointer;display:flex;align-items:center;gap:4px;"><input type="checkbox" ' + (b.willRaster ? 'checked' : '') + ' data-toggle-bidx="' + b.idx + '" />转图</label>' : '') + '</div>';
          const cb = row.querySelector('input[data-toggle-bidx]');
          if (cb) cb.addEventListener('change', () => { if (cb.checked) b.el.setAttribute('data-mp-raster', '1'); else b.el.removeAttribute('data-mp-raster'); b.el.querySelectorAll('[data-mp-raster]').forEach(n => n.removeAttribute('data-mp-raster')); syncRasterButton(); saveDraft(); renderPublishCheckModal(); });
          pubPreviewStage.appendChild(row);
        });
      }
    }
  }
  function openPublishCheckModal() {
    applyTypography(); activePubTab = 'effect';
    document.querySelectorAll('#pubPreviewTabs .ptab').forEach((b) => b.classList.toggle('active', b.dataset.pubtab === 'effect'));
    renderPublishCheckModal(); publishCheckModal?.classList.remove('hidden');
  }
  const closePublishCheck = () => publishCheckModal?.classList.add('hidden');
  document.getElementById('publishCheckClose')?.addEventListener('click', closePublishCheck);
  document.getElementById('pubCancelBtn')?.addEventListener('click', closePublishCheck);
  document.getElementById('publishCheckBackdrop')?.addEventListener('click', closePublishCheck);
  toutiaoModeRow?.addEventListener('click', (e) => { const btn = e.target.closest('.pub-mode-btn'); if (!btn) return; state.toutiaoMode = btn.dataset.tmode; saveDraft(); renderPublishCheckModal(); });
  document.getElementById('pubPreviewTabs')?.addEventListener('click', (e) => { const btn = e.target.closest('.ptab'); if (!btn) return; activePubTab = btn.dataset.pubtab; document.querySelectorAll('#pubPreviewTabs .ptab').forEach((b) => b.classList.toggle('active', b === btn)); renderPublishCheckModal(); });
  document.getElementById('pubClearAllRaster')?.addEventListener('click', () => {
    pushUndo(true); editor.querySelectorAll('[data-mp-raster="1"]').forEach((el) => el.removeAttribute('data-mp-raster'));
    if (state.platform === 'toutiao') state.toutiaoMode = 'native';
    snapshotPlatformRaster(state.platform); syncRasterButton(); saveDraft(true); renderPublishCheckModal();
    showToast('✅ 已清除全部转图标记并恢复原生文字发布');
  });
  pubConfirmCopyBtn?.addEventListener('click', async () => { const plan = analyzePublishPlan(state.toutiaoMode || 'native'); const ok = await executeFinalCopy(plan); if (ok) closePublishCheck(); });
  async function copyToWechat() {
    applyTypography(); syncRasterButton();
    if (state.platform === 'toutiao' || editor.querySelectorAll('[data-mp-raster="1"]').length > 0) { openPublishCheckModal(); return; }
    const plan = analyzePublishPlan('wechat');
    await executeFinalCopy(plan);
  }
  function markdownToHtml(md) {
    const c = state.themeColor;
    const soft = hexToRgba(c, 0.08);
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let out = [], inList = false, listType = '', olIdx = 0, sectionIdx = 0;
    const closeList = () => { if (inList) { out.push(listType === 'ol' ? '</section>' : '</ul>'); inList = false; listType = ''; olIdx = 0; } };
    const inlineFmt = (s) => s
      .replace(/`([^`]+)`/g, `<code style="background:#f1f5f9;padding:2px 5px;border-radius:4px;font-size:0.9em;font-family:Consolas,monospace;">$1</code>`)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, `<a href="$2" target="_blank" style="color:${c};text-decoration:underline;" data-mp-color="1">$1</a>`)
      .replace(/\*\*(.+?)\*\*/g, `<strong style="color:${c};" data-mp-color="1">$1</strong>`)
      .replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>')
      .replace(/(?<!_)_([^_]+)_(?!_)/g, '<em>$1</em>');
    const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i], line = rawLine.trim();
      if (!line) { closeList(); continue; }
      if (line.startsWith('```')) {
        closeList();
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) { codeLines.push(lines[i]); i++; }
        out.push(`<pre data-mp-block="1" style="margin:14px 0;padding:12px 14px;background:#0f172a;color:#e2e8f0;border-radius:8px;overflow-x:auto;font-family:Consolas,Monaco,monospace;font-size:13px;line-height:1.6;text-indent:0;text-align:left;"><code style="font-family:inherit;color:inherit;">${escHtml(codeLines.join('\n'))}</code></pre>`);
        continue;
      }
      if (line.startsWith('|') && line.endsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        closeList();
        const parseRow = (r) => r.trim().slice(1, -1).split('|').map((cell) => inlineFmt(cell.trim()));
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) { rows.push(parseRow(lines[i])); i++; }
        i--;
        const ths = headers.map((h) => `<th style="padding:8px 10px;background:#f8fafc;border:1px solid #e2e8f0;text-align:left;font-weight:700;color:#0f172a;">${h}</th>`).join('');
        const trs = rows.map((r) => `<tr>${r.map((cell) => `<td style="padding:8px 10px;border:1px solid #e2e8f0;color:#334155;">${cell}</td>`).join('')}</tr>`).join('');
        out.push(`<section data-mp-block="1" style="margin:16px 0;overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></section>`);
        continue;
      }
      if (line.startsWith('# ')) { articleTitle.value = line.slice(2).trim(); syncTitleHeight(); continue; }
      if (line.startsWith('## ')) {
        closeList();
        const h2Text = line.slice(3).trim();
        const numMatch = h2Text.match(/^(\d{1,2})(?:\s+(.*))?$/);
        if (numMatch) {
          const num = numMatch[1].padStart(2, '0');
          let eyebrow = (numMatch[2] || '').trim(), zhTitle = '', j = i + 1;
          while (j < lines.length && !lines[j].trim()) j++;
          if (!eyebrow && j < lines.length && !lines[j].trim().startsWith('#') && /^[A-Za-z0-9\s·•\-_/:,&.]+$/.test(lines[j].trim())) { eyebrow = lines[j].trim(); j++; while (j < lines.length && !lines[j].trim()) j++; }
          if (j < lines.length && lines[j].trim().startsWith('### ')) { zhTitle = inlineFmt(lines[j].trim().slice(4).trim()); i = j; }
          else { zhTitle = inlineFmt(eyebrow || `第 ${num} 节`); eyebrow = `SECTION ${num}`; }
          out.push(buildGhostNumberHtml(num, eyebrow || `SECTION ${num}`, zhTitle, c));
          continue;
        }
        sectionIdx++;
        const num = String(sectionIdx).padStart(2, '0');
        out.push(buildGhostNumberHtml(num, `SECTION ${num}`, inlineFmt(h2Text), c));
        continue;
      }
      if (line.startsWith('### ')) { closeList(); out.push(`<p style="margin:16px 0 8px;font-size:16px;font-weight:bold;color:${c};" data-mp-color="1">${inlineFmt(line.slice(4))}</p>`); continue; }
      if (line.startsWith('> ')) { closeList(); out.push(`<section data-mp-block="1" data-mp-soft-bg="1" data-mp-border-left="1" style="margin:14px 0;padding:12px 14px;background:${soft};border-left:4px solid ${c};border-radius:6px;"><p style="margin:0;font-size:14px;color:#374151;line-height:1.75;">${inlineFmt(line.slice(2))}</p></section>`); continue; }
      if (/^\d+\.\s+/.test(line)) {
        if (inList && listType !== 'ol') closeList();
        if (!inList) { out.push('<section data-mp-block="1" style="margin:10px 0 16px;">'); inList = true; listType = 'ol'; olIdx = 0; }
        olIdx++;
        out.push(`<p style="margin:0 0 8px;line-height:1.8;display:flex;align-items:flex-start;gap:8px;"><span data-mp-bg="1" style="display:inline-block;min-width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:${c};color:#fff;font-size:12px;font-weight:700;margin-top:4px;">${olIdx}</span><span style="flex:1;">${inlineFmt(line.replace(/^\d+\.\s+/, ''))}</span></p>`);
        continue;
      }
      if (/^[-*]\s+/.test(line)) {
        if (inList && listType !== 'ul') closeList();
        if (!inList) { out.push('<ul style="margin:0 0 14px;padding-left:20px;line-height:1.8;">'); inList = true; listType = 'ul'; }
        out.push(`<li style="margin-bottom:6px;">${inlineFmt(line.replace(/^[-*]\s+/, ''))}</li>`);
        continue;
      }
      closeList();
      out.push(`<p>${inlineFmt(line)}</p>`);
    }
    closeList();
    return out.join('');
  }


  document.getElementById('tplTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.ptab');
    if (!btn) return;
    tplList.scrollTop = 0;
    state.activeCat = btn.dataset.cat;
    renderTemplates();
  });

  document.getElementById('platformSwitch').addEventListener('click', (e) => { const btn = e.target.closest('.plat-btn'); if (btn) setPlatform(btn.dataset.platform); });

  document.querySelectorAll('.fmt-btn[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => { editor.focus(); document.execCommand(btn.dataset.cmd, false, null); saveDraft(); });
  });
  document.getElementById('btnHighlight').addEventListener('click', () => { editor.focus(); document.execCommand('hiliteColor', false, hexToRgba(state.themeColor, 0.22)); saveDraft(); });
  document.getElementById('btnTextColor').addEventListener('click', () => { editor.focus(); document.execCommand('foreColor', false, state.themeColor); saveDraft(); });

  const imgFileInput = document.getElementById('imgFileInput');
  document.getElementById('btnInsertImg').addEventListener('click', () => imgFileInput.click());
  imgFileInput.addEventListener('change', () => {
    const files = Array.from(imgFileInput.files || []);
    if (!files.length) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        insertHtmlAtCursor(`<section data-mp-block="1" style="margin:16px 0;text-align:center;"><img src="${reader.result}" style="max-width:100%;border-radius:8px;display:block;margin:0 auto;box-shadow:0 4px 12px rgba(0,0,0,0.08);" /><p style="margin:6px 0 0;font-size:12px;color:#9ca3af;text-align:center;">▲ 图片说明文字</p></section><p><br></p>`);
      };
      reader.readAsDataURL(file);
    });
    imgFileInput.value = '';
  });

  document.getElementById('imgRadiusBtn')?.addEventListener('click', () => {
    const selImg = editor.querySelector('img.mp-img-selected');
    if (!selImg) return;
    const cur = selImg.style.borderRadius || '0px';
    selImg.style.borderRadius = cur === '0px' ? '8px' : cur === '8px' ? '16px' : '0px';
    saveDraft();
  });
  document.getElementById('imgDelBtn')?.addEventListener('click', () => {
    const selImg = editor.querySelector('img.mp-img-selected');
    if (!selImg) return;
    const block = selImg.closest('section[data-mp-block="1"]');
    (block || selImg).remove();
    document.getElementById('imgTools')?.classList.add('hidden');
    saveDraft();
    showToast('🗑️ 已删除图片');
  });

  function syncTitleHeight() { if (!articleTitle) return; articleTitle.style.height = 'auto'; articleTitle.style.height = Math.max(44, articleTitle.scrollHeight) + 'px'; }
  articleTitle.addEventListener('input', syncTitleHeight);
  window.addEventListener('resize', syncTitleHeight);
  function clearConsistencyBar() { const bar = document.getElementById('consistencyBar'); if (bar) { bar.classList.add('hidden'); bar.innerHTML = ''; } }

  document.getElementById('btnAutoFormat').addEventListener('click', () => { applyTypography(); saveDraft(); showToast('✨ 已一键优化全文段落间距与对齐方式'); });
  customColor.addEventListener('input', () => applyThemeColor(customColor.value));
  fontSizeRange.addEventListener('input', () => { state.fontSize = Number(fontSizeRange.value); fontSizeVal.textContent = `${state.fontSize}px`; applyTypography(); saveDraft(); });
  lineHeightRange.addEventListener('input', () => { state.lineHeight = Number(lineHeightRange.value); lineHeightVal.textContent = String(state.lineHeight); applyTypography(); saveDraft(); });
  letterSpaceRange.addEventListener('input', () => { state.letterSpacing = Number(letterSpaceRange.value); letterSpaceVal.textContent = `${state.letterSpacing}px`; applyTypography(); saveDraft(); });
  toggleIndent.addEventListener('change', () => { state.indent = toggleIndent.checked; applyTypography(); saveDraft(); });
  toggleJustify.addEventListener('change', () => { state.justify = toggleJustify.checked; applyTypography(); saveDraft(); });
  document.getElementById('btnCopyWechat').addEventListener('click', copyToWechat);

  const btnBlocksToImg = document.getElementById('btnBlocksToImg');
  async function renderElementToPng(el) {
    if (protectedRasterTarget(el)) throw Error('图文内容保留原图和文字');
    const targetW = 390, scale = 3;
    const probe = document.createElement('div');
    probe.style.cssText = `position:fixed;left:-9999px;top:0;width:${targetW}px;padding:0;margin:0;background:#ffffff;box-sizing:border-box;`;
    const prefix = headingPrefix(el);
    const clone = prefix.length ? document.createElement('section') : el.cloneNode(true);
    if (prefix.length) clone.append(...[...prefix, el].map(n => n.cloneNode(true)));
    clone.removeAttribute('data-mp-raster');
    clone.style.margin = '0';
    clone.style.width = targetW + 'px';
    clone.style.boxSizing = 'border-box';
    clone.style.outline = 'none';
    // Measure the very same inline layout that will be painted in the SVG.
    // The full article wrapper includes page padding that does not belong to a block.
    const root = document.createElement('div');
    if (window.FolioThemes?.serializeForExport) {
      root.innerHTML = window.FolioThemes.serializeForExport(clone.outerHTML, state.themeId, state, {
        platform: state.platform, targetWidth: targetW, clampBleed: true
      });
      root.firstElementChild.style.padding = '0';
    } else {
      root.appendChild(clone);
    }
    root.style.cssText = 'display:flow-root;box-sizing:border-box;width:100%;padding:4px 0;margin:0;background:#fff;';
    probe.appendChild(root);
    document.body.appendChild(probe);
    let h, inlinedHtml;
    try {
      if (document.fonts) await document.fonts.ready;
      h = Math.max(44, Math.ceil(root.getBoundingClientRect().height), root.scrollHeight);
      // Serialize as XHTML so void elements such as br are valid inside foreignObject.
      inlinedHtml = new XMLSerializer().serializeToString(root);
    } finally {
      probe.remove();
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${targetW * scale}" height="${h * scale}" viewBox="0 0 ${targetW} ${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0;background:#ffffff;">${inlinedHtml}</div></foreignObject></svg>`;
    const img = new Image();
    const svgUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = svgUrl; });
    const canvas = document.createElement('canvas');
    canvas.width = targetW * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    return { dataUrl: canvas.toDataURL('image/png'), width: targetW };
  }

  function hasCardStyle(el) {
    const bg = el.style.backgroundColor;
    return el.hasAttribute('data-mp-soft-bg') || el.hasAttribute('data-mp-border-top') ||
      (!!bg && !['transparent','rgba(0, 0, 0, 0)'].includes(bg)) || !!el.style.backgroundImage && el.style.backgroundImage !== 'none';
  }
  // The AI layout emits the section number and English kicker as siblings.
  // Group them only in the exported image, leaving the editable DOM intact.
  function headingPrefix(el) {
    if (!el.matches('h1,h2,h3,h4')) return [];
    const label = el.previousElementSibling, num = label?.previousElementSibling;
    if (!num || !num.matches('div,p') || !label.matches('div,p') ||
        !/^\d{1,3}$/.test(num.textContent.trim()) || !/^[A-Z][A-Z &-]{1,44}$/.test(label.textContent.trim()) ||
        num.children.length || label.children.length || parseFloat(num.style.fontSize || 0) < 28 ||
        num.hasAttribute('data-mp-raster') || label.hasAttribute('data-mp-raster')) return [];
    return [num, label];
  }
  function findLeafDecorativeBlocks() {
    const blocks = [];
    function walk(parent) {
      for (const el of parent.children) {
        if (!el.matches('div,section,article,header,aside,blockquote,table,p,h1,h2,h3,h4')) continue;
        const len = countPlainWords(el.textContent);
        const compact = len > 0 && len <= 180 && !protectedRasterTarget(el) &&
          !isChapterOrBodyContainer(el) && el.getBoundingClientRect().height <= 260;
        const heading = el.matches('h1,h2,h3,h4') || (len <= 55 &&
          (el.hasAttribute('data-mp-border-left') || el.hasAttribute('data-mp-border-bottom-soft')));
        if (compact && (heading || hasCardStyle(el) || el.matches('aside,blockquote,table'))) {
          blocks.push(el);
        } else if (el.matches('div,section,article,header,aside,blockquote')) {
          walk(el);
        }
      }
    }
    walk(editor);
    return blocks;
  }
  const btnPreviewRaster = document.getElementById('btnPreviewRaster'), rasterBadge = document.getElementById('rasterBadge');
  function syncRasterButton() { clearStaleRasterMarks(); if (!btnBlocksToImg) return; const count = editor.querySelectorAll('[data-mp-raster="1"]').length; if (count > 0) { if (rasterBadge) { rasterBadge.textContent = String(count); rasterBadge.classList.remove('hidden'); } btnPreviewRaster?.classList.remove('hidden'); } else { if (rasterBadge) { rasterBadge.textContent = '0'; rasterBadge.classList.add('hidden'); } btnPreviewRaster?.classList.add('hidden'); } }
  if (btnBlocksToImg) { btnBlocksToImg.addEventListener('click', () => { syncRasterButton(); pushUndo(true); const existing = editor.querySelectorAll('[data-mp-raster="1"]'); if (existing.length > 0) { existing.forEach((el) => el.removeAttribute('data-mp-raster')); syncRasterButton(); saveDraft(true); showToast('已取消转图标记，复制时将输出纯 HTML'); return; } const blocks = findLeafDecorativeBlocks(); if (!blocks.length) { showToast(editor.querySelector('img') ? '图文卡片保留原图和文字，没有其他可转图的组件' : '没有找到需要转图的章节标题或色块卡片'); return; } blocks.forEach((b) => b.setAttribute('data-mp-raster', '1')); if (state.platform === 'toutiao') state.toutiaoMode = 'visual'; syncRasterButton(); saveDraft(true); showToast('已标记 ' + blocks.length + ' 块转图（文字仍可编辑）'); }); }
  const rasterPreviewModal = document.getElementById('rasterPreviewModal'), rasterPreviewBody = document.getElementById('rasterPreviewBody'), imgLightbox = document.getElementById('imgLightbox'), imgLightboxImg = document.getElementById('imgLightboxImg'), imgLightboxInfo = document.getElementById('imgLightboxInfo');
  let rasterItemsCache = [], rasterZoomMode = 'fit';
  const closeRasterPreview = () => rasterPreviewModal?.classList.add('hidden');
  document.getElementById('rasterPreviewClose')?.addEventListener('click', closeRasterPreview);
  document.getElementById('rasterPreviewDone')?.addEventListener('click', closeRasterPreview);
  document.getElementById('rasterPreviewBackdrop')?.addEventListener('click', closeRasterPreview);
  document.getElementById('imgLightboxClose')?.addEventListener('click', () => imgLightbox?.classList.add('hidden'));
  document.getElementById('imgLightboxBg')?.addEventListener('click', () => imgLightbox?.classList.add('hidden'));
  document.getElementById('rasterPreviewUnmark')?.addEventListener('click', () => { pushUndo(true); editor.querySelectorAll('[data-mp-raster="1"]').forEach((el) => el.removeAttribute('data-mp-raster')); syncRasterButton(); saveDraft(true); closeRasterPreview(); showToast('已取消全部转图标记'); });
  function renderRasterComparison() {
    if (!rasterItemsCache.length) return;
    const modalW = Math.min(window.innerWidth * 0.92, 880), colAvailW = window.innerWidth <= 720 ? Math.max(260, modalW - 72) : Math.max(260, Math.floor((modalW - 96) / 2));
    const scale = rasterZoomMode === 'fit' ? Math.min(1, colAvailW / 390) : Number(rasterZoomMode) / 100, pct = Math.round(scale * 100), dispW = Math.round(390 * scale);
    let outHtml = '';
    rasterItemsCache.forEach((item, i) => {
      const dispH = Math.ceil((item.naturalHeight / 3) * scale), scaleText = pct === 100 ? '当前预览比例：100%（与实际发布视觉字号 1:1 一致）' : '当前预览缩放：' + pct + '%（左右两侧等比缩放至 ' + dispW + 'px）';
      outHtml += '<div class="raster-compare-item"><div class="raster-meta">组件 #' + (i + 1) + ' ｜ 输出分辨率：' + item.naturalWidth + ' × ' + item.naturalHeight + ' px (3x Retina) ｜ 目标发布宽度：390px ｜ ' + scaleText + '</div><div class="raster-grid"><div class="raster-col"><div class="raster-col-title">原始可编辑组件（390px 基准 × ' + pct + '%）</div><div class="raster-stage-box"><div style="width:' + dispW + 'px;height:' + dispH + 'px;overflow:hidden;position:relative;"><div style="width:390px;transform:scale(' + scale + ');transform-origin:top left;">' + item.origHtml + '</div></div></div></div><div class="raster-col"><div class="raster-col-title">最终 3x 高清转图效果（点击图片看 100% 实际大小）</div><div class="raster-stage-box"><img class="raster-clickable-img" data-ridx="' + i + '" src="' + item.dataUrl + '" style="width:' + dispW + 'px;height:auto;display:block;cursor:zoom-in;border-radius:4px;" /></div></div></div></div>';
    });
    rasterPreviewBody.innerHTML = outHtml;
    rasterPreviewBody.querySelectorAll('.raster-clickable-img').forEach((im) => { im.addEventListener('click', () => { const it = rasterItemsCache[Number(im.dataset.ridx)]; if (!it || !imgLightbox) return; imgLightboxImg.src = it.dataUrl; imgLightboxImg.style.width = '390px'; imgLightboxImg.style.maxWidth = 'none'; imgLightboxInfo.textContent = '100% 实际发布显示宽度：390px ｜ 原始高清像素：' + it.naturalWidth + ' × ' + it.naturalHeight + ' px (3x Retina)'; imgLightbox.classList.remove('hidden'); }); });
  }
  document.getElementById('rasterZoomSwitch')?.addEventListener('click', (e) => { const btn = e.target.closest('.zbtn'); if (!btn) return; rasterZoomMode = btn.dataset.zoom; document.querySelectorAll('#rasterZoomSwitch .zbtn').forEach((b) => b.classList.toggle('active', b === btn)); renderRasterComparison(); });
  btnPreviewRaster?.addEventListener('click', async () => {
    syncRasterButton();
    const nodes = Array.from(editor.querySelectorAll('[data-mp-raster="1"]')); if (!nodes.length) { showToast('当前没有已标记的转图组件'); return; }
    rasterPreviewBody.innerHTML = '<p style="text-align:center;color:#64748b;padding:24px;">正在渲染 3x 高清对比图，请稍候...</p>';
    rasterPreviewModal.classList.remove('hidden'); rasterItemsCache = [];
    for (let i = 0; i < nodes.length; i++) { try { const el = nodes[i], { dataUrl, width } = await renderElementToPng(el), imgObj = new Image(); await new Promise((r) => { imgObj.onload = r; imgObj.onerror = r; imgObj.src = dataUrl; }); const origClone = el.cloneNode(true); origClone.removeAttribute('data-mp-raster'); origClone.style.margin = '0'; rasterItemsCache.push({ dataUrl, width, naturalWidth: imgObj.naturalWidth, naturalHeight: imgObj.naturalHeight, origHtml: origClone.outerHTML }); } catch (e) {} }
    renderRasterComparison();
  });
  const undoStack = [], redoStack = []; let lastSnapshot = null;
  const historyCountEl = document.getElementById('historyCount'), historyModal = document.getElementById('historyModal'), historyList = document.getElementById('historyList'), moreDropdown = document.getElementById('moreDropdown');
  function captureSnapshot() { return { title: articleTitle.value || '', html: editor.innerHTML, state: { ...state } }; }
  function snapshotKey(s) { return s ? JSON.stringify([s.title, s.html, s.state]) : ''; }
  function applySnapshot(snap) {
    if (!snap) return;
    articleTitle.value = snap.title || ''; editor.innerHTML = snap.html || '';
    if (snap.state) { Object.assign(state, snap.state); setPlatform(state.platform || 'wechat', { skipSave: true }); applyThemeColor(state.themeColor); window.FolioP1?.syncTypoInputsFromState?.(); window.FolioP1?.renderEditorialThemeGrid?.(); }
    applyTypography(); syncTitleHeight(); syncRasterButton(); clearConsistencyBar();
    lastSnapshot = captureSnapshot(); saveDraft(true);
  }
  function loadHistory() { if (activeArticle && Array.isArray(activeArticle.history)) return activeArticle.history; try { return JSON.parse(localStorage.getItem('folio_history_v2') || '[]'); } catch { return []; } }
  function saveHistorySnapshot(reason = '自动备份') { const list = loadHistory().slice(), textLen = countWordsFromHtml(editor.innerHTML); list.unshift({ id: Date.now(), time: new Date().toLocaleString('zh-CN', { hour12: false }), reason, title: articleTitle.value || '未命名文章', words: textLen, html: editor.innerHTML, state: { ...state } }); const trimmed = list.slice(0, 20); if (activeArticle) activeArticle.history = trimmed; try { localStorage.setItem('folio_history_v2', JSON.stringify(trimmed)); } catch {} if (historyCountEl) historyCountEl.textContent = String(trimmed.length); }
  function pushUndo(force = false) { const cur = captureSnapshot(); if (force) { undoStack.push(cur); if (undoStack.length > 50) undoStack.shift(); redoStack.length = 0; lastSnapshot = cur; return; } if (snapshotKey(cur) === snapshotKey(lastSnapshot)) return; if (lastSnapshot) undoStack.push(lastSnapshot); if (undoStack.length > 50) undoStack.shift(); redoStack.length = 0; lastSnapshot = cur; }
  function doUndo() { const cur = captureSnapshot(); if (snapshotKey(cur) !== snapshotKey(lastSnapshot) && lastSnapshot) { redoStack.push(cur); applySnapshot(lastSnapshot); return; } if (!undoStack.length) { showToast('没有可撤销的操作'); return; } redoStack.push(cur); applySnapshot(undoStack.pop()); }
  function doRedo() { if (!redoStack.length) { showToast('没有可重做的操作'); return; } undoStack.push(captureSnapshot()); applySnapshot(redoStack.pop()); }
  document.getElementById('btnUndo')?.addEventListener('click', doUndo);
  document.getElementById('btnRedo')?.addEventListener('click', doRedo);
  window.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (!mod) return;
    if (e.key.toLowerCase() === 'z' && !e.shiftKey && document.activeElement !== editor) { e.preventDefault(); doUndo(); }
    else if ((e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey)) && document.activeElement !== editor) { e.preventDefault(); doRedo(); }
  });

  document.getElementById('btnMoreMenu')?.addEventListener('click', (e) => { e.stopPropagation(); moreDropdown.classList.toggle('hidden'); });
  document.addEventListener('click', () => moreDropdown?.classList.add('hidden'));

  // Only match standalone design labels. Preserve source wording and product names.
  const labelKey = text => text.normalize('NFKC').toLowerCase().replace(/[\s·•|:：/_—–-]+/g, '');
  function isStyleLabel(text, original, preset = '') {
    if (!text.trim() || text.length > 120) return false;
    const key = labelKey(text);
    if (!key || original.includes(key)) return false;
    return (preset && key === preset) ||
      /^(?:apple(?:keynote)?(?:style|inspired)?(?:minimalist|minimalism|minimal|keynote|style)|swiss(?:international)?(?:grid|style|design)|nordic(?:forest)?(?:minimalist|minimalism)|newyorker(?:style|vintage))(?:style|design|edition|insights?|guide|report|journal|brief|layout|aesthetic|review|magazine|special)*$/.test(key) ||
      /^(?:苹果(?:发布会)?极简(?:大字报)?|北欧森林极简|瑞士国际主义网格|复古报刊专栏|红黑震撼曝光|极简杂志|极客科技|经典公众号干货)(?:风格|风|版式|排版)$/.test(key);
  }
  function styleLabels(root, original = '', preset = '') {
    const nodes = [];
    for (const n of root.querySelectorAll('section,div,p,small,span,strong,b,em,header,h1,h2,h3,h4,h5,h6')) {
      if (n.querySelector('img,svg,video,a,table,pre,code') || n.closest('pre,code,a')) continue;
      if (nodes.some(parent=>parent.contains(n))) continue;
      // The numbered kicker is sometimes a separate span next to the section number.
      if (n.matches('h2 > span,h3 > span,h2 > small,h3 > small') &&
          /^\d{1,3}$/.test(n.previousElementSibling?.textContent.trim() || '') &&
          /^(?:HOW TO [A-Z ]+|WHO (?:CAN|IS|ARE) [A-Z ]+|WHO|SECTION \d+\s*[·•|]\s*INSIGHT)$/i.test(n.textContent.trim()) &&
          !original.includes(labelKey(n.textContent))) {
        nodes.push(n);
        continue;
      }
      if (!isStyleLabel(n.textContent, original, preset)) continue;
      // Never cut a phrase out of a longer line of prose.
      if (n.matches('span,small,strong,b,em') && !['block','flex'].includes(n.style.display)) {
        const boundary = step => {
          let el=n[step];
          while(el && el.nodeType===3 && !el.textContent.trim()) el=el[step];
          return !el || el.nodeType===1 && el.matches('br,section,div,p,header,h1,h2,h3,h4,h5,h6');
        };
        if (!boundary('previousSibling') || !boundary('nextSibling')) continue;
      }
      nodes.push(n);
    }
    return nodes;
  }
  const cleanLabels = document.createElement('button');
  cleanLabels.className='menu-item';
  cleanLabels.id='cleanStyleLabels';
  cleanLabels.textContent='清除风格标签';
  document.getElementById('btnOpenClean').after(cleanLabels);
  cleanLabels.addEventListener('click', () => {
    const nodes = styleLabels(editor);
    if (!nodes.length) return showToast('未发现独立的风格标签');
    const labels = [...new Set(nodes.map(n=>n.textContent.trim()))];
    if (!confirm('以下文字会从当前草稿中移除，确认它们不属于原文吗？\n\n'+labels.join('\n'))) return;
    saveHistorySnapshot('清除风格标签前');
    pushUndo(true);
    nodes.forEach(n=>n.remove());
    syncRasterButton(); clearConsistencyBar(); lastSnapshot=captureSnapshot(); saveDraft(true);
    showToast('已清除 '+nodes.length+' 处风格标签，可撤销');
  });

  function renderHistoryModal() {
    const list = loadHistory();
    if (historyCountEl) historyCountEl.textContent = String(list.length);
    historyList.innerHTML = '';
    if (!list.length) { historyList.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:24px;">暂无历史版本</p>'; return; }
    list.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';
      row.innerHTML = `<div><div style="font-weight:600;font-size:13px;">${item.reason} · ${item.title.slice(0, 24)}</div><div class="history-meta">${item.time} · ${item.words} 字</div></div>`;
      const btn = document.createElement('button');
      btn.className = 'btn';
      btn.textContent = '恢复此版本';
      btn.addEventListener('click', () => { saveHistorySnapshot('恢复历史版本前'); pushUndo(true); applySnapshot({ title: item.title, html: item.html, state: item.state || { ...state } }); historyModal.classList.add('hidden'); showToast('已恢复到该历史版本'); });
      row.appendChild(btn);
      historyList.appendChild(row);
    });
  }
  const closeHist = () => historyModal.classList.add('hidden');
  document.getElementById('btnHistory')?.addEventListener('click', () => { renderHistoryModal(); historyModal.classList.remove('hidden'); });
  document.getElementById('historyClose')?.addEventListener('click', closeHist);
  document.getElementById('historyCloseBtn')?.addEventListener('click', closeHist);
  document.getElementById('historyBackdrop')?.addEventListener('click', closeHist);
  document.getElementById('historySaveNow')?.addEventListener('click', () => { saveHistorySnapshot('手动保存快照'); renderHistoryModal(); showToast('💾 已保存当前历史快照'); });
  if (historyCountEl) historyCountEl.textContent = String(loadHistory().length);

  document.getElementById('btnExportHtml').addEventListener('click', () => {
    const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>${articleTitle.value || '排版文章'}</title></head><body style="max-width:677px;margin:24px auto;padding:0 16px;"><h1>${articleTitle.value || ''}</h1>${buildExportHtml()}</body></html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(articleTitle.value || '版度文章').replace(/[\\/:*?"<>|]/g, '_')}.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    showToast('💾 已导出 HTML 文件');
  });

  const clearModal = document.getElementById('clearModal');
  const closeClear = () => clearModal?.classList.add('hidden');
  document.getElementById('btnClear').addEventListener('click', () => clearModal?.classList.remove('hidden'));
  document.getElementById('clearClose')?.addEventListener('click', closeClear);
  document.getElementById('clearCancel')?.addEventListener('click', closeClear);
  document.getElementById('clearBackdrop')?.addEventListener('click', closeClear);
  document.getElementById('clearConfirm')?.addEventListener('click', () => { saveHistorySnapshot('清空文章前'); pushUndo(true); articleTitle.value = ''; editor.innerHTML = '<p>在这里开始写作，或点击左侧组件库插入精美排版...</p>'; applyTypography(); syncTitleHeight(); syncRasterButton(); clearConsistencyBar(); lastSnapshot = captureSnapshot(); saveDraft(true); closeClear(); showToast('已清空（可在历史版本中恢复）'); });

  const mdModal = document.getElementById('mdModal');
  const mdInput = document.getElementById('mdInput');
  const closeMd = () => mdModal.classList.add('hidden');
  document.getElementById('btnMarkdown').addEventListener('click', () => { mdModal.classList.remove('hidden'); mdInput.focus(); });
  document.getElementById('mdClose').addEventListener('click', closeMd);
  document.getElementById('mdCancel').addEventListener('click', closeMd);
  document.getElementById('mdBackdrop').addEventListener('click', closeMd);
  document.getElementById('mdApply').addEventListener('click', () => { if (mdInput.value.trim()) { saveHistorySnapshot('导入 Markdown 前'); pushUndo(true); editor.innerHTML = markdownToHtml(mdInput.value); applyTypography(); syncTitleHeight(); syncRasterButton(); clearConsistencyBar(); lastSnapshot = captureSnapshot(); saveDraft(true); showToast('Markdown 已自动转为排版'); } closeMd(); });

  let typingUndoTimer = null;
  editor.addEventListener('input', () => { markSectionNumbers(editor); updateStats(); syncRasterButton(); saveDraft(); clearTimeout(typingUndoTimer); typingUndoTimer = setTimeout(() => pushUndo(), 600); });
  articleTitle.addEventListener('input', () => { updateStats(); saveDraft(); clearTimeout(typingUndoTimer); typingUndoTimer = setTimeout(() => pushUndo(), 600); });

  const imgTools = document.getElementById('imgTools');
  let selectedImg = null;
  editor.addEventListener('click', (e) => {
    const img = e.target && e.target.tagName === 'IMG' ? e.target : null;
    if (selectedImg && selectedImg !== img) selectedImg.classList.remove('mp-img-selected');
    selectedImg = img;
    if (selectedImg) { selectedImg.classList.add('mp-img-selected'); imgTools.classList.remove('hidden'); }
    else imgTools.classList.add('hidden');
  });
  document.querySelectorAll('.img-w-btn').forEach((btn) => {
    btn.addEventListener('click', () => { if (!selectedImg) return; selectedImg.style.width = btn.dataset.w; selectedImg.style.maxWidth = '100%'; saveDraft(); });
  });
  document.querySelectorAll('.img-a-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!selectedImg) return;
      const parentSec = selectedImg.closest('section');
      if (btn.dataset.a === 'left') { selectedImg.style.display = 'block'; selectedImg.style.margin = '0'; if (parentSec) parentSec.style.textAlign = 'left'; }
      else { selectedImg.style.display = 'block'; selectedImg.style.margin = '0 auto'; if (parentSec) parentSec.style.textAlign = 'center'; }
      saveDraft();
    });
  });

  const ghostModal = document.getElementById('ghostModal');
  const ghostNum = document.getElementById('ghostNum');
  const ghostEyebrow = document.getElementById('ghostEyebrow');
  const ghostTitle = document.getElementById('ghostTitle');
  const closeGhost = () => ghostModal.classList.add('hidden');
  function openGhostModal() { ghostModal.classList.remove('hidden'); ghostTitle.focus(); }
  document.getElementById('ghostClose').addEventListener('click', closeGhost);
  document.getElementById('ghostCancel').addEventListener('click', closeGhost);
  document.getElementById('ghostBackdrop').addEventListener('click', closeGhost);
  document.getElementById('ghostInsert').addEventListener('click', () => {
    insertHtmlAtCursor(buildGhostNumberHtml(ghostNum.value.trim() || '01', ghostEyebrow.value.trim(), ghostTitle.value.trim() || '章节标题', state.themeColor) + '<p><br></p>');
    closeGhost();
  });

  const aiModal = document.getElementById('aiModal');
  const geminiApiKeyInput = document.getElementById('geminiApiKey');
  const geminiModelSelect = document.getElementById('geminiModel');
  const aiStyleSelect = document.getElementById('aiStyle');
  const aiCustomPromptInput = document.getElementById('aiCustomPrompt');
  const aiSourceText = document.getElementById('aiSourceText');
  const aiStatus = document.getElementById('aiStatus');
  const aiRunBtn = document.getElementById('aiRun');

  geminiApiKeyInput.value = localStorage.getItem('mopai_gemini_key') || '';
  const savedModel = localStorage.getItem('mopai_gemini_model');
  if (savedModel && savedModel !== 'gemini-3.5-pro') geminiModelSelect.value = savedModel;
  else geminiModelSelect.value = 'gemini-3.5-flash-lite';

  async function refreshGeminiModels(apiKey) {
    if (!apiKey) return;
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
      const data = await resp.json();
      if (!resp.ok || !Array.isArray(data.models)) return;
      const valid = data.models.filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent') && /gemini/i.test(m.name)).map((m) => m.name.replace(/^models\//, '')).filter((id) => !/embedding|aqa|vision|tts|image/i.test(id));
      if (!valid.length) return;
      const prev = geminiModelSelect.value;
      geminiModelSelect.innerHTML = '';
      valid.forEach((id) => { const opt = document.createElement('option'); opt.value = id; opt.textContent = id === 'gemini-3.5-flash-lite' ? `${id} (推荐/快)` : id; geminiModelSelect.appendChild(opt); });
      if (valid.includes(prev)) geminiModelSelect.value = prev;
      else if (valid.includes('gemini-3.5-flash-lite')) geminiModelSelect.value = 'gemini-3.5-flash-lite';
    } catch {}
  }
  geminiApiKeyInput.addEventListener('blur', () => refreshGeminiModels(geminiApiKeyInput.value.trim()));

  const closeAiModal = () => aiModal.classList.add('hidden');
  document.getElementById('btnAiLayout').addEventListener('click', () => { aiStatus.classList.add('hidden'); aiModal.classList.remove('hidden'); refreshGeminiModels(geminiApiKeyInput.value.trim()); aiSourceText.focus(); });
  document.getElementById('aiClose').addEventListener('click', closeAiModal);
  document.getElementById('aiCancel').addEventListener('click', closeAiModal);
  document.getElementById('aiBackdrop').addEventListener('click', closeAiModal);
  function setAiStatus(text, isError = false) { aiStatus.textContent = text; aiStatus.classList.remove('hidden', 'error'); if (isError) aiStatus.classList.add('error'); }

  const aiProviderEl = document.getElementById('aiProvider');
  const orKeyEl = document.getElementById('openrouterApiKey');
  const orModelEl = document.getElementById('openrouterModel');
  if (orKeyEl) orKeyEl.value = localStorage.getItem('folio_openrouter_key') || '';
  if (orModelEl && localStorage.getItem('folio_openrouter_model')) orModelEl.value = localStorage.getItem('folio_openrouter_model');
  if (aiProviderEl && localStorage.getItem('folio_ai_provider')) aiProviderEl.value = localStorage.getItem('folio_ai_provider');
  function syncProvUi() {
    const p = aiProviderEl?.value || 'builtin';
    document.getElementById('openrouterKeyField')?.classList.toggle('hidden', p !== 'openrouter');
    document.getElementById('openrouterModelField')?.classList.toggle('hidden', p !== 'openrouter');
    document.getElementById('geminiKeyField')?.classList.toggle('hidden', p !== 'gemini');
    document.getElementById('geminiModelField')?.classList.toggle('hidden', p !== 'gemini');
    document.getElementById('builtinTxtModelField')?.classList.toggle('hidden', p !== 'builtin');
  }
  syncProvUi();
  aiProviderEl?.addEventListener('change', () => { try { localStorage.setItem('folio_ai_provider', aiProviderEl.value); } catch {} syncProvUi(); });
  aiRunBtn.addEventListener('click', async () => {
    const provider = aiProviderEl?.value || 'builtin';
    const apiKey = (geminiApiKeyInput && geminiApiKeyInput.value.trim()) || '';
    const orKey = (orKeyEl && orKeyEl.value.trim()) || '';
    const orModel = (orModelEl && orModelEl.value.trim()) || 'deepseek/deepseek-chat-v3-0324:free';
    const model = (geminiModelSelect && geminiModelSelect.value) || 'gemini-3.5-flash-lite';
    if (provider === 'openrouter') {
      if (!orKey) { setAiStatus('请先填写 OpenRouter API Key（sk-or-v1-...）', true); return; }
      localStorage.setItem('folio_openrouter_key', orKey); localStorage.setItem('folio_openrouter_model', orModel);
    } else if (provider === 'gemini' && apiKey) {
      localStorage.setItem('mopai_gemini_key', apiKey); localStorage.setItem('mopai_gemini_model', model);
    }
    const source = aiSourceText.value.trim() || (editor.innerText || '').trim();
    if (!source) { setAiStatus('请粘贴要排版的文章内容，或先在编辑器里输入文字', true); return; }
    const c = state.themeColor, soft = hexToRgba(c, 0.08);
    const AUTO_MOODS = [
      '瑞士国际主义网格风：高对比黑白 + 单一克莱因蓝(#1d4ed8)强调色，超大数字统计模块，极简横线分割，零灰色大底色块。',
      '纽约客 / 复古报刊专栏风：暖米白纸感底色(#faf8f5) + 深棕炭黑文字 + 衬线体首字下沉或双线装饰标题，优雅有书卷气。',
      '红黑深度调查 / 曝光风：深黑(#111827)主标题配朱红(#dc2626)警示标签，关键数据放大到 28px~36px 突出冲击力，节奏紧凑。',
      '苹果发布会极简大字报风：大留白、超高对比度大字金句模块、简洁对比卡片，信息密度极低但视觉冲击力极强。',
      '北欧森林极简风：深墨绿(#14532d)主色 + 极浅鼠尾草绿(#f0fdf4)点缀，圆润小标签 + 干净无边框留白。'
    ];
    const randomMood = AUTO_MOODS[Math.floor(Math.random() * AUTO_MOODS.length)].split('：').pop();
    const customReq = (aiCustomPromptInput && aiCustomPromptInput.value.trim()) || '';
    const isPreset = Array.from(document.querySelectorAll('#customStylePresets option')).some(option=>option.value===customReq);
    const visual = isPreset ? customReq.slice(customReq.indexOf('：')+1) : customReq;
    const STYLE_PROMPTS = {
      auto: `【AI 自由创意艺术指导模式】\n- 本次设计灵感方向：${randomMood}\n- 严禁套用千篇一律的浅灰底旧模板，请大胆按上述美学方向重新设计整篇视觉语言。`,
      magazine: `【极简杂志风】\n- 使用 64px 浅灰幽灵大数字 + 20px 黑粗中文题 + 1px 发丝线作为章节标题，正文克制留白。`,
      wechat: `【经典公众号干货风】\n- 章节使用左侧 4px 主题色竖线标题，重点处使用浅底色划重点卡片和金句卡。`,
      toutiao: `【今日头条爆款阅读风】\n- 段落简短，章节使用序号徽章+下划线，要点用圆底数字列表。`,
      tech: `【极客科技 / 测评风】\n- 章节使用深色极客胶囊标签(#111827)，提炼核心参数对比卡片。`,
      literary: `【文艺随笔 / 散文风】\n- 无大色块、无Emoji，居中极细装饰标题 + 宽松行距 + 衬线斜体金句。`,
      news: `【财经资讯 / 简报风】\n- 开头放核心速览导语框，关键金额/日期加粗标红(#dc2626)，结尾放核心结论框。`,
      xiaohongshu: `【小红书 / 轻快种草风】\n- 轻松活泼多用精准Emoji，圆角渐变胶囊标题 + 推荐/避坑清单卡。`,
      ecommerce: `【电商带货 / 产品种草风】\n- 开头放核心卖点速览卡，橙红卖点编号条 + 规格参数框 + 入手建议引导卡。`
    };
    const styleDesc = STYLE_PROMPTS[aiStyleSelect.value] || STYLE_PROMPTS.magazine;
    const optStrict = document.getElementById('optStrictText')?.checked !== false;
    const optHeadings = document.getElementById('optDetectHeadings')?.checked !== false;
    const optHighlight = document.getElementById('optHighlightKey')?.checked !== false;
    const optSplit = !!document.getElementById('optSplitLong')?.checked;
    const optSummary = !!document.getElementById('optGenSummary')?.checked;
    const optPolish = !!document.getElementById('optPolish')?.checked;
    const optGenTitle = !!document.getElementById('optGenTitle')?.checked;
    const optEmoji = !!document.getElementById('optAddEmoji')?.checked;
    const rules = ['章节编号和中文标题放在同一行同一个 h2 内，编号后留一个空格。不要将标题文字放进固定窄列，不要强制拆分单词。','视觉指令只用于控制颜色、字号、间距与构图。禁止把风格名、模板名、设计说明写入标题或正文。不要新增中英文眉题、装饰文字、口号或翻译。保留原文所有英文、品牌名和标题。'];
    if (optStrict) rules.push('【最高优先级：严格保留原文】严禁擅自增加、删除、修改正文任何字词、数字、日期、金额、专有名词或段落顺序！只做 HTML 视觉排版。');
    if (optHeadings) rules.push('自动识别文章中的章节标题并套用标题样式。');
    if (optHighlight) rules.push('对原文中的核心观点/关键数据使用加粗或强调色突出。');
    if (optSplit) rules.push('适当拆分过长段落以提升手机端阅读体验。');
    if (optSummary) rules.push('在文章开头增加一个简短的核心摘要卡片。');
    if (optPolish && !optStrict) rules.push('适度润色语句使表达更流畅。');
    if (!optEmoji) rules.push('不要额外添加原文没有的 Emoji。');
    const prompt = `你是专业的微信公众号与今日头条视觉排版设计师。请严格按照指定风格把下面的文章排版成 HTML：
1. 必须100%使用内联 style 属性（兼容微信公众号和今日头条后台），绝对不要输出 <html>、<head>、<body>、<style> 或 Markdown 代码块标记。
2. 严格使用标准语义 HTML 标签：一级章节标题必须使用 <h2>，二级章节标题必须使用 <h3>，普通正文必须使用 <p>，引用必须使用 <blockquote>，列表必须使用 <ul>/<ol>/<li>。严禁单纯使用 <div> 靠字号/字重模拟标题！每个独立卡片可带 data-mp-block="1" 属性，但严禁将普通正文段落 <p> 嵌套在章节标题容器内部。
3. 风格规范：
${styleDesc.replace(/^【[^】]+】/,'')}${visual ? `\n\n【用户特别指定的视觉要求】：\n${visual}` : ''}
4. 排版与原文保护规则：
- ${rules.join('\n- ')}
5. ${optGenTitle ? '第一行用注释给出建议的文章标题，格式：<!--TITLE:文章标题-->，紧接着直接输出正文 HTML。' : '如果原文第一行是标题请用 <!--TITLE:原标题--> 标出，不要擅自改写标题。'}

原文如下：
${source}`;

    const srcWords = countPlainWords(source);
    aiRunBtn.disabled = true; setAiStatus(apiKey ? '正在调用 ' + model + ' 自动排版中...' : '正在调用免费内置 AI 自动排版中...');
    try {
      let out = '';
      if (apiKey) { const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(apiKey), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: aiStyleSelect.value === 'auto' ? 0.75 : 0.4 } }) }); const data = await resp.json(); if (!resp.ok) throw new Error((data && data.error && data.error.message) || ('HTTP ' + resp.status)); out = ((data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || []).map((p) => p.text || '').join('').trim(); }
      else if (provider === 'openrouter' && orKey) {
        const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + orKey, 'HTTP-Referer': location.origin, 'X-Title': 'Folio Editor' },
          body: JSON.stringify({ model: orModel, messages: [{ role: 'system', content: '你是专业的微信公众号与今日头条视觉排版专家，只输出纯净的 HTML，不要输出 markdown 代码块标记。' }, { role: 'user', content: prompt }], temperature: aiStyleSelect.value === 'auto' ? 0.75 : 0.4 })
        });
        const data = await resp.json();
        if (!resp.ok) throw new Error((data && data.error && (data.error.message || data.error.metadata?.raw)) || ('HTTP ' + resp.status));
        out = ((data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '').trim();
      } else { const resp = await fetch('/api/layout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt, model: document.getElementById('builtinTxtModel')?.value || '@cf/qwen/qwen2.5-coder-32b-instruct' }) }); const data = await resp.json(); if (!resp.ok) throw new Error((data && data.error) || ('HTTP ' + resp.status)); out = (data.html || '').trim(); }
      out = out.replace(/^```html\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
      let extractedTitle = ''; const titleMatch = out.match(/<!--\s*TITLE:(.*?)\s*-->/i);
      if (titleMatch && titleMatch[1].trim()) { extractedTitle = titleMatch[1].trim(); out = out.replace(titleMatch[0], '').trim(); }
      const original=labelKey(source+' '+articleTitle.value);
      const preset=isPreset ? labelKey(customReq.split('：')[0]) : '';
      if (isStyleLabel(extractedTitle,original,preset)) extractedTitle='';
      const fragment=document.createElement('template');
      fragment.innerHTML=out;
      const labels=styleLabels(fragment.content,original,preset);
      if(labels.length){
        labels.forEach(n=>n.remove());
        out=fragment.content.textContent.trim()||fragment.content.querySelector('img') ? fragment.innerHTML : '';
      }
      if (!out) throw new Error('AI 返回内容为空');
      closeAiModal(); openAiPreviewModal({ source, outTitle: extractedTitle || articleTitle.value, outHtml: out, srcWords });
    } catch (err) { setAiStatus('排版失败：' + err.message, true); } finally { aiRunBtn.disabled = false; }
  });
  function verifyOriginalText(sourceText, outTitle, outHtml) {
    const tmp = document.createElement('div'); tmp.innerHTML = outHtml; tmp.querySelectorAll('script, style, [aria-hidden="true"], [data-mp-decor="1"]').forEach((n) => n.remove());
    const bodyText = tmp.textContent || '', norm = (s) => (s || '').replace(/[\s\p{P}]/gu, '').toLowerCase();
    const srcNoSpace = (sourceText || '').replace(/[\u00A0\u200B-\u200D\uFEFF\s]+/g, ''), bodyNoSpace = bodyText.replace(/[\u00A0\u200B-\u200D\uFEFF\s]+/g, ''), titleNoSpace = (outTitle || '').replace(/[\u00A0\u200B-\u200D\uFEFF\s]+/g, '');
    const fullOutText = (titleNoSpace && srcNoSpace.includes(titleNoSpace) && !bodyNoSpace.includes(titleNoSpace)) ? (outTitle + '\n' + bodyText) : bodyText;
    const srcWords = srcNoSpace.length, outWords = countPlainWords(fullOutText), fullOutNorm = norm(fullOutText);
    const entityRe = /(?:R\$|￥|\$|€|£)\s*\d[\d,.]*|\d{4}年\d{1,2}月\d{1,2}日|\d{4}[-/]\d{1,2}[-/]\d{1,2}|[A-Za-z][A-Za-z0-9_-]{1,}(?:\s+\d+)?|\d+(?:[.,]\d+)?(?:\s*(?:kW|MW|W|V|A|Hz|GB|TB|MB|米|cm|mm|kg|%|元|万|亿))?/g;
    const entities = Array.from(new Set((sourceText.match(entityRe) || []).map((e) => e.trim()).filter((e) => e.length >= 2)));
    const missingEntities = entities.filter((ent) => !fullOutNorm.includes(norm(ent)));
    const srcLines = sourceText.split(/\n+/).map((l) => l.trim()).filter((l) => norm(l).length >= 2);
    const alteredLines = srcLines.filter((l) => !fullOutNorm.includes(norm(l)));
    return { ok: missingEntities.length === 0 && alteredLines.length === 0, srcWords, outWords, missingEntities, alteredLines };
  }
  const aiPreviewModal = document.getElementById('aiPreviewModal'), aiPreviewCheck = document.getElementById('aiPreviewCheck'), aiPreviewBody = document.getElementById('aiPreviewBody');
  let pendingAiResult = null, activePreviewTab = 'styled';
  function renderAiPreviewTab() {
    if (!pendingAiResult) return; const { source, outTitle, outHtml, check } = pendingAiResult;
    if (activePreviewTab === 'styled') aiPreviewBody.innerHTML = (outTitle ? '<h2 style="margin:0 0 14px;font-size:20px;font-weight:800;color:#111827;">' + outTitle.replace(/</g, '&lt;') + '</h2>' : '') + outHtml;
    else if (activePreviewTab === 'original') aiPreviewBody.innerHTML = '<pre style="white-space:pre-wrap;font-family:inherit;font-size:14px;line-height:1.8;color:#334155;margin:0;">' + source.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</pre>';
    else { let d = '<div style="font-size:13px;line-height:1.8;"><p><b>原文总字数：</b>' + check.srcWords + ' 字 ｜ <b>排版后总字数（含标题）：</b>' + check.outWords + ' 字</p>'; d += check.ok ? '<p style="color:#059669;margin-top:8px;">逐段比对与关键数据全部完全一致。</p>' : '<p style="color:#b45309;margin-top:8px;">检测到部分内容差异。</p>'; aiPreviewBody.innerHTML = d + '</div>'; }
  }
  function openAiPreviewModal({ source, outTitle, outHtml }) { const check = verifyOriginalText(source, outTitle, outHtml); pendingAiResult = { source, outTitle, outHtml, check }; activePreviewTab = 'styled'; aiPreviewModal.querySelectorAll('.preview-tabs .ptab').forEach((b) => b.classList.toggle('active', b.dataset.pv === 'styled')); aiPreviewCheck.className = 'consistency-bar' + (check.ok ? '' : ' warn'); aiPreviewCheck.innerHTML = check.ok ? '<span>原文 ' + check.srcWords + ' 字 ｜ 排版后 ' + check.outWords + ' 字 ｜ <strong>正文与关键数据完全一致</strong></span>' : '<span>检测到内容差异：原文 ' + check.srcWords + ' 字 → 排版后 ' + check.outWords + ' 字</span>'; renderAiPreviewTab(); aiPreviewModal.classList.remove('hidden'); }
  aiPreviewModal?.querySelector('.preview-tabs')?.addEventListener('click', (e) => { const btn = e.target.closest('.ptab'); if (!btn) return; activePreviewTab = btn.dataset.pv; aiPreviewModal.querySelectorAll('.preview-tabs .ptab').forEach((b) => b.classList.toggle('active', b === btn)); renderAiPreviewTab(); });
  const closeAiPreview = () => { aiPreviewModal?.classList.add('hidden'); pendingAiResult = null; };
  document.getElementById('aiPreviewClose')?.addEventListener('click', closeAiPreview);
  document.getElementById('aiPreviewCancel')?.addEventListener('click', () => { closeAiPreview(); showToast('已取消，原文章未做改动'); });
  document.getElementById('aiPreviewBackdrop')?.addEventListener('click', closeAiPreview);
  document.getElementById('aiPreviewRegen')?.addEventListener('click', () => { closeAiPreview(); aiModal.classList.remove('hidden'); aiRunBtn.click(); });
  document.getElementById('aiPreviewApply')?.addEventListener('click', () => {
    if (!pendingAiResult) return; const { outTitle, outHtml, check } = pendingAiResult;
    saveHistorySnapshot('AI 排版前自动备份'); pushUndo(true); const prevSnap = captureSnapshot();
    if (outTitle) articleTitle.value = outTitle; editor.innerHTML = outHtml;
    applyTypography(); syncTitleHeight(); syncRasterButton(); lastSnapshot = captureSnapshot(); saveDraft(true); closeAiPreview();
    const bar = document.getElementById('consistencyBar');
    if (bar) { bar.className = 'consistency-bar' + (check.ok ? '' : ' warn'); bar.innerHTML = check.ok ? '<span>原文 ' + check.srcWords + ' 字 ｜ 排版后 ' + check.outWords + ' 字 ｜ <strong>正文与关键数据完全一致</strong></span><button class="btn" style="padding:2px 8px;font-size:11px;" onclick="this.parentElement.classList.add(\'hidden\')">知道了</button>' : '<span>原文 ' + check.srcWords + ' 字 → 排版后 ' + check.outWords + ' 字</span><span><button id="btnRevertAi" class="btn" style="padding:2px 8px;font-size:11px;margin-right:6px;">恢复原文</button><button class="btn" style="padding:2px 8px;font-size:11px;" onclick="this.parentElement.parentElement.classList.add(\'hidden\')">确认保留</button></span>'; document.getElementById('btnRevertAi')?.addEventListener('click', () => { applySnapshot(prevSnap); showToast('已恢复 AI 排版前的原文'); }); }
    showToast('已应用 AI 排版');
  });
  function createSampleArticleHtml(c) { const tpls = getTemplates(c || '#2563eb'); return '<p>这是一款轻量化极简排版工具，所有样式均自动生成<strong>内联 CSS</strong>，复制到微信公众号和今日头条后台尽量保留原始排版。</p>' + tpls.title[0].html + '<p>你可以直接在这里打字、粘贴文章，或者点击右上角 <strong>「AI 排版」</strong> 一键把文章变成精美排版。</p>' + tpls.card[0].html + tpls.divider[2].html; }
  function loadArticleRecord(rec) {
    if (!rec) return; isLoadingArticle = true; activeArticle = rec; undoStack.length = 0; redoStack.length = 0; clearConsistencyBar(); document.getElementById('conflictBar')?.classList.add('hidden');
    Object.assign(state, Object.assign(createDefaultState(), rec.state || {}));
    platformConfigs = rec.platformConfigs ? JSON.parse(JSON.stringify(rec.platformConfigs)) : { wechat: { rasterIdx: [] }, toutiao: { rasterIdx: [] } };
    articleTitle.value = rec.title || ''; editor.innerHTML = rec.html || '<p><br></p>';
    setPlatform(state.platform || 'wechat', { skipSave: true }); applyThemeColor(state.themeColor || '#2563eb');
    window.FolioP1?.syncTypoInputsFromState?.(); window.FolioP1?.renderEditorialThemeGrid?.();
    applyTypography(); syncTitleHeight(); syncRasterButton();
    if (historyCountEl) historyCountEl.textContent = String((rec.history || []).length);
    lastSnapshot = captureSnapshot(); isLoadingArticle = false; window.FolioP1?.updateDraftsBadge?.();
  }
  async function init() {
    if (window.FolioDB) {
      try {
        let articles = await window.FolioDB.migrateFromLegacyIfNeeded(createDefaultState);
        const nonTrashed = articles.filter((a) => !a.trashed);
        let activeId = await window.FolioDB.getMeta('activeArticleId');
        let target = nonTrashed.find((a) => a.id === activeId) || nonTrashed[0];
        if (!target) { target = await window.FolioDB.saveArticle({ id: window.FolioDB.genId('art'), title: '欢迎使用版度 Folio · 公众号与今日头条极简排版', html: createSampleArticleHtml('#2563eb'), state: createDefaultState(), platformConfigs: { wechat: { rasterIdx: [] }, toutiao: { rasterIdx: [] } }, history: [], folderId: '', starred: false, trashed: false }, { silentBroadcast: true }); await window.FolioDB.setMeta('activeArticleId', target.id); }
        loadArticleRecord(target);
        window.FolioDB.onMultiTabConflict((msg) => { if (activeArticle && msg.id === activeArticle.id && msg.rev > (activeArticle.rev || 0)) { const bar = document.getElementById('conflictBar'); if (bar) { bar.classList.remove('hidden'); bar.innerHTML = '<span>检测到另一个标签页刚刚更新了当前文章</span><span><button id="btnReloadConflict" class="btn" style="padding:2px 8px;font-size:11px;margin-right:6px;">加载最新版</button><button class="btn" style="padding:2px 8px;font-size:11px;" onclick="this.parentElement.parentElement.classList.add(\'hidden\')">忽略</button></span>'; document.getElementById('btnReloadConflict')?.addEventListener('click', async () => { const latest = await window.FolioDB.getArticle(activeArticle.id); if (latest) loadArticleRecord(latest); bar.classList.add('hidden'); showToast('已同步最新文章版本'); }); } } window.FolioP1?.renderDraftsList?.(); window.FolioP1?.updateDraftsBadge?.(); });
        return;
      } catch (err) { console.warn('IndexedDB fallback:', err); }
    }
    loadArticleRecord({ id: 'local', title: '欢迎使用版度 Folio · 公众号与今日头条极简排版', html: createSampleArticleHtml('#2563eb'), state: createDefaultState() });
  }
  const btnThemeMode = document.getElementById('btnThemeMode');
  function applyUiTheme(dark) { document.body.classList.toggle('dark-mode', !!dark); try { localStorage.setItem('folio_ui_theme', dark ? 'dark' : 'light'); } catch {} }
  applyUiTheme(localStorage.getItem('folio_ui_theme') === 'dark');
  btnThemeMode?.addEventListener('click', () => { const next = !document.body.classList.contains('dark-mode'); applyUiTheme(next); showToast(next ? '已切换深色界面（文章预览保持真实白底）' : '已切换浅色界面'); });
  document.getElementById('btnManualSave')?.addEventListener('click', () => persistNow(true));
  window.FolioCore = { state, createDefaultState, createSampleArticleHtml, editor, articleTitle, countPlainWords, countWordsFromHtml, applyTypography, applyThemeColor, saveDraft, persistNow, pushUndo, captureSnapshot, applySnapshot, syncTitleHeight, syncRasterButton, clearConsistencyBar, showToast, markdownToHtml, buildGhostNumberHtml, hexToRgba, setPlatform, loadArticleRecord, getActiveArticle: () => activeArticle, saveHistorySnapshot };
  init();
})();
