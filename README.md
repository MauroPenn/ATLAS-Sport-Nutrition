# ATLAS — Sport & Nutrition

Version de référence : **V1.10.2 — bibliothèque Biceps et filtre par matériel**, intégrée à la V1.10.1.

Bandeaux Accueil et Mon programme : photographie panoramique unique, texte HTML en surimpression et aucun effet de fusion. Titres du coach et de toutes les pages : suppression du contour de focus parasite sur les titres ciblés par la navigation ; les boutons et autres contrôles gardent leur focus visible.

Musculation → Bibliothèque d’exercices : sept groupes historiques (Pectoraux, Dos, Épaules, Biceps, Triceps, Jambes, Abdominaux), chacun avec une photo unique et le libellé superposé. Les cartes ouvrent une page de groupe. Biceps : photo entière à gauche et bandeaux cliquables sans vignette à droite. Les 10 exercices historiques sont préservés, complétés par 18 variantes pour les élastiques, le banc inclinable, les barres droite/EZ, les poulies, la machine à biceps, le pupitre Scott et la barre de traction (28 fiches nominatives au total). Sur petit écran, la liste passe sous la photo.

Par défaut, « Mon matériel » ne montre que les exercices dont tous les équipements sportifs requis sont renseignés dans le profil. « Tous les exercices » permet de consulter le catalogue complet, sans modifier le profil. Le compteur reflète le nombre de bandeaux affichés. Les sièges stables sont des accessoires domestiques et ne sont pas filtrés. Une barre de traction reste requise pour les tractions ; le banc inclinable est associé aux haltères ; la machine guidée à biceps doit être renseignée spécifiquement (la catégorie générale de machines ne suffit pas). Les accessoires précis des poulies et les conditions réelles d'usage restent à vérifier à la lecture des fiches.

Chaque bandeau ouvre une fiche portant le nom, le matériel nécessaire et l'indication de compatibilité, avec un retour aux biceps. Les démonstrations et les consignes techniques restent à compléter. Les autres groupes restent inchangés. Le profil existant est conservé ; de nouveaux choix sont proposés dans Environnement (barre EZ, pupitre Scott et machine à biceps).

## Démarrer
Ouvrir `index.html` dans un navigateur moderne, en conservant les fichiers au même niveau. Pour publier sur GitHub Pages : Settings → Pages → Deploy from a branch → main → / (root) → Save. À faire après l'ajout des fichiers.

## Organisation
Tous les fichiers sont à la racine du dépôt pour rester compatibles avec le dépôt manuel par glisser-déposer. Les styles, le code, la configuration et les médias restent séparés.
- `index.html` : structure de la page, introduction et écrans.
- `base.css`, `app.css`, `hub.css` : styles de base, accueil et univers musculation.
- `app.js`, `intro.js`, `coach.js` : logique du profil, de la navigation, de l'introduction et du coach.
- `catalogues.js` : options du questionnaire et configuration des univers.
- `muscles.js` : identifiants stables, noms et images des groupes ; `muscles.css` : grille et page de groupe. Les futurs exercices seront reliés à leur identifiant de groupe.
- `exercices.js` : catalogue indépendant (ID, groupe, nom, matériel requis et matériel détaillé), prêt à accueillir les autres groupes et les illustrations.
- Médias `*.webp`, `*.jpg`, `*.woff`, `*.mp3` : images, polices et sons. Les médias déjà présents sont conservés ; aucun nouveau média dans cette version.
- `test_hub.cjs` : contrôle automatisé de la logique (profil fictif, navigation, 28 bandeaux Biceps, fiches, filtre par matériel, combinaisons d’équipements et cas sans résultats, musculation, import de profil et réinitialisation). Lancer `node test_hub.cjs` avec Node.js. Ne remplace pas un essai dans le navigateur.

## Données et prochaines étapes
Le profil reste stocké sur l'appareil (localStorage). Exporter un profil depuis un ancien emplacement puis l'importer sur le nouvel emplacement si nécessaire ; ne jamais déposer un profil personnel sur GitHub. Pas encore de synchronisation, de moteur IA connecté ou de bibliothèque complète d'exercices et recettes. Les futurs catalogues et médias seront ajoutés à part.

Aucune clé API ni donnée de profil personnelle ne doit être publiée. Un dépôt public expose le code et les médias, notamment l'audio de présentation du coach. Vérifier les droits de diffusion des médias avant publication. La voix du coach a été produite avec ElevenLabs (Guillaume).
