let activeTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);

    if (!tab.url || !tab.url.startsWith("http")) return;

    trackTime(tab.url);
  } catch (error) {
    console.log("Tab error:", error);
  }
});

function trackTime(url) {
  const now = Date.now();

  if (activeTab && startTime) {
    const timeSpent = now - startTime;
    console.log(`Time spent on ${activeTab}: ${timeSpent}ms`);
  }

  try {
    activeTab = new URL(url).hostname;
    startTime = now;
  } catch (error) {
    console.log("Invalid URL skipped:", url);
  }
}
