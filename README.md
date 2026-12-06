# Nguyễn Quang Thành — Personal Portfolio

Self-contained static portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript (zero external CDN dependencies).

## Live Deployments (Single-Push Dual Auto-Deploy)

- **GitHub Pages:** https://quang1409thanh.github.io/
- **Cloudflare Workers Static Assets:** https://nguyen-quang-thanh-profile.thanhaxt342.workers.dev/

Every push to `main` automatically deploys to both GitHub Pages (`pages-build-deployment`) and Cloudflare Workers Builds (`npx wrangler deploy`).

## Tiếng Việt (Tóm tắt)

Trang hồ sơ cá nhân của **Nguyễn Quang Thành (Thanh Nguyen Quang)** — Kỹ sư Phần mềm chuyên về **AI Agents, MLOps, Tự động hóa Kiểm thử Đơn vị C/C++ (UT)** và **Kiểm thử Hệ thống Automotive IVI/CAN** tại **FPT Software**.

- Không phụ thuộc thư viện/CDN ngoài (chạy offline và tương thích CSP nghiêm ngặt).
- Hỗ trợ chuyển đổi song ngữ tức thì **EN / VI** và chế độ **Dark / Light** (lưu trong `localStorage`).
- Bảng điều khiển tương tác **AI Agent Live Telemetry Console**, **Command Palette (`Ctrl+K` / `⌘K`)**, lọc kỹ năng/dự án, modal chi tiết dự án và hỗ trợ in CV (`@media print`).

## Structure

- `index.html` — Main semantic HTML5 portfolio page
- `styles.css` — Cyber-editorial dark/light design tokens, animations, responsive layout & `@media print` CV stylesheet
- `app.js` — Interactive telemetry console, EN/VI i18n, theme switcher, DPR-scaled hero `<canvas>`, filters, modal, command palette, copy-to-clipboard toast
- `404.html` — Custom styled 404 fallback page
- `assets/avatar.jpg` — Portrait asset
- `.nojekyll` — Disables Jekyll processing on GitHub Pages
- `wrangler.jsonc` & `.assetsignore` — Cloudflare Workers Static Assets configuration

## Local Preview

Run any static HTTP server inside `portfolio-site/`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

### GitHub Pages
1. Push the contents of `portfolio-site/` to your repository (or configure GitHub Pages / Actions artifact root to deploy `portfolio-site/`).
2. Keep `.nojekyll` in the published root so static files serve directly.

### Cloudflare Workers Static Assets
Deploy directly from inside `portfolio-site/`:

```bash
npx wrangler deploy
```

Or with Cloudflare CLI (`cf`):

```bash
cf deploy
```
