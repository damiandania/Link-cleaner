# Link Cleaner 🔗✨

A modern, sleek, and minimalist web tool to clean tracking and redirect parameters from URLs, specifically designed for **Microsoft SafeLinks** and **Google Redirects**.

![Link Cleaner Logo](logo.png)

## 🚀 Features

- **Clean Microsoft SafeLinks**: Automatically extracts the original destination from `safelinks.protection.outlook.com` URLs.
- **Clean Google Redirects**: Extracts real destination URLs from `google.com/url?q=...` links.
- **Custom Domain Replacement**: Automatically swap domains (e.g., from `myapp.vercel.app` to `localhost:3000`) for easier local development testing.
- **Glassmorphism UI**: Beautiful, responsive design with smooth animations and dark mode.
- **One-Click Actions**: Quickly "Clean and View" or "Clean and Redirect".
- **Zero Dependencies**: Pure HTML, CSS (Vanilla), and JavaScript. Uses Lucide for sharp icons.

## 🛠️ How to Use

1. **Open Link Cleaner**: Just open `index.html` in your favorite browser.
2. **Paste Link**: Paste your SafeLink or Google redirect link into the text area.
3. **Set Domain (Optional)**: If you want to redirect to a local environment, type your domain (e.g., `localhost:3000`).
4. **Choose Action**:
   - Click **Clean and View URL** to see the result and copy it to your clipboard.
   - Click **Go to URL** to jump directly to the cleaned destination.

## 💻 Tech Stack

- **HTML5**: Semantic structure.
- **CSS3**: Modern glassmorphism design with gradients and animations.
- **JavaScript (ES6)**: Real-time URL parsing and decoding.
- **Lucide Icons**: Professional vector icons.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

---
Made with ✨ by Antigravity
