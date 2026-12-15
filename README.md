# À Vos Bibles — GitHub Pages + Supabase

## Publication
Le site est servi par GitHub Pages depuis la branche `main` à la racine du dépôt.

## Services connectés
- Supabase Project URL : `https://lxpgetumowkvlmiexxqz.supabase.co`
- Le fichier `js/supabase-config.js` utilise la clé publique `sb_publishable` fournie pour le navigateur. Ne jamais y mettre une clé `sb_secret` ou `service_role`.
- QR code permanent : `/mobile/?event=avb-live&name=À%20Vos%20Bible`.

## Questions en direct
Les participants envoient les questions vers `public.event_questions`. Le site principal charge les questions puis s'abonne à Supabase Realtime pour afficher chaque nouvelle question automatiquement.

## Photos
La page mobile compresse chaque image en JPEG (maximum 1920 px sur le côté long) avant l'envoi au bucket privé `event-photos` (10 Mo maximum par fichier). Chaque envoi crée une ligne en attente dans `public.event_photos` avec `approved=false`.
L'organisateur valide une photo dans Supabase → Table Editor → `event_photos` en modifiant `approved` à `true`. La galerie principale ne lit que les photos approuvées et utilise des URL signées temporaires.

## Dépannage
- Si les questions ne remontent pas, vérifier les policies RLS de `event_questions` et que la table est dans la publication `supabase_realtime`.
- Si l'envoi photo échoue, vérifier Storage → Policies, le bucket privé `event-photos`, la limite 10 Mo et les types JPEG/PNG/WebP.
- Après un changement GitHub, attendre la fin du déploiement GitHub Pages puis faire un rechargement forcé du navigateur.
