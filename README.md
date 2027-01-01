# ATLAS — Sport & Nutrition

Version de référence : **V1.10.9 — introduction Orage Titan**, sur la V1.10.7 validée (fiche pilote Curl marteau, six positions contrôlées).

Introduction : deux éclairs ramifiés traversent le ciel, avec un masque d’occlusion derrière le Titan et le globe, synchronisés sur le temps de lecture du tonnerre existant (impacts à 0,78 s et 2,08 s). Visuel original, bandeau, durée de 6,42 s et fonctionnement audio conservés. Le mouvement réduit désactive les éclairs. Aucun flash plein écran, aucun nouveau média. Le fichier CSS dédié se nomme `intro-lightning.css`.

Bandeaux Accueil et Mon programme : photographie panoramique unique, texte HTML en surimpression et aucun effet de fusion. Titres du coach et de toutes les pages : suppression du contour de focus parasite sur les titres ciblés par la navigation ; les boutons et autres contrôles gardent leur focus visible.

Musculation → Bibliothèque d’exercices : sept groupes historiques (Pectoraux, Dos, Épaules, Biceps, Triceps, Jambes, Abdominaux), chacun avec une photo unique et le libellé superposé. Les cartes ouvrent une page de groupe. Biceps : photo entière à gauche et bandeaux cliquables sans vignette à droite. Les 10 exercices historiques sont préservés, complétés par 18 variantes pour les élastiques, le banc inclinable, les barres droite/EZ, les poulies, la machine à biceps, le pupitre Scott et la barre de traction (28 fiches nominatives au total). Sur petit écran, la liste passe sous la photo.

Par défaut, « Mon matériel » ne montre que les exercices dont tous les équipements sportifs requis sont renseignés dans le profil. « Tous les exercices » permet de consulter le catalogue complet, sans modifier le profil. Le compteur reflète le nombre de bandeaux affichés. Les sièges stables sont des accessoires domestiques et ne sont pas filtrés. Une barre de traction reste requise pour les tractions ; le banc inclinable est associé aux haltères ; la machine guidée à biceps doit être renseignée spécifiquement (la catégorie générale de machines ne suffit pas). Les accessoires précis des poulies et les conditions réelles d'usage restent à vérifier à la lecture des fiches.

Chaque bandeau ouvre une fiche portant le nom, le matériel nécessaire et l'indication de compatibilité, avec un retour aux biceps. Le Curl marteau présente le modèle pilote : démonstration ATLAS en six poses distinctes (face/profil), lues dans les deux sens, lecture muette en boucle avec commandes natives, poster, matériel, muscles, quatre étapes, erreurs, conseil du coach et exemple de paramètres de séance (non personnalisé). La lecture automatique est désactivée si le système demande une réduction des animations. En écran étroit, la fiche passe en une colonne. La technique a été vérifiée sur le guide ACE : https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/ ; illustration issue du projet ATLAS, retravaillée sur six positions sélectionnées et contrôlées visuellement à l’aide de repères verticaux constants sur la vue de face. Les 27 autres fiches restent des fiches nominatives en attendant la validation du modèle. Les autres groupes restent inchangés. Le profil existant est conservé ; de nouveaux choix sont proposés dans Environnement (barre EZ, pupitre Scott et machine à biceps).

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
- `fiches.js` : contenu des fiches complètes, indexé par groupe/ID, indépendant du catalogue et du rendu.
- Médias `*.webp`, `*.jpg`, `*.woff`, `*.mp3` : images, polices et sons. Les médias déjà présents sont conservés ; la vidéo du Curl marteau et son image fixe initiale sont ajoutées.
- `test_hub.cjs` : contrôle automatisé de la logique (profil fictif, navigation, 28 bandeaux Biceps, fiche pilote, média et contenu de la fiche, filtre par matériel, combinaisons d’équipements et cas sans résultats, musculation, import de profil et réinitialisation). Lancer `node test_hub.cjs` avec Node.js. Ne remplace pas un essai dans le navigateur.

## Données et prochaines étapes
Le profil reste stocké sur l'appareil (localStorage). Exporter un profil depuis un ancien emplacement puis l'importer sur le nouvel emplacement si nécessaire ; ne jamais déposer un profil personnel sur GitHub. Pas encore de synchronisation, de moteur IA connecté ou de bibliothèque complète d'exercices et recettes. Les futurs catalogues et médias seront ajoutés à part.

Aucune clé API ni donnée de profil personnelle ne doit être publiée. Un dépôt public expose le code et les médias, notamment l'audio de présentation du coach. Vérifier les droits de diffusion des médias avant publication. La voix du coach a été produite avec ElevenLabs (Guillaume).

## Règle de contrôle technique des animations ATLAS
La fidélité du mouvement prime sur la quantité de poses. Avant de réaliser une animation :
1. Définir les phases du mouvement, les articulations qui bougent, celles qui restent stables, la prise et la trajectoire propres à l'exercice.
2. Comparer les poses successives de face et de profil avec des repères fixes adaptés à l'exercice. Pour le curl marteau strict, contrôler l'axe de chaque avant-bras par rapport à son propre coude : pas de resserrement vers l'abdomen puis de retour latéral, ni de rotation du poignet.
3. Écarter toute pose dont la trajectoire, la prise ou l'anatomie est incohérente, même si sa qualité visuelle est bonne. Ajouter des poses uniquement si elles correspondent à une phase réelle du mouvement.
4. Lire l'animation entière dans les deux sens et valider à l'œil avec les repères avant de publier. Les images générées peuvent présenter de petites variations ; ce contrôle est visuel, pas une mesure biomécanique instrumentée.
5. Conserver un personnage lisible et des médias optimisés ; ne pas précharger toutes les animations.

