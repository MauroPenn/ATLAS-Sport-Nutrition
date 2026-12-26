# ATLAS — Sport & Nutrition

Version de référence : **V1.9**, interface validée. Cette version sépare le code et les médias, sans ajout fonctionnel.

## Démarrer
Ouvrir `index.html` dans un navigateur moderne, en gardant les dossiers à leurs emplacements. Pour publier sur GitHub Pages : Settings → Pages → Deploy from a branch → main → / (root) → Save. À faire après l'ajout des fichiers.

## Organisation
- `index.html` : structure de la page, introduction et écrans.
- `styles/` : styles de base, accueil et univers musculation.
- `js/` : logique du profil, de la navigation, de l'introduction et du coach.
- `data/catalogues.js` : options du questionnaire et configuration des univers.
- `assets/` : images, polices et sons. Les médias utilisés sont ceux de la V1.9.
- `tests/test_hub.cjs` : contrôle automatisé de la logique (profil fictif, navigation, musculation, import de profil et réinitialisation). Lancer `node tests/test_hub.cjs` avec Node.js. Ne remplace pas un essai dans le navigateur.

## Données et prochaines étapes
Le profil reste stocké sur l'appareil (localStorage). Exporter un profil depuis un ancien emplacement puis l'importer sur le nouvel emplacement si nécessaire ; ne jamais déposer un profil personnel sur GitHub. Pas encore de synchronisation, de moteur IA connecté ou de bibliothèque complète d'exercices et recettes. Les futurs catalogues et médias seront ajoutés à part.

Aucune clé API ni donnée de profil personnelle ne doit être publiée. Un dépôt public expose le code et les médias, notamment l'audio de présentation du coach. Vérifier les droits de diffusion des médias avant publication. La voix du coach a été produite avec ElevenLabs (Guillaume).
