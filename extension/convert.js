const DOUYIN_BASE = "https://www.douyin.com/jingxuan?modal_id=";

function extractVideoId(raw) {
  const text = (raw || "").trim();
  if (!text) return null;

  if (/^\d{10,25}$/.test(text)) return text;

  try {
    const url = new URL(text);
    const fromQuery = url.searchParams.get("video_id");
    if (fromQuery && /^\d{10,25}$/.test(fromQuery)) return fromQuery;
  } catch (_) {
    // continue
  }

  const paramMatch = text.match(/[?&#]video_id=(\d{10,25})/i);
  if (paramMatch) return paramMatch[1];

  const looseMatch = text.match(/video_id[=:](\d{10,25})/i);
  if (looseMatch) return looseMatch[1];

  const digits = text.match(/\d{15,25}/g);
  if (digits && digits.length) {
    return digits.sort((a, b) => b.length - a.length)[0];
  }

  return null;
}

function toDouyinUrl(raw) {
  const id = extractVideoId(raw);
  if (!id) return null;
  return { id, url: DOUYIN_BASE + id };
}

if (typeof globalThis !== "undefined") {
  globalThis.DouyinLinkConverter = { DOUYIN_BASE, extractVideoId, toDouyinUrl };
}
