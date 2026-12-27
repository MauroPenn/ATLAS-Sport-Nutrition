// Modèle de fiche réutilisable : chaque fiche est liée au groupe et à l'ID stable.
// Une fiche n'est publiée dans ce catalogue qu'après préparation de son contenu.
const ATLAS_EXERCISE_SHEETS=Object.freeze({
 'biceps/curl-marteau':{
  summary:'Flexion simultanée des coudes en prise neutre.',
  muscles:['Biceps brachial','Brachial','Brachio-radial'],
  movement:'Isolation des fléchisseurs du coude',
  demonstration:{
   type:'video/mp4',
   src:'biceps-curl-marteau-v7-corrige.mp4',
   poster:'biceps-curl-marteau-v7-corrige-poster.jpg',
   width:1440,height:1040,
   label:'Curl marteau : démonstration en sept positions, de face et de profil.'
  },
  steps:[
   {title:'Position de départ',text:'Debout, pieds stables, un haltère dans chaque main. Bras près du buste et paumes tournées l’une vers l’autre.'},
   {title:'Montée',text:'Fléchis les coudes en expirant. Monte les haltères sans avancer les coudes et sans tourner les poignets.'},
   {title:'Contraction',text:'Arrête la montée à une hauteur confortable, en gardant les épaules basses et le buste fixe.'},
   {title:'Descente contrôlée',text:'Inspire et abaisse lentement les haltères vers la position initiale, sans laisser tomber la charge.'}
  ],
  errors:['Donner de l’élan avec le dos.','Faire avancer les coudes ou hausser les épaules.','Casser les poignets ou accélérer la descente.'],
  tip:'Choisis une charge que tu peux contrôler et une amplitude confortable. Ne force pas un mouvement douloureux.',
  example:{sets:'3',reps:'8–12',rest:'60 s',tempo:'Contrôlé'},
  source:{name:'American Council on Exercise (ACE)',url:'https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/'}
 }
});
