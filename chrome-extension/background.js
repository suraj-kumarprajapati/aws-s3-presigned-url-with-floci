chrome.runtime.onInstalled.addListener(() => {
    chrome.sidePanel.setPanelBehavior({
        openPanelOnActionClick: false
    });
});

// // Open side panel using a keyboard shortcut or another extension action
// chrome.commands.onCommand.addListener(async (command) => {
//     if (command === "open-side-panel") {
//         const [tab] = await chrome.tabs.query({
//             active: true,
//             lastFocusedWindow: true
//         });

//         if (tab?.windowId) {
//             await chrome.sidePanel.open({
//                 windowId: tab.windowId
//             });
//         }
//     }
// });