// Background Service Worker for 墨排 MoPai Chrome Extension

chrome.action.onClicked.addListener(async () => {
  const editorUrl = chrome.runtime.getURL('index.html');
  const existing = await chrome.tabs.query({ url: editorUrl });
  if (existing.length > 0 && existing[0].id) {
    await chrome.tabs.update(existing[0].id, { active: true });
    if (existing[0].windowId) {
      await chrome.windows.update(existing[0].windowId, { focused: true });
    }
  } else {
    await chrome.tabs.create({ url: editorUrl });
  }
});
