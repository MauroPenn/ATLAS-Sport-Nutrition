const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path');
const root=__dirname;
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html');
const catalogue=read('catalogues.js');
const muscles=read('muscles.js');
const exercises=read('exercices.js');
assert(read('muscles.css').includes('object-fit:contain'));
assert(!/(?:gradient|blur|filter|mask)\s*\(/.test(read('muscles.css')));
const scripts=['app','intro','coach'].map(n=>[null,read(n+'.js')]);
assert.equal([...html.matchAll(/<script src="[^"]+"><\/script>/g)].length,6);
assert(!html.includes('id="introSkip"'));
assert(html.includes('id="coachArt" src="coach-atlas.webp"'));
assert(fs.existsSync(path.join(root,'atlas-accueil.webp')));
assert(/#coachHeading:focus\{outline:none\}/.test(read('base.css')));
for(const rule of read('app.css').matchAll(/([^{}]*home-hero[^{}]*)\{([^{}]*)\}/g)){assert(!/(?:gradient|blur|filter)\(/.test(rule[2]),rule[0]);}
const store=new Map(), listeners={}, elements=new Map(), body={appendChild(){}};
function makeNode(){const classes=new Set();return {textContent:'',innerHTML:'',value:'',classList:{toggle(k,b){if(b)classes.add(k);else classes.delete(k)},add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)}},setAttribute(){},addEventListener(type,fn){this[type]=fn},scrollIntoView(){},focus(){},click(){},remove(){},dataset:{}}}
const document={body,querySelector(q){if(!elements.has(q))elements.set(q,makeNode());return elements.get(q)},querySelectorAll(){return[]},addEventListener(k,v){listeners[k]=v},createElement(){return makeNode()}};
const ctx={document,window:{scrollTo(){},scrollY:0},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:cb=>cb(),confirm:()=>true,Blob,URL,console};
vm.createContext(ctx);vm.runInContext(catalogue,ctx);vm.runInContext(muscles,ctx);vm.runInContext(exercises,ctx);vm.runInContext(scripts[0][1],ctx);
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
const bicepsExercises=[['curl-marteau','Curl marteau'],['curl-classique','Curl classique'],['curl-alterne','Curl alterné'],['curl-concentration','Curl concentration'],['curl-zottman','Curl Zottman'],['curl-prise-inversee','Curl prise inversée'],['curl-assis','Curl assis'],['curl-unilateral','Curl unilatéral'],['curl-isometrique','Curl isométrique'],['curl-kettlebell','Curl kettlebell']];
const muscleGroups=[['pectoraux','Pectoraux'],['dos','Dos'],['epaules','Épaules'],['biceps','Biceps'],['triceps','Triceps'],['jambes','Jambes'],['abdominaux','Abdominaux']];
const expectGroups=()=>{assert(content().includes('Bibliothèque d’exercices'));assert(content().includes('Retour à la musculation'));assert.equal((content().match(/class="muscle-card"/g)||[]).length,7);assert(!content().includes('En préparation'));for(const [id,name] of muscleGroups){assert(content().includes('data-view="muscu-group-'+id+'"'));assert(content().includes('src="groupe-'+id+'.webp"'));assert(content().includes('>'+name+'</span>'));assert(fs.existsSync(path.join(root,'groupe-'+id+'.webp')))}};
view('muscu-library');expectGroups();
for(const [id,name] of muscleGroups){view('muscu-group-'+id);assert(content().includes('id="stepHeading" tabindex="-1">'+name+'</h1>'));assert(content().includes('src="groupe-'+id+'.webp"'));assert(content().includes('Retour aux groupes musculaires'));if(id==='biceps'){
 const expectBiceps=()=>{assert(content().includes('class="muscle-detail-layout"'));assert(content().includes('src="groupe-biceps.webp"'));assert.equal((content().match(/class="exercise-row"/g)||[]).length,10);const list=content().match(/<ul class="exercise-list"[\s\S]*?<\/ul>/)[0];assert(!/<img|<video|<canvas|<svg/.test(list));assert(!content().includes('Les exercices de ce groupe seront ajoutés progressivement'));for(const [eid,title] of bicepsExercises){assert(list.includes('data-view="muscu-exercise-biceps-'+eid+'">'+title+'</button>'))}};
 expectBiceps();
 for(const [eid,title] of bicepsExercises){view('muscu-exercise-biceps-'+eid);assert(content().includes('id="stepHeading" tabindex="-1">'+title+'</h1>'));assert(content().includes('Retour — Biceps'));assert(content().includes('Démonstration et fiche technique à venir.'));assert(!/<img|<video|<canvas/.test(content()));view('muscu-group-biceps');expectBiceps();}
 }else{assert(content().includes('Les exercices de ce groupe seront ajoutés progressivement'));assert(!content().includes('class="exercise-row"'))}view('muscu-library');expectGroups()}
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
view('profile');action('reset');assert(!state().completed);assert.equal(state().data.name,'');assert(!document.querySelector('.shell').classList.contains('app-shell'));assert(!content().includes('Tes univers'));console.log('PASS: 10 text-only Biceps rows and exercise detail navigation; seven muscle groups and return navigation, onboarding and V1.8 home, new Musculation hub, all 4 entries, return navigation, real profile equipment/preferences, unchanged other universes, existing programme, profile edits/import/reset.')})().catch(e=>{console.error(e);process.exit(1)});
