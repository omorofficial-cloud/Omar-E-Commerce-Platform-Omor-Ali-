# Omar E-Commerce Platform

A sophisticated, multi-vendor, and reseller-enabled e-commerce ecosystem tailored for the Bangladeshi market.

## 🚀 Getting Started Locally

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173` in your browser.

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```
The output will be in the `dist` folder.

## 🌐 Deploy on Vercel

1.  Push this repository to **GitHub**.
2.  Log in to [Vercel](https://vercel.com).
3.  Click **"Add New Project"** and select your repository.
4.  Vercel will automatically detect the **Vite** framework.
    *   **Build Command**: `npm run build` or `vite build`
    *   **Output Directory**: `dist`
5.  Click **Deploy**.

The `vercel.json` file included in this project handles routing rewrites to ensure the Single Page Application (SPA) works correctly after deployment.
