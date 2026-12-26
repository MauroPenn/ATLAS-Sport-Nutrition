// Données de configuration ATLAS — sans données personnelles.
// Futurs catalogues d’exercices et recettes : fichiers dédiés.

const ATLAS_OPTIONS={
 goals:[
 ['muscle','Développer ma musculature','Prise ou maintien musculaire','↗'],
 ['fat','Réduire ma masse graisseuse','Composition corporelle','◎'],
 ['strength','Gagner en force','Progression des charges','↑'],
 ['endurance','Améliorer mon endurance','Capacité cardio et effort','♡'],
 ['mobility','Gagner en mobilité','Souplesse et aisance','↔'],
 ['health','Entretenir ma forme','Bien-être et régularité','+']],
 level:[['beginner','Débutant','Je démarre ou je reprends','1'],['intermediate','Intermédiaire','Je m’entraîne régulièrement','2'],['advanced','Confirmé','Je maîtrise les mouvements','3']],
 place:[['home','À la maison','Mon propre matériel','⌂'],['gym','En salle','Accès aux équipements','▥'],['both','Les deux','Je veux pouvoir choisir','↔']],
 equipment:[['bodyweight','Poids du corps','','•'],['dumbbells','Haltères','','↔'],['bench','Banc de musculation','Banc plat ou standard','—'],['inclinebench','Banc inclinable','Banc réglable','↗'],['machines','Autres machines guidées','Machines de musculation non précisées','▥'],['bicepsmachine','Machine guidée à biceps','','▥'],['preacherbench','Pupitre à biceps (Scott)','','—'],['cable','Poulies / station multifonction','','▤'],['barbell','Barre droite et disques','','═'],['ezbar','Barre EZ et disques','','═'],['bands','Élastiques','','~'],['kettlebell','Kettlebell','','●'],['mat','Tapis de sol','','▱'],['pullup','Barre de traction','','⊤'],['treadmill','Tapis de course','','↗'],['exercisebike','Vélo d’appartement','','♡'],['rower','Rameur','','↔'],['elliptical','Vélo elliptique','','♡'],['cardio','Autre appareil cardio / à préciser','','♡']],
 restrictions:[['none','Aucune limitation connue','','✓'],['back','Dos / lombaires','',''],['knee','Genoux','',''],['shoulder','Épaules','',''],['ankle','Chevilles','',''],['wrist','Poignets / coudes','',''],['other','Autre limitation','',''],['private','Je préfère ne pas préciser','','']],
 activities:[['weights','Musculation','',''],['stretch','Étirements','',''],['pilates','Pilates / mobilité','',''],['run','Course à pied (extérieur / tapis)','',''],['bike','Vélo (extérieur / appartement)','',''],['walk','Marche (extérieur / tapis)','',''],['cardio','Autre cardio / à préciser','','']],
 sex:[['','Ne pas préciser'],['female','Femme'],['male','Homme'],['other','Autre / préfère ne pas préciser']],
 nutrition:[['yes','Oui, je veux un volet nutrition'],['later','Plus tard'],['no','Non, sport uniquement']]
};

const ATLAS_MODULES=[
 {id:'musculation',name:'Musculation',sub:'Exercices et séances',description:'Entraîner chaque groupe musculaire avec le matériel dont tu disposes.',art:'tile-musculation',items:['Pectoraux','Dos','Épaules','Biceps','Triceps','Jambes','Abdominaux'],future:'Bibliothèque de mouvements illustrés, variantes par équipement et séances personnalisées.'},
 {id:'cardio',name:'Cardio & sports',sub:'Course, vélo, marche…',description:'Retrouve les activités cardio à la maison comme en extérieur.',art:'tile-cardio',items:['Course à pied','Vélo & vélo d’appartement','Marche','Rameur','VTT','Autres sports'],future:'Suivi des activités, durée, distance et intensité, selon le matériel et les besoins.'},
 {id:'stretch',name:'Étirements',sub:'Souplesse et récupération',description:'Un espace pour les étirements ciblés et la récupération.',art:'tile-stretch',items:['Nuque & cervicales','Épaules & bras','Dos & thorax','Hanches','Jambes','Corps entier'],future:'Séquences illustrées classées par zones du corps et routines.'},
 {id:'pilates',name:'Pilates & mobilité',sub:'Stabilité et mouvement',description:'Un univers dédié au contrôle du mouvement, à la mobilité et aux exercices au sol.',art:'tile-pilates',items:['Mobilité du corps entier','Stabilité','Pilates au sol','Respiration & contrôle','Routines douces'],future:'Bibliothèque de mouvements et routines adaptables à ton profil.'},
 {id:'nutrition',name:'Nutrition',sub:'Recettes et menus',description:'Cuisine avec le chef ATLAS et organise tes repas selon tes préférences.',art:'nutrition-art',items:['Bibliothèque de recettes','Menus de la semaine','Remplacement des repas','Portions & restes','Liste de courses'],future:'Le volet nutrition est développé séparément : recettes, planification et courses seront intégrées à ce portail.'},
 {id:'history',name:'Mon suivi',sub:'Historique et progression',description:'Retrouve ta future vue globale des activités enregistrées et de ta progression.',art:'history-art',items:['Historique des séances','Activités cardio','Progression des exercices','Suivi de la régularité'],future:'Aucune donnée d’activité n’est enregistrée dans cette version. Le suivi sera connecté lors de l’intégration des modules.'}
];

const ATLAS_HUBS={
 musculation:{
   id:'musculation',label:'Musculation',description:'Entraîne-toi à ton rythme, avec les exercices et le matériel qui te correspondent.',
   heading:'Tes entraînements',
   cards:[
     {id:'muscu-library',title:'Bibliothèque d’exercices',summary:'Groupes musculaires et variantes par matériel',art:'hub-photo-library',primary:true,coming:false,detail:'Les groupes musculaires sont accessibles. Les fiches illustrées seront ajoutées progressivement.'},
     {id:'muscu-create',title:'Créer une séance',summary:'Construis ton entraînement',art:'hub-photo-create',coming:true,detail:'Le créateur permettra de composer une séance de musculation, un circuit ou un HIIT à partir des exercices validés. Il sera ajouté après la bibliothèque.'},
     {id:'muscu-saved',title:'Mes séances',summary:'Retrouve tes entraînements enregistrés',art:'hub-photo-saved',coming:true,detail:'Tu retrouveras ici tes séances personnalisées une fois le créateur relié. Aucune séance n’est encore enregistrée dans cette version.'},
     {id:'programme',title:'Mon programme',summary:'Ton parcours selon tes objectifs',art:'coach',coming:false}
   ]
 }
};
