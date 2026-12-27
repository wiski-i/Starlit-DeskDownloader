import {sendLink, statusText} from "./bridge.js";

const LINK_MENU = "download-link";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: LINK_MENU,
      title: "Starlit DeskDownloader ile indir",
      contexts: ["link"],
      targetUrlPatterns: ["http://*/*", "https://*/*"],
    });
  });
});

// Finish the native request even if the user closes the popup right after clicking.
chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id || message?.action !== "download") return false;
  dispatch(message.url, message.tabId, message.profile).then(respond);
  return true;
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === LINK_MENU) void dispatch(info.linkUrl, tab?.id);
});

async function dispatch(url, tabId, profile) {
  const hasTab = Number.isInteger(tabId) && tabId >= 0;
  if (hasTab) {
    try {
      await chrome.action.setBadgeText({tabId, text: "…"});
    } catch {
      // Losing a tab should only suppress the badge, never the requested download.
    }
  }
  const result = await sendLink(url, profile);
  if (hasTab) {
    try {
      await chrome.action.setBadgeBackgroundColor({tabId, color: result === "accepted" ? "#22694f" : "#812543"});
      await chrome.action.setBadgeText({tabId, text: result === "accepted" ? "✓" : "!"});
      await chrome.action.setTitle({tabId, title: statusText[result]});
    } catch {
      // The tab may have closed before the desktop replied.
    }
  }
  return result;
}
