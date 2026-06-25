# Publication du site HR AI

Ce site est une application statique HTML/CSS/JS. Pour le publier en ligne, utilisez l'une des options suivantes :

## Option 1 : GitHub Pages

1. Créez un nouveau dépôt GitHub.
2. Ajoutez ce dossier comme dépôt local :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<votre-utilisateur>/<votre-repo>.git
   git push -u origin main
   ```
3. Activez GitHub Pages dans les paramètres du dépôt (branche `main`, dossier `/`).

Le workflow `.github/workflows/pages.yml` est déjà préparé pour déployer automatiquement.

## Option 2 : Netlify / Cloudflare Pages

- Créez un nouveau site sur Netlify ou Cloudflare Pages.
- Sélectionnez ce dépôt ou téléversez simplement les fichiers statiques.
- Le dossier racine contient `index.html`, `style.css`, et `app.js`.

## Option 3 : Hébergement local de test

1. Ouvrez un terminal dans le dossier du projet.
2. Lancez un serveur local simple :
   ```bash
   python -m http.server 8000
   ```
3. Ouvrez `http://localhost:8000` dans votre navigateur.

---

Le site est prêt à être publié. Si vous me donnez l’URL du dépôt GitHub, je peux vous aider à finaliser le push et l’activation de GitHub Pages.