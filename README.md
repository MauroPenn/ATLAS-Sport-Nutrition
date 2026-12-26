# ATLAS — Sport & Nutrition

Version de référence : **V1.10.1 — liste des biceps**, intégrée à la V1.10 validée.

Bandeaux Accueil et Mon programme : photographie panoramique unique, texte HTML en surimpression et aucun effet de fusion. Titre du coach : contour de focus parasite supprimé.

Musculation → Bibliothèque d’exercices : sept groupes historiques (Pectoraux, Dos, Épaules, Biceps, Triceps, Jambes, Abdominaux), chacun avec une photo unique et le libellé superposé. Les cartes ouvrent une page de groupe. Biceps : photo entière à gauche et dix bandeaux cliquables à droite, avec uniquement les noms repris de l’ancienne application. Sur petit écran, la liste passe sous la photo. Chaque bandeau ouvre une fiche nominative avec un retour aux biceps ; les démonstrations et les fiches techniques ne sont pas encore intégrées. Les autres groupes restent inchangés.

## Démarrer
Ouvrir `index.html` dans un navigateur moderne, en conservant les fichiers au même niveau. Pour publier sur GitHub Pages : Settings → Pages → Deploy from a branch → main → / (root) → Save. À faire après l'ajout des fichiers.

## Organisation
Tous les fichiers sont à la racine du dépôt pour rester compatibles avec le dépôt manuel par glisser-déposer. Les styles, le code, la configuration et les médias restent séparés.
- `index.html` : structure de la page, introduction et écrans.
- `base.css`, `app.css`, `hub.css` : styles de base, accueil et univers musculation.
- `app.js`, `intro.js`, `coach.js` : logique du profil, de la navigation, de l'introduction et du coach.
- `catalogues.js` : options du questionnaire et configuration des univers.
- `muscles.js` : identifiants stables, noms et images des groupes ; `muscles.css` : grille et page de groupe. Les futurs exercices seront reliés à leur identifiant de groupe.
- `exercices.js` : catalogue indépendant (ID, groupe, nom), prêt à accueillir les autres groupes et les futures fiches.
- Médias `*.webp`, `*.jpg`, `*.woff`, `*.mp3` : images, polices et sons. Les médias déjà présents sont conservés ; aucun nouveau média dans cette version.
- `test_hub.cjs` : contrôle automatisé de la logique (profil fictif, navigation, dix bandeaux Biceps et leurs fiches, musculation, import de profil et réinitialisation). Lancer `node test_hub.cjs` avec Node.js. Ne remplace pas un essai dans le navigateur.

## Données et prochaines étapes
Le profil reste stocké sur l'appareil (localStorage). Exporter un profil depuis un ancien emplacement puis l'importer sur le nouvel emplacement si nécessaire ; ne jamais déposer un profil personnel sur GitHub. Pas encore de synchronisation, de moteur IA connecté ou de bibliothèque complète d'exercices et recettes. Les futurs catalogues et médias seront ajoutés à part.

Aucune clé API ni donnée de profil personnelle ne doit être publiée. Un dépôt public expose le code et les médias, notamment l'audio de présentation du coach. Vérifier les droits de diffusion des médias avant publication. La voix du coach a été produite avec ElevenLabs (Guillaume).
