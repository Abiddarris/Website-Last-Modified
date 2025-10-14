chrome.contextMenus.create({
    id: "websiteLastModified",
    title: "Last Modified",
    contexts: ["all"],
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== "websiteLastModified") {
        return;
    }

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const existing = document.getElementById("last_modified_msg");
            if (existing) existing.remove();

            const p = document.createElement("div");
            p.id = "last_modified_msg";

            const element = document.createElement("element");
            element.textContent = "Last modified on " + document.lastModified;
            Object.assign(element.style, {
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                background: "rgba(255, 255, 255, 0.85)",
                color: "#222",
                padding: "16px 28px",
                zIndex: 99999,
                fontFamily: "sans-serif",
                fontSize: "16px",
                fontWeight: "500",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                textAlign: "center",
                maxWidth: "80%",
            });

            p.appendChild(element);
            Object.assign(p.style, {
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                background: "rgba(0, 0, 0, 0.2)",
                backdropFilter: "blur(4px)",
                webkitBackdropFilter: "blur(4px)",
                zIndex: 99998,
            });
            document.body.appendChild(p);

            const remove = () => {
                p.remove();
                document.removeEventListener("click", remove, true);
            };

            setTimeout(() => document.addEventListener("click", remove, true), 50);
        }
    });
});
