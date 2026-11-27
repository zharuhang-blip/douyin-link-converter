importScripts("convert.js");

const MENU_SELECTION = "convert-selection";
const MENU_LINK = "convert-link";
const MENU_PAGE = "convert-page";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_SELECTION,
      title: "转为抖音精选链接",
      contexts: ["selection"]
    });
    chrome.contextMenus.create({
      id: MENU_LINK,
      title: "链接转为抖音精选",
      contexts: ["link"]
    });
    chrome.contextMenus.create({
      id: MENU_PAGE,
      title: "当前页转为抖音精选",
      contexts: ["page"],
      documentUrlPatterns: ["https://compass.jinritemai.com/*"]
    });
  });
});

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    // Fallback via offscreen-less exec in active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return false;
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (value) => {
          const el = document.createElement("textarea");
          el.value = value;
          document.body.appendChild(el);
          el.select();
          document.execCommand("copy");
          el.remove();
        },
        args: [text]
      });
      return true;
    } catch (_) {
      return false;
    }
  }
}

function notify(title, message) {
  chrome.notifications.create({
    type: "basic",
    iconUrl: "icons/icon128.png",
    title,
    message
  });
}

async function convertAndOpen(raw, { open = true, copy = true } = {}) {
  const result = toDouyinUrl(raw);
  if (!result) {
    notify("转换失败", "未找到 video_id，请确认链接包含 video_id=数字。");
    return null;
  }

  if (copy) await copyText(result.url);
  if (open) await chrome.tabs.create({ url: result.url });
  notify("已转换", copy ? "抖音链接已复制并打开。" : "已打开抖音精选链接。");
  return result;
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  let raw = "";
  if (info.menuItemId === MENU_SELECTION) raw = info.selectionText || "";
  if (info.menuItemId === MENU_LINK) raw = info.linkUrl || "";
  if (info.menuItemId === MENU_PAGE) raw = tab?.url || info.pageUrl || "";
  await convertAndOpen(raw);
});

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "convert-current-tab") return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) return;
  await convertAndOpen(tab.url);
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "CONVERT") {
    const result = toDouyinUrl(message.raw || "");
    sendResponse(result);
    return true;
  }
  if (message?.type === "CONVERT_AND_OPEN") {
    convertAndOpen(message.raw || "", message.options || {}).then((result) => {
      sendResponse(result);
    });
    return true;
  }
  return false;
});
