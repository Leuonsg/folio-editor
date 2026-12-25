(() => {
  const DB_NAME = 'folio_db_v1', DB_VERSION = 1;
  const TAB_ID = 'tab_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  let dbPromise = null, channel = null;
  try { if (typeof BroadcastChannel !== 'undefined') channel = new BroadcastChannel('folio_multi_tab_v1'); } catch {}
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('当前浏览器不支持 IndexedDB 本地数据库')); return; }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('articles')) {
          const store = db.createObjectStore('articles', { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt', { unique: false });
          store.createIndex('folderId', 'folderId', { unique: false });
        }
        if (!db.objectStoreNames.contains('folders')) db.createObjectStore('folders', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB 打开失败'));
    });
    return dbPromise;
  }
  async function tx(storeName, mode, fn) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const t = db.transaction(storeName, mode), store = t.objectStore(storeName);
      let req, result;
      try { req = fn(store); } catch (err) { reject(err); return; }
      if (req && typeof req.onsuccess !== 'undefined') {
        req.onsuccess = () => { result = req.result; };
        req.onerror = () => reject(req.error || new Error('IndexedDB 操作失败'));
      }
      t.oncomplete = () => resolve(result);
      t.onerror = () => reject(t.error || new Error('IndexedDB 事务失败'));
      t.onabort = () => reject(t.error || new Error('IndexedDB 事务中止（可能存储空间不足）'));
    });
  }
  const genId = (prefix = 'art') => prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const getMeta = async (key) => { const r = await tx('meta', 'readonly', (s) => s.get(key)); return r ? r.value : null; };
  const setMeta = async (key, value) => { await tx('meta', 'readwrite', (s) => s.put({ key, value })); };
  const getAllArticles = async () => ((await tx('articles', 'readonly', (s) => s.getAll())) || []).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  const getArticle = async (id) => (id ? await tx('articles', 'readonly', (s) => s.get(id)) : null);
  async function saveArticle(article, { silentBroadcast = false } = {}) {
    const now = Date.now();
    const rec = { ...article, id: article.id || genId('art'), updatedAt: now, createdAt: article.createdAt || now, rev: (article.rev || 0) + 1 };
    await tx('articles', 'readwrite', (s) => s.put(rec));
    if (!silentBroadcast && channel) { try { channel.postMessage({ type: 'article_saved', tabId: TAB_ID, id: rec.id, rev: rec.rev, updatedAt: rec.updatedAt }); } catch {} }
    return rec;
  }
  const deleteArticlePermanent = async (id) => { await tx('articles', 'readwrite', (s) => s.delete(id)); };
  const getAllFolders = async () => ((await tx('folders', 'readonly', (s) => s.getAll())) || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  async function saveFolder(name) { const f = { id: genId('fld'), name: name.trim(), createdAt: Date.now() }; await tx('folders', 'readwrite', (s) => s.put(f)); return f; }
  async function deleteFolder(id) {
    await tx('folders', 'readwrite', (s) => s.delete(id));
    for (const a of await getAllArticles()) { if (a.folderId === id) { a.folderId = ''; await tx('articles', 'readwrite', (s) => s.put(a)); } }
  }
  async function migrateFromLegacyIfNeeded(defaultStateFactory) {
    const migrated = await getMeta('migrated_v1'), existing = await getAllArticles();
    if (migrated && existing.length > 0) return existing;
    const rawDraft = localStorage.getItem('mopai_draft_v1');
    let rawHistory = [];
    try { rawHistory = JSON.parse(localStorage.getItem('folio_history_v2') || '[]'); } catch {}
    if (rawDraft && existing.length === 0) {
      try { localStorage.setItem('mopai_draft_v1_backup', rawDraft); } catch {}
      try {
        const parsed = JSON.parse(rawDraft);
        const st = Object.assign(defaultStateFactory(), parsed.state || {});
        const art = await saveArticle({ id: genId('art'), title: parsed.title || '未命名文章', html: parsed.html || '', state: st, platformConfigs: parsed.platformConfigs || {}, history: Array.isArray(rawHistory) ? rawHistory.slice(0, 20) : [], folderId: '', starred: false, trashed: false }, { silentBroadcast: true });
        await setMeta('activeArticleId', art.id);
        await setMeta('migrated_v1', true);
        return [art];
      } catch (e) { console.warn('Legacy migration parse failed:', e); }
    }
    await setMeta('migrated_v1', true);
    return existing;
  }
  async function exportAllBackup() { const [articles, folders] = await Promise.all([getAllArticles(), getAllFolders()]); return { schema: 'folio_backup_v1', exportedAt: new Date().toISOString(), folders, articles }; }
  async function importBackup(json) {
    if (!json || !Array.isArray(json.articles)) throw new Error('备份文件格式不正确（缺少 articles 数组）');
    let count = 0;
    if (Array.isArray(json.folders)) { for (const f of json.folders) { if (f && f.id && f.name) await tx('folders', 'readwrite', (s) => s.put(f)); } }
    for (const a of json.articles) {
      if (!a || typeof a.html !== 'string') continue;
      await tx('articles', 'readwrite', (s) => s.put({ ...a, id: a.id || genId('art'), updatedAt: a.updatedAt || Date.now(), createdAt: a.createdAt || Date.now() }));
      count++;
    }
    return count;
  }
  function onMultiTabConflict(cb) { if (!channel) return; channel.onmessage = (e) => { const m = e.data; if (m && m.tabId !== TAB_ID && m.type === 'article_saved') cb(m); }; }
  window.FolioDB = { TAB_ID, genId, openDB, getMeta, setMeta, getAllArticles, getArticle, saveArticle, deleteArticlePermanent, getAllFolders, saveFolder, deleteFolder, migrateFromLegacyIfNeeded, exportAllBackup, importBackup, onMultiTabConflict };
})();