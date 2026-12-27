const HOST = "com.starlit.deskdownloader";

export const statusText = Object.freeze({
  accepted: "Starlit DeskDownloader bağlantıyı aldı. İlerlemeyi uygulamada görebilirsin.",
  busy: "Bir indirme devam ediyor. Tamamlanınca tekrar dene.",
  invalid_url: "Bu sekme veya bağlantı gönderilemiyor. Bir HTTP veya HTTPS adresi aç.",
  invalid_profile: "Bu biçim ve kalite birlikte kullanılamıyor. Eklentiyi tekrar açıp seçimini kontrol et.",
  upgrade_required: "Chrome’dan biçim ve kalite seçmek için Starlit DeskDownloader uygulamasını güncelle.",
  desktop_unavailable: "Starlit DeskDownloader bağlantısı kurulamadı. Uygulamada “Eklentiyi kur” düğmesini kullanıp tekrar dene.",
});

export function canSend(url) {
  if (typeof url !== "string" || new TextEncoder().encode(url).byteLength > 8192) return false;
  if (/[\\\x00-\x20\x7f\s\u0085]/.test(url) || /[\uD800-\uDFFF]/u.test(url)) return false;
  const authority = /^https?:\/\/([^/?#]+)/i.exec(url)?.[1];
  if (!authority || /[@%<>^`{|}]/.test(authority)) return false;
  const port = authority.startsWith("[") ? authority.slice(authority.indexOf("]") + 1) : authority.includes(":") ? authority.slice(authority.indexOf(":")) : "";
  if (port && (!/^:[0-9]+$/.test(port) || Number(port.slice(1)) < 1 || Number(port.slice(1)) > 65535)) return false;
  try {
    const parsed = new URL(url);
    return Boolean(parsed.hostname) && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function validCatalog(reply) {
  if (reply?.status !== "profiles" || !reply.selected || !Array.isArray(reply.formats)) return false;
  const keys = new Set();
  for (const item of reply.formats) {
    if (!item || typeof item.key !== "string" || !item.key || keys.has(item.key) ||
        typeof item.label !== "string" || !Array.isArray(item.qualities) ||
        !item.qualities.every(q => q && typeof q.key === "string" && typeof q.label === "string")) return false;
    const choices = new Set(item.qualities.map(q => q.key));
    if (!choices.has(item.quality) || choices.size !== item.qualities.length) return false;
    if (item.key === reply.selected.format && !choices.has(reply.selected.quality)) return false;
    keys.add(item.key);
  }
  return keys.has(reply.selected.format);
}

export async function getProfiles() {
  try {
    const reply = await chrome.runtime.sendNativeMessage(HOST, {action: "get_profiles"});
    if (validCatalog(reply)) return reply;
    if (reply?.status === "invalid_url") return {status: "upgrade_required"};
  } catch {
    // The desktop app may be missing or its local connection unavailable.
  }
  return {status: "desktop_unavailable"};
}

export async function sendLink(url, profile) {
  if (!canSend(url)) return "invalid_url";
  try {
    const request = {action: "download", url};
    if (profile) request.profile = profile;
    const reply = await chrome.runtime.sendNativeMessage(HOST, request);
    if (typeof reply?.status === "string" && Object.hasOwn(statusText, reply.status)) return reply.status;
  } catch {
    // The local app might not be installed, registered or reachable.
  }
  return "desktop_unavailable";
}
