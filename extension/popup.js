const input = document.getElementById("input");
const result = document.getElementById("result");
const videoIdEl = document.getElementById("videoId");
const outLink = document.getElementById("outLink");
const statusEl = document.getElementById("status");

function setStatus(msg, type) {
  statusEl.textContent = msg || "";
  statusEl.className = "status" + (type ? " " + type : "");
}

function showResult(converted) {
  videoIdEl.textContent = converted.id;
  outLink.textContent = converted.url;
  outLink.href = converted.url;
  result.classList.add("show");
}

function convert(autoCopy) {
  const converted = toDouyinUrl(input.value);
  if (!converted) {
    result.classList.remove("show");
    setStatus("未找到 video_id。", "error");
    return null;
  }
  showResult(converted);
  setStatus("已生成抖音精选链接。", "ok");
  if (autoCopy) copyUrl(false);
  return converted;
}

async function copyUrl(announce = true) {
  const url = outLink.href;
  if (!url || url === "#" || !result.classList.contains("show")) return;
  try {
    await navigator.clipboard.writeText(url);
    if (announce) setStatus("链接已复制。", "ok");
  } catch (_) {
    setStatus("复制失败，请手动选中链接复制。", "error");
  }
}

async function fillFromCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) {
    setStatus("无法读取当前标签页。", "error");
    return;
  }
  input.value = tab.url;
  convert(true);
}

document.getElementById("convertBtn").addEventListener("click", () => convert(false));
document.getElementById("useTabBtn").addEventListener("click", fillFromCurrentTab);
document.getElementById("pasteBtn").addEventListener("click", async () => {
  try {
    input.value = await navigator.clipboard.readText();
    convert(true);
  } catch (_) {
    setStatus("无法读取剪贴板，请手动粘贴。", "error");
  }
});
document.getElementById("copyBtn").addEventListener("click", () => copyUrl(true));
document.getElementById("openBtn").addEventListener("click", () => {
  if (outLink.href && outLink.href !== "#") chrome.tabs.create({ url: outLink.href });
});

let timer = null;
input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => convert(false), 160);
});
input.addEventListener("paste", () => setTimeout(() => convert(true), 0));

// Auto-load current tab if it already has video_id
chrome.tabs.query({ active: true, currentWindow: true }).then(([tab]) => {
  if (tab?.url && extractVideoId(tab.url)) {
    input.value = tab.url;
    convert(false);
  }
});
