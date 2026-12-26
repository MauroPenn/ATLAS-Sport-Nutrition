// Bibliothèque ATLAS : chaque variante garde un identifiant stable.
// equipment : toutes les clés requises doivent être disponibles.
// Les sièges stables sont des accessoires domestiques ; les bancs spécifiques
// et matériels sportifs doivent être cochés dans le profil.
const ATLAS_EXERCISES=Object.freeze([
 {id:'curl-marteau',groupId:'biceps',name:'Curl marteau',equipment:['dumbbells'],gear:'Deux haltères'},
 {id:'curl-classique',groupId:'biceps',name:'Curl classique',equipment:['dumbbells'],gear:'Deux haltères'},
 {id:'curl-alterne',groupId:'biceps',name:'Curl alterné',equipment:['dumbbells'],gear:'Deux haltères'},
 {id:'curl-concentration',groupId:'biceps',name:'Curl concentration',equipment:['dumbbells'],gear:'Un haltère et un siège stable'},
 {id:'curl-zottman',groupId:'biceps',name:'Curl Zottman',equipment:['dumbbells'],gear:'Deux haltères'},
 {id:'curl-prise-inversee',groupId:'biceps',name:'Curl prise inversée',equipment:['dumbbells'],gear:'Deux haltères'},
 {id:'curl-assis',groupId:'biceps',name:'Curl assis',equipment:['dumbbells'],gear:'Deux haltères et un siège stable ou un banc'},
 {id:'curl-unilateral',groupId:'biceps',name:'Curl unilatéral',equipment:['dumbbells'],gear:'Un haltère'},
 {id:'curl-isometrique',groupId:'biceps',name:'Curl isométrique',equipment:['dumbbells'],gear:'Deux haltères'},
 {id:'curl-kettlebell',groupId:'biceps',name:'Curl kettlebell',equipment:['kettlebell'],gear:'Une kettlebell'},
 {id:'curl-elastique',groupId:'biceps',name:'Curl à l’élastique',equipment:['bands'],gear:'Un élastique de résistance'},
 {id:'curl-marteau-elastique',groupId:'biceps',name:'Curl marteau à l’élastique',equipment:['bands'],gear:'Un élastique de résistance'},
 {id:'curl-unilateral-elastique',groupId:'biceps',name:'Curl unilatéral à l’élastique',equipment:['bands'],gear:'Un élastique de résistance'},
 {id:'curl-inverse-elastique',groupId:'biceps',name:'Curl inversé à l’élastique',equipment:['bands'],gear:'Un élastique de résistance'},
 {id:'curl-incline-halteres',groupId:'biceps',name:'Curl incliné aux haltères',equipment:['dumbbells','inclinebench'],gear:'Deux haltères et un banc inclinable'},
 {id:'curl-araignee-halteres',groupId:'biceps',name:'Curl araignée sur banc incliné',equipment:['dumbbells','inclinebench'],gear:'Deux haltères et un banc inclinable'},
 {id:'curl-barre-droite',groupId:'biceps',name:'Curl à la barre droite',equipment:['barbell'],gear:'Une barre droite et des disques'},
 {id:'curl-inverse-barre',groupId:'biceps',name:'Curl inversé à la barre droite',equipment:['barbell'],gear:'Une barre droite et des disques'},
 {id:'curl-barre-ez',groupId:'biceps',name:'Curl à la barre EZ',equipment:['ezbar'],gear:'Une barre EZ et des disques'},
 {id:'curl-inverse-ez',groupId:'biceps',name:'Curl inversé à la barre EZ',equipment:['ezbar'],gear:'Une barre EZ et des disques'},
 {id:'curl-poulie-basse',groupId:'biceps',name:'Curl à la poulie basse',equipment:['cable'],gear:'Une poulie basse avec barre de tirage'},
 {id:'curl-marteau-poulie',groupId:'biceps',name:'Curl marteau à la poulie',equipment:['cable'],gear:'Une poulie basse et une corde'},
 {id:'curl-unilateral-poulie',groupId:'biceps',name:'Curl unilatéral à la poulie',equipment:['cable'],gear:'Une poulie basse avec poignée'},
 {id:'curl-bayesian',groupId:'biceps',name:'Curl bayésien à la poulie',equipment:['cable'],gear:'Une poulie basse avec poignée'},
 {id:'curl-machine',groupId:'biceps',name:'Curl à la machine guidée',equipment:['bicepsmachine'],gear:'Une machine guidée à biceps'},
 {id:'curl-scott-halteres',groupId:'biceps',name:'Curl Scott à l’haltère',equipment:['dumbbells','preacherbench'],gear:'Un haltère et un pupitre à biceps (Scott)'},
 {id:'curl-scott-ez',groupId:'biceps',name:'Curl Scott à la barre EZ',equipment:['ezbar','preacherbench'],gear:'Une barre EZ et un pupitre à biceps (Scott)'},
 {id:'traction-supination',groupId:'biceps',name:'Traction en supination',equipment:['pullup'],gear:'Une barre de traction'}
].map(e=>Object.freeze({...e,equipment:Object.freeze(e.equipment)})));
