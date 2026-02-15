# Twitter RGB Customizer 🎨

![Preview](example.png)

A Chrome extension for deep visual customization of X (formerly Twitter). It allows you to override the colors of any UI element on the fly without reloading the page.

## ⚙️ Under the Hood

The extension doesn't rely on dynamically generated and fragile React classes. 
Instead, it uses a robust architecture: a Content Script injects a dynamic `<style>` tag directly into the `<head>`, overriding Twitter's global CSS variables and targeting stable attributes. The state (selected colors) is synced via `chrome.storage` and instantly applied to the DOM using the Chrome Message Passing API.

## 🚀 Features

The UI supports two operating modes depending on how granular you want your control to be.

### 1. Minimalist Mode (Auto-generation)
Set the base, and the algorithm handles the rest:
* **Primary Color** → Automatically generates 10 additional shades for backgrounds and containers.
* **Accent Color** → Applied to links, active buttons, and badges.
* **Text** → The primary typography color.

### 2. Custom Mode (Full Control)
Access to 10 independent parameters via a Color Picker or manual HEX input:
* Backgrounds (page, posts, sidebar)
* Typography (primary text, secondary text, links)
* UI Elements (buttons, hover states, borders, input fields, modals)

## 🎯 Element Coverage

The extension recolors **100%** of the critical interface:
* Feed (posts, cards, trending, who to follow)
* Navigation (sidebar, top bar, dropdown menus, tabs)
* Interactive (input fields, modals, tooltips, hover effects)
* Utility (notifications, DMs/messages, profiles, scrollbar, loaders)

## 🛠 Installation (Developer Mode)

While the extension is not yet published in the Chrome Web Store, you can install it locally from the source code:

1. Download this repository (`Code` -> `Download ZIP`) and unzip the archive.
2. Open your browser (Chrome, Edge, Brave) and navigate to `chrome://extensions/`.
3. Toggle on **Developer mode** in the top right corner.
4. Click the **Load unpacked** button.
5. Select the unzipped folder.
6. Done! Pin the extension icon to your toolbar for quick access.

## 💡 Usage

1. Open `twitter.com` or `x.com`.
2. Click the extension icon.
3. Choose your mode (Minimal or Custom).
4. Adjust the colors and click **Apply**. The colors will update instantly.
5. To revert to the standard dark theme, click **Reset to Default**.

## 📄 License

This project is licensed under the [MIT License](LICENSE). You are free to use, study, and modify the code.