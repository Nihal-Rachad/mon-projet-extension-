// content-script.js

// Listens for a message from the popup (via the background script)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "getSelection") {
        // Get the currently selected text (returns an empty string if nothing is selected)
        const selectedText = window.getSelection().toString().trim();
        
        // Send the selected text back to the caller (popup.js)
        sendResponse({ selectedText: selectedText });
        return true; // Indicates asynchronous response
    }
});