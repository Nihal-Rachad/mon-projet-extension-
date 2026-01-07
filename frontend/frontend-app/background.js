// background.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Only process messages that request translation
    if (request.action === "translateText") {
        const { text, targetLang } = request;
        
        // ⭐ CONSTRUCT THE EXACT PROMPT YOUR SPRING BOOT SERVICE EXPECTS ⭐
        const translationPrompt = `Translate the following text into ${targetLang}. Respond with ONLY the translated text and nothing else: "${text}"`;
        
        const backendUrl = "http://localhost:8080/api/gemini/ask"; 

        fetch(backendUrl, {
            method: 'POST',
            // CRITICAL: Matches the @RequestBody String prompt in your Spring Boot Controller
            headers: {
                'Content-Type': 'text/plain', 
            },
            body: translationPrompt 
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            // Your API returns a raw String, so we use .text()
            return response.text();
        })
        .then(translatedText => {
            // Send the final result back to the popup.js script
            sendResponse({ status: "success", translation: translatedText.trim() });
        })
        .catch(error => {
            console.error('Translation API call failed:', error);
            sendResponse({ status: "error", message: `Translation failed: ${error.message}` });
        });

        // Must return true for an asynchronous response
        return true; 
    }
});