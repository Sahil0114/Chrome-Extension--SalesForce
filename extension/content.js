function detectSalesforceObject() {
    const url = window.location.href;

    if (url.includes("/lightning/r/Lead/")) return "Lead";
    if (url.includes("/lightning/r/Opportunity/")) return "Opportunity";
    if (url.includes("/lightning/r/Account/")) return "Account";
    if (url.includes("/lightning/r/Contact/")) return "Contact";
    if (url.includes("/lightning/r/Task/")) return "Task";

    return "Unknown";
}

// Wait for Lightning DOM to finish rendering
function waitForElement(selector, timeout = 10000) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            observer.disconnect();
            reject("Timeout waiting for Salesforce DOM");
        }, timeout);

        const observer = new MutationObserver(() => {
            const el = document.querySelector(selector);
            if (el) {
                clearTimeout(timer);
                observer.disconnect();
                resolve(el);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    });
}

// Extract record name (works across objects)
function extractRecordName() {
    const nameEl = document.querySelector("records-record-layout lightning-formatted-text");
    return nameEl ? nameEl.innerText.trim() : "Not Found";
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "start_extraction") {

        console.log("Extraction triggered");

        const objectType = detectSalesforceObject();

        // Wait for Lightning layout container
        waitForElement("records-record-layout").then(() => {

            const recordName = extractRecordName();

            const payload = {
                objectType,
                name: recordName,
                url: window.location.href,
                timestamp: Date.now()
            };

            console.log("Extracted Payload:", payload);

            chrome.runtime.sendMessage({
                action: "extracted_data",
                payload
            });

        }).catch(err => {
            console.error("Salesforce DOM load failed:", err);
        });

    }

});
