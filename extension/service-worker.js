chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "extract_current") {

        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (!tabs || !tabs.length) return;

            chrome.tabs.sendMessage(tabs[0].id, {
                action: "start_extraction"
            });
        });

    }

    if (request.action === "extracted_data") {

        chrome.storage.local.get(["salesforce_data"], (result) => {

            const data = result.salesforce_data || {};

            const updated = {
                ...data,
                lastSync: Date.now(),
                latest: request.payload
            };

            chrome.storage.local.set({ salesforce_data: updated });

        });

    }

});

