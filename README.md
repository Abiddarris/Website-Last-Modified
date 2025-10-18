# 🕒 Last Modified Viewer

A simple Chrome extension that displays when a webpage was last modified — right from the context menu.

---

## ✨ Features

- 🖱️ **Right-Click Access** – Just right-click and select **“Last Modified”** to see the date and time the page was last updated.  
- 💡 **Easy to Close** – Click anywhere on the website to close the popup.  
- ⚡ **Manifest V3** – Built using the latest Chrome Extension standard.  
- ⚠️ **Limitations** – May not work correctly on dynamically generated sites or pages that don’t expose modification data.

---

## 🛠️ Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Abiddarris/Last-Modified-Viewer.git
   ```

2. Open Chrome and go to:

   ```
   chrome://extensions
   ```
3. Enable **Developer Mode** (top-right corner).
4. Click **Load unpacked** and select the project folder.

---

## 🚀 Usage

1. Open any webpage.
2. Right-click anywhere on the page.
3. Select **“Last Modified”** from the context menu.
4. A small popup will appear showing the date and time of the page’s last modification.
5. Click anywhere on the page to close the popup.

---

## ⚠️ Disclaimer

This extension reads the `document.lastModified` property from the website.

* Some websites **don’t update** this value when their content changes.
* Dynamic or single-page apps may show **inaccurate results**.

---

## 🧑‍💻 Author

Created by **Aabid Darris**
🌐 [github.com/Abiddarris](https://github.com/Abiddarris)

---

## 📄 License

This project is licensed under the **Apache 2.0 License** — see the [LICENSE](LICENSE) file for details.

---
