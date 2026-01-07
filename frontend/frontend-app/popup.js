// popup.js

document.addEventListener('DOMContentLoaded', () => {
    const translateButton = document.getElementById('translate-button');
    const languageSelect = document.getElementById('language-select');
    const resultDiv = document.getElementById('result-box');
    const loadingDiv = document.getElementById('loading');

    translateButton.addEventListener('click', () => {
        const targetLang = languageSelect.value;
        
        resultDiv.textContent = ''; // Clear result
        loadingDiv.style.display = 'block'; // Show loading

        // 1. Get the active tab
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const activeTabId = tabs[0].id;
            
            // 2. Ask the Content Script (running on the webpage) for selected text
            chrome.tabs.sendMessage(activeTabId, { action: "getSelection" }, (response) => {
                const textToTranslate = response?.selectedText;

                if (textToTranslate) {
                    // 3. Send the text to the Background Script for API call
                    chrome.runtime.sendMessage({ 
                        action: "translateText", 
                        text: textToTranslate, 
                        targetLang: targetLang 
                    }, (translationResponse) => {
                        loadingDiv.style.display = 'none'; // Hide loading
                        
                        if (translationResponse?.status === "success") {
                            resultDiv.textContent = translationResponse.translation;
                        } else {
                            resultDiv.textContent = `Error: ${translationResponse?.message || "Unknown error occurred."}`;
                        }
                    });
                } else {
                    loadingDiv.style.display = 'none';
                    resultDiv.textContent = "Error: No text was selected on the page. Please highlight text first.";
                }
            });
        });
    });
});