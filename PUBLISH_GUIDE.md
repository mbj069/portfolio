
# How to Publish your Portfolio on GitHub

Since you have a GitHub account (`mbj069`), here are the steps to host this professional React portfolio:

## Option 1: Using GitHub Pages (Standard)

1.  **Initialize Git**: Open your terminal in the project folder.
    ```bash
    git init
    git add .
    git commit -m "Initial portfolio commit"
    ```

2.  **Create Repository**: Go to GitHub and create a new repository named `portfolio` or `nexus-tech`.

3.  **Link Remote**:
    ```bash
    git remote add origin https://github.com/mbj069/portfolio.git
    git branch -M main
    git push -u origin main
    ```

4.  **Deployment (Using Vercel/Netlify - Recommended for React)**:
    - Connect your GitHub repository to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
    - They automatically detect React and provide a high-speed URL.

## Option 2: Using GitHub Pages (Simple Static)

If you prefer to keep it simple with just GitHub Pages:
- Build your project (e.g., `npm run build`).
- Ensure your `index.html` is in the root or a folder named `docs`.
- In GitHub Settings > Pages, select the folder where your `index.html` lives.

### Features added in this version:
- **WhatsApp Integration**: Floating button and contact link to `+923214696040`.
- **GitHub Link**: Connected to your profile `mbj069`.
- **Modern Architecture**: Converted from plain HTML to a scalable React + TypeScript application.
- **Improved UX**: Added smooth scroll, mobile responsiveness, and floating action buttons.
