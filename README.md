# À Vos Bible — GitHub Pages + questions en direct

## Déploiement
1. Décompresser le ZIP.
2. Envoyer **le contenu** du dossier `a-vos-bible` à la racine du dépôt GitHub.
3. GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## QR code participant
Le QR code permanent est intégré au site. Il ouvre directement `mobile/?event=avb-live&name=À%20Vos%20Bible`. Il n'est pas nécessaire de générer un QR séparément.

## Activer l'affichage des questions entre téléphones et site principal
Sans configuration Supabase, les questions ne peuvent pas traverser les appareils : GitHub Pages ne fournit pas de base de données. Le mur de questions est présent sur la page d'accueil, mais le mode temps réel nécessite les étapes suivantes.

1. Dans Supabase, ouvre **SQL Editor**.
2. Copie-colle le contenu de `supabase-questions.sql` et exécute-le.
3. Dans Supabase → Project Settings → API, copie l'URL du projet et la clé publique **anon/publishable**.
4. Colle-les dans `js/supabase-config.js` :
   - `url: "https://....supabase.co"`
   - `anonKey: "eyJ..."` (clé publique uniquement)
5. Enregistre et pousse les changements sur GitHub.

La page mobile envoie alors les questions à `event_questions`. Le site principal les lit et s'abonne à Realtime : les nouvelles questions apparaissent automatiquement dans « Questions des participants ».

**Important :** cette configuration autorise la lecture publique des questions de l'événement `avb-live` pour que le mur du site puisse les afficher sans connexion organisateur. Ne demande pas aux participants d'écrire des informations personnelles. Pour une version avec questions privées et modération organisateur, il faudra ajouter une authentification organisateur et des politiques RLS dédiées.

## Photos
La page mobile contient l'interface d'envoi de photos. L'affichage partagé des photos demande en plus un bucket Storage `event-photos` et une table `event_photos` avec politiques RLS. Les photos ne sont pas projetées automatiquement par la configuration questions seule.
