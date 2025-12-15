# Deployment Guide: Project Ascender

This guide details how to deploy the **Project Ascender** production build.

## 1. Local Production Preview
Before pushing to a remote server, verify the production build locally.

```bash
# In the project-ascender directory
npm run build
npm run preview
```
This will start a local server at `http://localhost:4173` serving the optimized `dist/` folder.

## 2. Static Hosting Providers

### Option A: Netlify (Recommended)
1. Drag and drop the `dist` folder into the Netlify Drop interface.
2. **Or** connect your Git repository:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`

### Option B: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory.
3. Use default settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Option C: GitHub Pages
1. Update `vite.config.js` to set the base path to your repo name:
   ```js
   export default defineConfig({
     base: '/repository-name/',
     plugins: [react()],
   })
   ```
2. Run `npm run build`.
3. Push the content of `dist` to a `gh-pages` branch.

## 3. SEO Verification
After deployment, ensure your meta tags are correctly parsed by using the [Google Rich Results Test](https://search.google.com/test/rich-results) or [Twitter Card Validator](https://cards-dev.twitter.com/validator).
