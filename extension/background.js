let currentTab = null;
let startTime = Date.now();

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const newTab = await chrome.tabs.get(activeInfo.tabId);

  if (currentTab) {
    const duration = Math.floor((Date.now() - startTime) / 1000);
    await fetch("http://localhost:3000/api/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source_name: currentTab.title,
        source_url: currentTab.url,
        duration,
      }),
    });
  }

  currentTab = newTab;
  startTime = Date.now();
});