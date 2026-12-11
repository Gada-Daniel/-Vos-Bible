# À Vos Bible

Site statique compatible avec **GitHub Pages**. Les six jeux d'origine sont conservés. Le projet utilise les fichiers GSAP déjà fournis.

## Mise en ligne sur GitHub Pages

1. Décompresser l'archive.
2. Ouvrir le dépôt GitHub du site.
3. Ajouter le contenu du dossier `a-vos-bible` à la racine du dépôt (le fichier `index.html` doit être à la racine, pas dans un sous-dossier supplémentaire).
4. Aller dans **Settings → Pages**.
5. Dans **Build and deployment**, choisir **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
6. Attendre la publication GitHub Pages et ouvrir l'adresse affichée dans Settings → Pages.

## Contenu

- `index.html` : accueil et interface de projection.
- `assets/affiche-officielle.jpg` : affiche À Vos Bibles fournie, conservée sans retouche.
- `assets/logo-epbomi.png` : emblème EPBOMI extrait de l'image fournie.
- `js/script.js` : six jeux, navigation, chrono, scores et mode concours.
- `js/events.js` : création d'un lien d'événement et QR code.
- `mobile/` : page participant mobile et formulaire de question.

## Important – synchronisation des questions

La page mobile fonctionne sur GitHub Pages sans serveur. Dans cette version, les questions sont stockées localement dans le navigateur qui les envoie. Elles **ne sont donc pas encore synchronisées entre les téléphones et l'écran organisateur**. Pour une réception réellement en direct, il faut connecter un projet Supabase et mettre en place les tables, les règles RLS et l'écoute Realtime. Ne jamais placer une clé `service_role` dans le code public. Le site ne prétend pas activer cette synchronisation tant que cette configuration n'est pas faite.

Le QR code est rendu par le service externe `api.qrserver.com`, donc une connexion Internet est nécessaire à sa génération.
