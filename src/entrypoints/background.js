import { isMatchingAMap } from '../maps';

export default defineBackground(() => {
  // Enable the toolbar button only on pages showing a supported map
  // (replacement for the Manifest V2 page_action show/hide).
  browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // https://github.com/tankaru/OpenSwitchMaps/issues/125
    // if url is not http, skip
    if (!tab.url || !tab.url.startsWith('http')) {
      browser.action.disable(tabId);
      return;
    }

    if (isMatchingAMap(tab.url)) {
      browser.action.enable(tabId);
    } else {
      browser.action.disable(tabId);
    }
  });
});
