const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path');
const root=__dirname;
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html');
const catalogue=read('catalogues.js');
const muscles=read('muscles.js');
const exercises=read('exercices.js');
const sheets=read('fiches.js');
assert(read('muscles.css').includes('object-fit:contain'));
assert(!/(?:gradient|blur|filter|mask)\s*\(/.test(read('muscles.css')));
const scripts=['app','intro','coach'].map(n=>[null,read(n+'.js')]);
assert.equal([...html.matchAll(/<script src="[^"]+"><\/script>/g)].length,7);
assert(!html.includes('id="introSkip"'));
assert(html.includes('id="coachArt" src="coach-atlas.webp"'));
assert(fs.existsSync(path.join(root,'atlas-accueil.webp')));
assert(/#coachHeading:focus\{outline:none\}/.test(read('base.css')));
assert(read('base.css').includes('#stepHeading[tabindex="-1"]:focus{outline:none}'));
assert(read('base.css').includes('button:focus-visible'));
for(const rule of read('app.css').matchAll(/([^{}]*home-hero[^{}]*)\{([^{}]*)\}/g)){assert(!/(?:gradient|blur|filter)\(/.test(rule[2]),rule[0]);}
const store=new Map(), listeners={}, elements=new Map(), body={appendChild(){}};
function makeNode(){const classes=new Set();return {textContent:'',innerHTML:'',value:'',classList:{toggle(k,b){if(b)classes.add(k);else classes.delete(k)},add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)}},setAttribute(){},addEventListener(type,fn){this[type]=fn},scrollIntoView(){},focus(){},click(){},remove(){},dataset:{}}}
const document={body,querySelector(q){if(!elements.has(q))elements.set(q,makeNode());return elements.get(q)},querySelectorAll(){return[]},addEventListener(k,v){listeners[k]=v},createElement(){return makeNode()}};
const ctx={document,window:{scrollTo(){},scrollY:0},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:cb=>cb(),confirm:()=>true,Blob,URL,console};
vm.createContext(ctx);vm.runInContext(catalogue,ctx);vm.runInContext(muscles,ctx);vm.runInContext(exercises,ctx);vm.runInContext(sheets,ctx);vm.runInContext(scripts[0][1],ctx);
const pilot=JSON.parse(vm.runInContext('JSON.stringify(ATLAS_EXERCISE_SHEETS["biceps/curl-marteau"])',ctx));
assert.equal(vm.runInContext('Object.keys(ATLAS_EXERCISE_SHEETS).length',ctx),1);
assert.equal(pilot.steps.length,4);
assert(pilot.demonstration.label.includes("sept positions"));
assert.equal(pilot.demonstration.src,"biceps-curl-marteau-v7-corrige.mp4");
assert(fs.statSync(path.join(root,pilot.demonstration.src)).size>100000);
assert(fs.statSync(path.join(root,pilot.demonstration.poster)).size>10000);
assert(read('muscles.css').includes('@media(max-width:900px){.exercise-sheet-grid{grid-template-columns:minmax(0,1fr)'));
const state=()=>JSON.parse(store.get('atlas.sport.profile.v1'));
const content=()=>document.querySelector('#content').innerHTML;
function click(dataset){listeners.click({target:{closest:()=>({dataset,disabled:false})}})}
function action(action){click({action})}
function choice(key,value){click({choice:key,value})}
function input(field,value){listeners.input({target:{dataset:{field},value}})}
function view(view){click({view})}
function expectHome(){assert(content().includes('src="atlas-accueil.webp"'));assert(content().includes('Bonjour Alex'));assert(content().includes('45–60'));assert(content().includes('Musculation'));assert(content().includes('Cardio &amp; sports'));assert(content().includes('Pilates &amp; mobilité'));assert(content().includes('Nutrition'));assert(content().includes('Mon suivi'));assert(content().includes('Mon programme'));assert(document.querySelector('.shell').classList.contains('app-shell'));assert(document.querySelector('#main').classList.contains('dashboard'))}
view('home');assert(!content().includes('Tes univers'));
action('next');assert(document.querySelector('#error').textContent.includes('prénom'));
input('name','Alex');input('age','35');input('height','170');input('weight','70');input('sex','male');action('next');assert.equal(state().step,1);
choice('goals','health');choice('goals','muscle');input('priority','health');action('next');assert.equal(state().step,2);
choice('level','intermediate');choice('days','4');choice('duration','45-60');choice('preferredDays','Lun');choice('activities','weights');choice('activities','run');choice('activities','bike');choice('activities','pilates');action('next');assert.equal(state().step,3);
choice('place','home');choice('equipment','dumbbells');choice('equipment','bands');choice('equipment','bench');choice('equipment','treadmill');action('next');assert.equal(state().step,4);
choice('restrictions','knee');choice('restrictions','back');choice('nutrition','yes');action('next');assert.equal(state().step,5);
action('next');assert(state().completed);expectHome();
view('musculation');assert(content().includes('Musculation'));assert(content().includes('Bibliothèque d’exercices'));assert(content().includes('Créer une séance'));assert(content().includes('Mes séances'));assert(content().includes('Mon programme'));assert(content().includes('Mon matériel'));assert(content().includes('Élastiques'));assert(content().includes('Banc de musculation'));assert(content().includes('45–60 min'));assert(content().includes('À la maison'));assert(!content().includes('Contenu prévu'));
const bicepsExercises=JSON.parse(vm.runInContext('JSON.stringify(ATLAS_EXERCISES)',ctx));
const gearKeys=JSON.parse(vm.runInContext('JSON.stringify(ATLAS_OPTIONS.equipment.map(e=>e[0]))',ctx));
assert.equal(bicepsExercises.length,28);assert.equal(new Set(bicepsExercises.map(e=>e.id)).size,28);
for(const e of bicepsExercises){assert(e.name&&e.gear&&e.equipment.length);assert(e.equipment.every(k=>gearKeys.includes(k)))}
const expectedFor=(equipment)=>bicepsExercises.filter(e=>e.equipment.every(k=>equipment.includes(k)));
function expectBiceps(expected){
 assert(content().includes('class="muscle-detail-layout"'));assert(content().includes('src="groupe-biceps.webp"'));
 assert.equal((content().match(/class="exercise-row"/g)||[]).length,expected.length);
 assert(content().includes(expected.length+' / 28 exercices'));
 assert(!content().includes('Les exercices de ce groupe seront ajoutés progressivement'));
 if(!expected.length){assert(content().includes('Aucun exercice correspondant'));return}
 const list=content().match(/<ul class="exercise-list"[\s\S]*?<\/ul>/)[0];
 assert(!/<img|<video|<canvas|<svg/.test(list));
 for(const e of bicepsExercises){assert.equal(list.includes('data-view="muscu-exercise-biceps-'+e.id+'">'+e.name+'</button>'),expected.some(x=>x.id===e.id),e.name)}
}
function scope(mode){click({exerciseScope:mode})}
const muscleGroups=[['pectoraux','Pectoraux'],['dos','Dos'],['epaules','Épaules'],['biceps','Biceps'],['triceps','Triceps'],['jambes','Jambes'],['abdominaux','Abdominaux']];
const expectGroups=()=>{assert(content().includes('Bibliothèque d’exercices'));assert(content().includes('Retour à la musculation'));assert.equal((content().match(/class="muscle-card"/g)||[]).length,7);assert(!content().includes('En préparation'));for(const [id,name] of muscleGroups){assert(content().includes('data-view="muscu-group-'+id+'"'));assert(content().includes('src="groupe-'+id+'.webp"'));assert(content().includes('>'+name+'</span>'));assert(fs.existsSync(path.join(root,'groupe-'+id+'.webp')))}};
view('muscu-library');expectGroups();
for(const [id,name] of muscleGroups){view('muscu-group-'+id);assert(content().includes('id="stepHeading" tabindex="-1">'+name+'</h1>'));assert(content().includes('src="groupe-'+id+'.webp"'));assert(content().includes('Retour aux groupes musculaires'));if(id==='biceps'){
 const selected=expectedFor(state().data.equipment);assert.equal(selected.length,13);
 expectBiceps(selected);
 assert(content().includes('data-exercise-scope="compatible" aria-pressed="true"'));
 scope('all');expectBiceps(bicepsExercises);
 for(const e of bicepsExercises){view('muscu-exercise-biceps-'+e.id);assert(content().includes('id="stepHeading" tabindex="-1">'+e.name+'</h1>'));assert(content().includes('Retour — Biceps'));assert(content().includes('Matériel nécessaire'));assert(content().includes(e.gear));assert.equal(content().includes('Compatible avec le matériel de ton profil.'),selected.some(x=>x.id===e.id));if(e.id==='curl-marteau'){
 assert(content().includes('class="exercise-sheet-grid"'));
 assert(content().includes('id="exerciseDemo"'));assert(content().includes('controls muted loop playsinline'));assert(content().includes('src="'+pilot.demonstration.src+'"'));
 assert(content().includes('poster="'+pilot.demonstration.poster+'"'));
 assert(content().includes('Muscles sollicités'));for(const m of pilot.muscles)assert(content().includes(m));
 assert(content().includes('Exécution du mouvement'));for(const step of pilot.steps){assert(content().includes(step.title));assert(content().includes(step.text))}
 assert(content().includes('Erreurs à éviter'));for(const err of pilot.errors)assert(content().includes(err));
 assert(content().includes('Conseil du coach'));assert(content().includes('Exemple à adapter'));assert(content().includes('Repères de séance'));assert(!content().includes('Démonstration et fiche technique à venir.'));
 }else{assert(content().includes('Démonstration et fiche technique à venir.'));assert(!/<img|<video|<canvas/.test(content()));}view('muscu-group-biceps');expectBiceps(bicepsExercises);}
 scope('compatible');expectBiceps(selected);
 }else{assert(content().includes('Les exercices de ce groupe seront ajoutés progressivement'));assert(!content().includes('class="exercise-row"'))}view('muscu-library');expectGroups()}
// Update the real profile via the existing edit workflow, without rewriting it.
const originalEquipment=state().data.equipment.slice();
function setEquipment(gear){view('profile');click({edit:'3'});for(const k of state().data.equipment)if(!gear.includes(k))choice('equipment',k);for(const k of gear)if(!state().data.equipment.includes(k))choice('equipment',k);action('next');assert(state().completed);view('muscu-group-biceps');const expected=expectedFor(gear);expectBiceps(expected);assert(content().includes('data-exercise-scope="compatible" aria-pressed="true"'));return expected}
assert.equal(setEquipment(['dumbbells','kettlebell']).length,10);
assert.equal(setEquipment(['bands']).length,4);
assert.equal(setEquipment(['inclinebench']).length,0);
assert.equal(setEquipment(['dumbbells','inclinebench']).length,11);
assert.equal(setEquipment(['cable']).length,4);
assert.equal(setEquipment(['machines']).length,0);
assert.equal(setEquipment(['bicepsmachine']).length,1);
assert.equal(setEquipment(['ezbar','preacherbench']).length,3);
assert.equal(setEquipment(['dumbbells','preacherbench']).length,10);
assert.equal(setEquipment(['bodyweight']).length,0);
scope('all');expectBiceps(bicepsExercises);scope('compatible');expectBiceps([]);
setEquipment(originalEquipment);
vm.runInContext(scripts[0][1],ctx);view('muscu-group-biceps');expectBiceps(expectedFor(originalEquipment));
view('musculation');assert(content().includes('Mon matériel'));
for(const [id,title,needle] of [['muscu-create','Créer une séance','Le créateur permettra'],['muscu-saved','Mes séances','Aucune séance']]){view(id);assert(content().includes(title));assert(content().includes(needle));assert(content().includes('En préparation'));assert(content().includes('Retour à musculation'));view('musculation');assert(content().includes('Mon matériel'))}
view('programme');assert(content().includes('src="atlas-accueil.webp"'));assert(content().includes('Aucun programme automatique'));view('home');expectHome();
for(const [id,title,needle] of [['cardio','Cardio &amp; sports','Course à pied'],['stretch','Étirements','Nuque &amp; cervicales'],['pilates','Pilates &amp; mobilité','Pilates au sol'],['nutrition','Nutrition','Liste de courses'],['history','Mon suivi','Aucune donnée d’activité']]){view(id);assert(content().includes(title),id);assert(content().includes(needle),id);assert(content().includes('Contenu prévu'),id);view('home');expectHome()}
view('programme');assert(content().includes('src="atlas-accueil.webp"'));assert(content().includes('Aucun programme automatique'));assert(content().includes('Tapis de course'));view('profile');assert(content().includes('Retour à l’accueil'));assert(content().includes('Exporter mon profil'));assert(!document.querySelector('.shell').classList.contains('app-shell'));
click({edit:'2'});choice('days','3');action('next');assert(state().completed);assert.equal(state().data.days,'3');assert(content().includes('Retour à l’accueil'));view('home');expectHome();assert(content().includes('<strong>3</strong>'));
view('profile');click({edit:'2'});choice('days','5');action('cancel');assert(state().completed);assert.equal(state().data.days,'3');
vm.runInContext(scripts[0][1],ctx);expectHome();
const saved=state();const old=JSON.parse(JSON.stringify(saved));old.data.duration='45';old.data.activities=['cardio','weights'];old.data.equipment=['cardio','bench','mat'];store.set('atlas.sport.profile.v1',JSON.stringify(old));vm.runInContext(scripts[0][1],ctx);expectHome();view('profile');assert(content().includes('Banc de musculation'));assert(content().includes('Autre cardio / à préciser'));
(async()=>{for(const [v,range] of [['20','15–30'],['30','30–45'],['45','45–60'],['60','60–75'],['75','75–90']]){const data=structuredClone(old);data.data.duration=v;const handler=document.querySelector('#importInput').change;await handler({target:{files:[{size:1024,text:async()=>JSON.stringify(data)}],value:''}});assert(content().includes('Bonjour Alex'));assert(content().includes(range));assert(state().completed);assert.equal(state().data.duration,range.replace('–','-'))}
view('profile');action('reset');assert(!state().completed);assert.equal(state().data.name,'');assert(!document.querySelector('.shell').classList.contains('app-shell'));assert(!content().includes('Tes univers'));console.log('PASS: populated Curl marteau pilot, looping demonstration assets, remaining 27 placeholders; 28 Biceps entries, equipment filtering and exact combined requirements, empty state, full catalogue, profile updates and exercise navigation; seven muscle groups and return navigation, onboarding and V1.8 home, new Musculation hub, all 4 entries, return navigation, real profile equipment/preferences, unchanged other universes, existing programme, profile edits/import/reset.')})().catch(e=>{console.error(e);process.exit(1)});
