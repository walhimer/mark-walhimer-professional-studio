# Mark Walhimer Professional Studio

A clean template for generative‑art projects with:

- **Separate `template/`** for core HTML / p5.js code.
- **`assets/`** directory where each artwork style lives in its own sub‑folder.
- **GitHub Actions workflow** that builds the site for any `*-art` branch and publishes it to GitHub Pages.
- **Git LFS** enabled for large image/video assets.

## How to use
1. Clone the repo.
2. Edit `template/` if you need to change the base sketch.
3. Add artwork files under `assets/<style>/`.
4. Commit, push, and GitHub Actions will automatically deploy the branch.

## Demo branch
The repo includes a demo `landscape-art` branch with a placeholder asset.
