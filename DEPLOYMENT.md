# GitHub Pages deployment

The portfolio is configured for the user site `https://satyam-y21.github.io/`. Vite's `base: '/'` setting in `vite.config.js` matches that domain.

## Create and connect the repository

1. On GitHub, create an empty repository named `satyam-y21.github.io` under the `satyam-y21` account. Do not initialize it with a README, license, or `.gitignore` because those files already exist here.
2. From this project directory, initialize Git and push the project to the repository's `main` branch:

   ```sh
   git init -b main
   git add .
   git commit -m "Build portfolio site"
   git remote add origin https://github.com/satyam-y21/satyam-y21.github.io.git
   git push -u origin main
   ```

   If Git asks for your author identity, configure `user.name` and `user.email` first.
3. In the repository, open **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**.

## Deploy the site

After the repository is connected and Pages is configured, start the workflow manually from **Actions > Deploy portfolio to GitHub Pages > Run workflow**, selecting the `main` branch. It installs the locked npm dependencies, builds `dist`, and deploys that artifact. GitHub will display the deployed site URL in the workflow run and Pages settings.
