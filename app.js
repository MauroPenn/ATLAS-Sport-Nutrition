
(() => {
'use strict';
const KEY='atlas.sport.profile.v1';
const PHOTO='athlete-profil.jpg';
const STEPS=['Identité','Objectifs','Rythme sportif','Environnement','Précautions','Récapitulatif'];
const DURATIONS=['15-30','30-45','45-60','60-75','75-90'];
const LEGACY_DURATIONS={'20':'15-30','30':'30-45','45':'45-60','60':'60-75','75':'75-90'};
const durationText=v=>String(v||'').replace('-','–');
const OPTIONS=ATLAS_OPTIONS;
const init=()=>({name:'',age:'',height:'',weight:'',sex:'',goals:[],priority:'',level:'',days:'',duration:'',preferredDays:[],activities:[],place:'',equipment:[],restrictions:[],notes:'',nutrition:'later'});
let state={schema:1,data:init(),step:0,furthest:0,completed:false,savedAt:null},storageOK=true,editMode=false;
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sets={goals:'goals',activities:'activities',equipment:'equipment',restrictions:'restrictions'};
function sanitize(data){
 const clean=init(),obj=data&&typeof data==='object'?data:{};
 ['name','age','height','weight','notes'].forEach(k=>{if(typeof obj[k]==='string'||typeof obj[k]==='number')clean[k]=String(obj[k]).slice(0,k==='notes'?500:k==='name'?45:10)});
 Object.entries(sets).forEach(([k,source])=>{if(Array.isArray(obj[k]))clean[k]=[...new Set(obj[k].filter(v=>OPTIONS[source].some(a=>a[0]===v)))]});
 ['sex','level','place','nutrition'].forEach(k=>{if(OPTIONS[k].some(a=>a[0]===obj[k]))clean[k]=obj[k]});
 if(clean.goals.includes(obj.priority)) clean.priority=obj.priority;
 if([1,2,3,4,5,6].includes(Number(obj.days)))clean.days=String(obj.days);
 const rawDuration=String(obj.duration??'');
 if(DURATIONS.includes(rawDuration))clean.duration=rawDuration;
 else if(Object.prototype.hasOwnProperty.call(LEGACY_DURATIONS,rawDuration))clean.duration=LEGACY_DURATIONS[rawDuration];
 if(Array.isArray(obj.preferredDays))clean.preferredDays=[...new Set(obj.preferredDays.filter(v=>['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].includes(v)))];
 if(clean.restrictions.includes('none'))clean.restrictions=['none'];else if(clean.restrictions.includes('private'))clean.restrictions=['private'];
 return clean;
}
function validate(i,d=state.data){
 if(i===0){if(!d.name.trim())return 'Renseigne ton prénom pour continuer.';if(!/^\d+$/.test(d.age)||+d.age<18||+d.age>110)return 'Indique un âge valide (18 ans et plus).';if(d.height!==''&&(!Number.isFinite(+d.height)||+d.height<100||+d.height>250))return 'Indique une taille entre 100 et 250 cm, ou laisse le champ vide.';if(d.weight!==''&&(!Number.isFinite(+d.weight)||+d.weight<30||+d.weight>350))return 'Indique un poids entre 30 et 350 kg, ou laisse le champ vide.'}
 if(i===1){if(!d.goals.length)return 'Sélectionne au moins un objectif.';if(!d.goals.includes(d.priority))return 'Choisis ton objectif principal.'}
 if(i===2){if(!d.level)return 'Choisis ton niveau sportif.';if(!d.days)return 'Choisis une fréquence hebdomadaire.';if(!DURATIONS.includes(d.duration))return 'Choisis une tranche de durée pour tes séances.'}
 if(i===3){if(!d.place)return 'Choisis ton environnement d’entraînement.';if(!d.equipment.length)return 'Sélectionne le matériel disponible, ou Poids du corps.'}
 return '';
}
function validateAll(data=state.data){for(let i=0;i<5;i++){const e=validate(i,data);if(e)return {step:i,message:e}}return null}
function readLocal(){
 try{localStorage.setItem(KEY+'.check','1');localStorage.removeItem(KEY+'.check');const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(parsed.schema===1){state.data=sanitize(parsed.data);state.completed=Boolean(parsed.completed)&&!validateAll(state.data);state.step=Math.max(0,Math.min(5,Math.round(Number(parsed.step)||0)));state.furthest=Math.max(state.step,Math.min(5,Math.round(Number(parsed.furthest)||0)));state.savedAt=parsed.savedAt||null;
 // Un profil incomplet ne saute pas les étapes obligatoires.
 const bad=validateAll(state.data);if(!state.completed&&bad&&bad.step<state.step){state.step=bad.step;state.furthest=bad.step}
 }}}catch(e){storageOK=false}
 updateStorageStatus()
}
function updateStorageStatus(){const text=$('#storageStatus');text.textContent=storageOK?'Profil local':'Sans sauvegarde locale';$('#statusDot').classList.toggle('warn',!storageOK)}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch(e){storageOK=false}updateStorageStatus()}
let toastTimer;
function notify(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3500)}
function desc(key,val){const found=OPTIONS[key]?.find(a=>a[0]===val);return found?found[1]:'Non précisé'}
function list(key,arr){return arr?.length?arr.map(v=>desc(key,v)).join(' · '):'Non précisé'}
function title(k,s,descText){return '<header class="heading"><div class="eyebrow">'+esc(k)+'</div><h1 tabindex="-1" id="stepHeading">'+esc(s)+'</h1><p>'+esc(descText)+'</p></header>'}
function field(key,label,placeholder,type='text',unit='',optional=false){const d=state.data;let num=type==='number'?'inputmode="'+(key==='weight'?'decimal':'numeric')+'" step="'+(key==='weight'?'0.1':'1')+'"':'autocomplete="'+(key==='name'?'given-name':'off')+'"';return '<div class="field '+(key==='name'?'full':'')+'"><label for="field-'+key+'">'+esc(label)+(optional?' <small>(facultatif)</small>':'')+'</label><div class="input-wrap"><input id="field-'+key+'" data-field="'+key+'" class="'+(unit?'with-unit':'')+'" type="'+type+'" '+num+' '+(type==='text'?'maxlength="45"':'')+' placeholder="'+esc(placeholder)+'" value="'+esc(d[key])+'">'+(unit?'<span class="unit">'+unit+'</span>':'')+'</div></div>'}
function selectField(key,label,items){return '<div class="field"><label for="field-'+key+'">'+esc(label)+'</label><select data-field="'+key+'" id="field-'+key+'">'+items.map(([v,l])=>'<option value="'+esc(v)+'" '+(state.data[key]===v?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></div>'}
function choice(key,opt,multi,compact=false){let [v,l,sub,icon]=opt;let active=multi?state.data[key].includes(v):state.data[key]===v;return '<button type="button" class="choice '+(!multi?'radio ':'')+(compact?'compact ':'')+(active?'selected':'')+'" data-choice="'+key+'" data-value="'+v+'" aria-pressed="'+active+'">'+(icon?'<span class="choice-icon" aria-hidden="true">'+esc(icon)+'</span>':'')+'<span><strong>'+esc(l)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span><span class="select-mark" aria-hidden="true"></span></button>'}
function choices(key,multi=false,compact=false,cols=2,subset=null){return '<div class="choice-grid '+(cols===3?'choices-three':'')+'">'+OPTIONS[key].filter(o=>!subset||subset.includes(o[0])).map(o=>choice(key,o,multi,compact)).join('')+'</div>'}
function chipset(key,values,labels,multi=false){return '<div class="chips">'+values.map((v,i)=>{const a=multi?state.data[key].includes(v):state.data[key]===v;return '<button type="button" class="chip '+(a?'active':'')+'" data-choice="'+key+'" data-value="'+esc(v)+'" aria-pressed="'+a+'">'+esc(labels?labels[i]:v)+'</button>'}).join('')+'</div>'}
function section(label,inner){return '<section class="section"><h2 class="section-title">'+esc(label)+'</h2>'+inner+'</section>'}
function reviewCard(name,lines,step,full=false){return '<section class="review-card '+(full?'full':'')+'"><div class="cardhd"><h3>'+esc(name)+'</h3><button data-edit="'+step+'">Modifier</button></div>'+lines.filter(Boolean).map((l,i)=>'<p class="'+(i===0?'strongline':'')+'">'+esc(l)+'</p>').join('')+'</section>'}
function cards(){const d=state.data;return '<div class="review-cards">'+reviewCard('Identité',[d.name,d.age+' ans'+(d.height?' · '+d.height+' cm':'')+(d.weight?' · '+d.weight+' kg':''),'Sexe : '+desc('sex',d.sex)],0)+reviewCard('Objectifs',[desc('goals',d.priority),list('goals',d.goals)],1)+reviewCard('Rythme sportif',[desc('level',d.level),d.days+' séance'+(+d.days>1?'s':'')+' / semaine · '+durationText(d.duration)+' min',d.preferredDays.length?'Jours : '+d.preferredDays.join(', '):'',d.activities.length?'Activités : '+list('activities',d.activities):''],2)+reviewCard('Environnement',[desc('place',d.place),list('equipment',d.equipment)],3)+reviewCard('Précautions et nutrition',[list('restrictions',d.restrictions),d.notes?'Notes : '+d.notes:'','Nutrition : '+desc('nutrition',d.nutrition)],4,true)+'</div>'}
function stepContent(){
 const d=state.data;
 switch(state.step){
 case 0:return title('Identité','Faisons connaissance.','Quelques informations pour construire un profil à ton image.')+'<div class="field-grid">'+field('name','Prénom','Ex. Alex')+field('age','Âge','Ex. 35','number','ans')+selectField('sex','Sexe (facultatif)',OPTIONS.sex)+field('height','Taille','Ex. 170','number','cm',true)+field('weight','Poids actuel','Ex. 70','number','kg',true)+'</div><div class="note"><strong>Respect de ta vie privée.</strong> Le poids et la taille sont facultatifs. Dans cette version, tes informations ne sont pas envoyées en ligne.</div>';
 case 1:return title('Objectifs','Qu’est-ce qui te motive ?','Sélectionne tous les objectifs qui te correspondent, puis indique ta priorité.')+section('Tes objectifs (plusieurs choix possibles)',choices('goals',true))+((d.goals.length>1)?section('Ton objectif principal',selectField('priority','Priorité',[['','Choisir une priorité'],...d.goals.map(v=>[v,desc('goals',v)])])):d.goals.length===1?'<div class="note">Objectif principal : <strong>'+esc(desc('goals',d.priority))+'</strong></div>':'');
 case 2:return title('Rythme sportif','Trouvons ton rythme.','Définis le niveau et le temps que tu veux consacrer à tes séances.')+section('Ton niveau actuel',choices('level',false,true,3))+section('Séances par semaine',chipset('days',['1','2','3','4','5','6']))+section('Durée habituelle d’une séance',chipset('duration',DURATIONS,DURATIONS.map(v=>durationText(v)+' min')))+section('Jours préférés (facultatif)',chipset('preferredDays',['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'],null,true))+section('Activités qui t’intéressent (facultatif)',choices('activities',true,true,2,['weights','stretch','pilates']))+section('Cardio (facultatif)',choices('activities',true,true,2,['run','bike','walk','cardio']));
 case 3:return title('Environnement','Entraîne-toi où tu veux.','Indique les lieux et le matériel dont tu disposes pour tes séances.')+section('Où t’entraînes-tu ?',choices('place',false,true,3))+section('Matériel musculation et mobilité',choices('equipment',true,true,2,['bodyweight','dumbbells','bench','inclinebench','machines','bicepsmachine','preacherbench','cable','barbell','ezbar','bands','kettlebell','mat','pullup']))+section('Appareils cardio disponibles (facultatif)',choices('equipment',true,true,2,['treadmill','exercisebike','rower','elliptical','cardio']))+'<p class="tiny">Sélectionne « Poids du corps » si tu n’as pas de matériel. Les exercices de la bibliothèque sont filtrés selon les équipements renseignés.</p>';
 case 4:return title('Précautions','À l’écoute de ton corps.','Ces préférences pourront aider à filtrer les exercices plus tard.')+section('Limitations à prendre en compte (facultatif)',choices('restrictions',true,true))+'<div class="field section"><label for="field-notes">Mouvements à éviter ou autres précisions <small>(facultatif)</small></label><textarea id="field-notes" maxlength="500" data-field="notes" placeholder="Indique ce que tu souhaites partager…">'+esc(d.notes)+'</textarea><p class="tiny">L’application ne remplace pas un avis médical. Une douleur doit être prise en compte avec un professionnel si nécessaire.</p></div>'+section('Souhaites-tu aussi un suivi nutritionnel ?',choices('nutrition',false,true,3));
 default:return title('Récapitulatif','Ton profil, en un coup d’œil.','Vérifie tes réponses. Tu pourras les modifier à tout moment.')+cards()+'<div class="note">Le profil sera enregistré sur cet appareil. La génération intelligente de programmes sera développée à partir de ces informations.</div>';
 }
}
const COACH_PHOTO='coach-atlas.webp';
const HOME_BANNER='atlas-accueil.webp';
let activeView='home';
const MODULES=ATLAS_MODULES;
const moduleBy=id=>MODULES.find(m=>m.id===id);
function appNav(){
 return '<nav class="app-nav" aria-label="Navigation principale"><button type="button" data-view="home" '+(activeView==='home'?'aria-current="page"':'')+'>Accueil</button><button type="button" data-view="programme" '+(activeView==='programme'?'aria-current="page"':'')+'>Mon programme</button><button type="button" class="nav-profile" data-view="profile">Mon profil <span aria-hidden="true">›</span></button></nav>';
}
function viewButton(id,text,cls='btn secondary'){return '<button type="button" class="'+cls+'" data-view="'+id+'">'+esc(text)+' <span class="arrow" aria-hidden="true">›</span></button>'}
function tileArt(m){if(m.art==='nutrition-art')return '<div class="universe-art nutrition-art" aria-hidden="true"></div>';if(m.art==='history-art')return '<div class="universe-art history-art" aria-hidden="true"><div class="history-motif"><span>↗</span></div></div>';return '<div class="universe-art" aria-hidden="true"><div class="tile-art '+m.art+'"></div></div>'}
function tileCard(m){return '<button type="button" class="universe-card" data-view="'+m.id+'" aria-label="Ouvrir '+esc(m.name)+'">'+tileArt(m)+'<div class="universe-copy"><h3>'+esc(m.name)+'</h3><p>'+esc(m.sub)+'</p></div><span class="universe-arrow" aria-hidden="true">›</span></button>'}
function homeStats(d){return '<div class="home-plan-stats" aria-label="Préférences de ton profil"><div class="plan-stat"><small>Séances / semaine</small><strong>'+esc(d.days)+'</strong></div><div class="plan-stat"><small>Durée / séance</small><strong>'+esc(durationText(d.duration))+' <span style="font-size:13px">min</span></strong></div><div class="plan-stat"><small>Niveau</small><strong class="plan-level">'+esc(desc('level',d.level))+'</strong></div></div>'}
function home(){
 const d=state.data,date=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
 return appNav()+'<section class="home-hero"><div class="home-hero-content"><p class="home-date">'+esc(date)+'</p><h1 tabindex="-1" id="stepHeading">Bonjour '+esc(d.name)+' !</h1><p class="home-goal">Ton objectif : <strong>'+esc(desc('goals',d.priority))+'</strong></p>'+homeStats(d)+viewButton('programme','Mon programme','btn primary')+'</div><div class="home-hero-visual"><img src="'+HOME_BANNER+'" alt="Ton entraîneur virtuel ATLAS dans une salle de sport"></div></section><div class="home-universe-head"><h2>Tes univers</h2><p>Choisis ton activité</p></div><div class="universe-grid">'+MODULES.map(tileCard).join('')+'</div>';
}
function profileFields(rows){return '<dl class="module-profile">'+rows.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'}
function moduleProfile(id){
 const d=state.data;let rows=[['Objectif',desc('goals',d.priority)],['Niveau',desc('level',d.level)]];
 if(id==='musculation'){rows.push(['Environnement',desc('place',d.place)],['Matériel',list('equipment',d.equipment)])}
 else if(id==='cardio'){const selected=d.activities.filter(x=>['run','bike','walk','cardio'].includes(x));rows.push(['Cardio souhaité',list('activities',selected)],['Durée souhaitée',durationText(d.duration)+' min'])}
 else if(id==='nutrition'){rows=[['Volet nutrition',desc('nutrition',d.nutrition)],['Objectif',desc('goals',d.priority)]]}
 else if(id==='history'){rows.push(['Rythme souhaité',d.days+' séances / semaine'])}
 else{rows.push(['Précautions renseignées',list('restrictions',d.restrictions)])}
 return profileFields(rows)
}
function modulePage(m){
 return appNav()+'<div class="module-page"><section class="module-hero">'+tileArt(m)+'<div class="module-heading"><div class="eyebrow">ATLAS</div><h1 tabindex="-1" id="stepHeading">'+esc(m.name)+'</h1><p>'+esc(m.description)+'</p></div></section><div class="module-layout"><section class="module-panel"><h2>Contenu prévu</h2><div class="module-status">'+esc(m.future)+'</div><ul class="module-list">'+m.items.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul></section><section class="module-panel"><h2>Ton profil</h2>'+moduleProfile(m.id)+viewButton('profile','Modifier mon profil')+'</section></div></div>';
}
function programmePage(){
 const d=state.data;
 return appNav()+'<div class="module-page"><section class="home-hero"><div class="home-hero-content"><p class="home-date">Ton programme personnalisé</p><h1 tabindex="-1" id="stepHeading">Mon programme</h1><p class="home-goal">Objectif : <strong>'+esc(desc('goals',d.priority))+'</strong></p>'+homeStats(d)+viewButton('profile','Modifier mon profil','btn primary')+'</div><div class="home-hero-visual"><img src="'+HOME_BANNER+'" alt="Ton entraîneur virtuel ATLAS dans une salle de sport"></div></section><div class="module-layout"><section class="module-panel"><h2>Ton programme, bientôt</h2><div class="module-status">Ton profil est prêt. Le moteur de programme et les exercices illustrés seront reliés à cette page lors de leur intégration. Aucun programme automatique n’est encore créé.</div><h2>Données sélectionnées</h2>'+profileFields([['Activités',list('activities',d.activities)],['Environnement',desc('place',d.place)],['Matériel',list('equipment',d.equipment)],['Précautions',list('restrictions',d.restrictions)]])+'</section><section class="module-panel"><h2>Explorer les univers</h2><p>Retrouve la structure des différents espaces depuis ton accueil.</p><div style="margin-top:15px">'+viewButton('home','Retour à l’accueil')+'</div></section></div></div>';
}
/* Data-only definitions: each universe shares renderHub, renderHubCard, renderHubChild. */
const HUBS=ATLAS_HUBS;
const hubBy=id=>HUBS[id]||null;
const hubChildBy=id=>Object.values(HUBS).flatMap(h=>h.cards.filter(c=>c.id!=='programme').map(c=>({...c,parent:h}))).find(c=>c.id===id)||null;
function hubArtwork(c){
 const art=c.art==='coach'?'<img src="'+COACH_PHOTO+'" alt="">':'<div class="hub-sprite '+c.art+'"></div>';
 return '<div class="hub-card-art" aria-hidden="true">'+art+'</div>';
}
function renderHubCard(c){
 return '<button type="button" class="hub-card'+(c.primary?' primary-card':'')+'" data-view="'+c.id+'" aria-label="Ouvrir '+esc(c.title)+'">'+hubArtwork(c)+'<div class="hub-card-copy"><h3>'+esc(c.title)+'</h3><p>'+esc(c.summary)+'</p>'+(c.coming?'<span class="hub-card-tag">En préparation</span>':'')+'</div><span class="hub-card-arrow" aria-hidden="true">›</span></button>';
}
function hubBanner(h,title,description,showPrefs=false){
 const m=moduleBy(h.id),d=state.data;
 const prefs=showPrefs?'<div class="hub-prefs" aria-label="Préférences d’entraînement"><span class="hub-pref">'+esc(desc('place',d.place))+'</span><span class="hub-pref">'+esc(desc('level',d.level))+'</span><span class="hub-pref"><strong>'+esc(durationText(d.duration))+' min</strong> / séance</span></div>':'';
 return '<section class="hub-banner">'+tileArt(m)+'<div class="hub-banner-copy"><div class="hub-kicker">ATLAS Sport &amp; Nutrition</div><h1 tabindex="-1" id="stepHeading">'+esc(title)+'</h1><p>'+esc(description)+'</p>'+prefs+'</div></section>';
}
function hubProfileStrip(){
 const d=state.data,items=d.equipment.map(value=>desc('equipment',value));
 const gear=items.length?items.map(value=>'<span>'+esc(value)+'</span>').join(''):'<p class="hub-gear-empty">Matériel non renseigné.</p>';
 return '<section class="hub-profile-strip"><div><h2>Mon matériel</h2><div class="hub-gear">'+gear+'</div></div>'+viewButton('profile','Modifier mon profil','btn secondary small')+'</section>';
}
function renderHub(h){
 return appNav()+'<div class="hub-page">'+hubBanner(h,h.label,h.description,true)+'<div class="hub-title-row"><h2>'+esc(h.heading)+'</h2></div><div class="hub-grid">'+h.cards.map(renderHubCard).join('')+'</div>'+hubProfileStrip()+'</div>';
}
function renderHubChild(c){
 return appNav()+'<div class="hub-child"><button type="button" class="btn secondary small hub-child-back" data-view="'+c.parent.id+'"><span class="arrow" aria-hidden="true">‹</span> Retour à '+esc(c.parent.label.toLowerCase())+'</button>'+hubBanner(c.parent,c.title,c.summary,false)+'<section class="hub-pending"><h2>En préparation</h2><p>'+esc(c.detail)+'</p></section></div>';
}

/* Bibliothèque : données séparées, une photo complète par groupe, routes stables. */
const MUSCLE_GROUPS=ATLAS_MUSCLE_GROUPS;
const muscleViewId=g=>'muscu-group-'+g.id;
const muscleGroupBy=id=>MUSCLE_GROUPS.find(g=>muscleViewId(g)===id)||null;
const EXERCISES=ATLAS_EXERCISES;
let exerciseScope='compatible';
const missingEquipment=e=>e.equipment.filter(k=>!state.data.equipment.includes(k));
const compatibleExercise=e=>missingEquipment(e).length===0;
function exerciseFilters(count,total){
 const button=(mode,label)=>'<button type="button" class="exercise-scope'+(exerciseScope===mode?' active':'')+'" data-exercise-scope="'+mode+'" aria-pressed="'+(exerciseScope===mode)+'">'+label+'</button>';
 return '<div class="exercise-filters" aria-label="Filtrer selon mon matériel"><div class="exercise-switch" role="group" aria-label="Exercices affichés">'+button('compatible','Mon matériel')+button('all','Tous les exercices')+'</div><p class="exercise-count" role="status">'+count+' / '+total+' exercices</p></div>';
}

const exerciseViewId=e=>'muscu-exercise-'+e.groupId+'-'+e.id;
const exerciseBy=id=>EXERCISES.find(e=>exerciseViewId(e)===id)||null;
function exerciseRow(e){return '<li><button type="button" class="exercise-row" data-view="'+esc(exerciseViewId(e))+'">'+esc(e.name)+'</button></li>'}

function muscleBack(id,text){return '<button type="button" class="btn secondary small" data-view="'+esc(id)+'"><span class="arrow" aria-hidden="true">‹</span> '+esc(text)+'</button>'}
function musclePhoto(g){return '<img src="'+esc(g.image)+'" alt="" width="900" height="600" decoding="async">'}
function muscleCard(g){return '<button type="button" class="muscle-card" data-view="'+muscleViewId(g)+'" aria-label="'+esc(g.name)+'">'+musclePhoto(g)+'<span class="muscle-name">'+esc(g.name)+'</span></button>'}
function muscleLibrary(){
 return appNav()+'<section class="muscle-library" aria-labelledby="stepHeading"><div class="muscle-head"><h1 id="stepHeading" tabindex="-1">Bibliothèque d’exercices</h1>'+muscleBack('musculation','Retour à la musculation')+'</div><div class="muscle-grid" aria-label="Groupes musculaires">'+MUSCLE_GROUPS.map(muscleCard).join('')+'</div></section>';
}
function muscleGroupPage(g){
 const exercises=EXERCISES.filter(e=>e.groupId===g.id);
 const photo='<div class="muscle-detail-photo">'+musclePhoto(g)+'<h1 class="muscle-name" id="stepHeading" tabindex="-1">'+esc(g.name)+'</h1></div>';
 const visible=exerciseScope==='all'?exercises:exercises.filter(compatibleExercise);
 const rows=visible.length?'<ul class="exercise-list" aria-label="Exercices — '+esc(g.name)+'">'+visible.map(exerciseRow).join('')+'</ul>':'<div class="muscle-empty" role="status">Aucun exercice correspondant au matériel de ton profil. Affiche tous les exercices pour découvrir les autres variantes ou modifie ton profil.</div>';
 const body=exercises.length?'<div class="muscle-detail-layout">'+photo+'<div class="exercise-column">'+exerciseFilters(visible.length,exercises.length)+rows+'</div></div>':photo+'<div class="muscle-empty" role="status">Les exercices de ce groupe seront ajoutés progressivement.</div>';
 return appNav()+'<section class="muscle-detail" aria-labelledby="stepHeading"><div class="muscle-head">'+muscleBack('muscu-library','Retour aux groupes musculaires')+'</div>'+body+'</section>';
}
function exerciseGear(e,missing,availability){
 return '<div class="exercise-gear"><h2>Matériel nécessaire</h2><p>'+esc(e.gear)+'</p><p class="exercise-availability'+(missing.length?' unavailable':'')+'">'+esc(availability)+'</p></div>';
}
function exerciseDemonstration(sheet){
 const d=sheet.demonstration;
 if(!d)return '<div class="exercise-panel" role="status">Démonstration à venir.</div>';
 return '<figure class="exercise-demo"><video class="exercise-video" id="exerciseDemo" width="'+d.width+'" height="'+d.height+'" controls muted loop playsinline preload="metadata" poster="'+esc(d.poster)+'" aria-label="'+esc(d.label)+'"><source src="'+esc(d.src)+'" type="'+esc(d.type)+'">Ton navigateur ne peut pas lire cette démonstration.</video><figcaption>Face et profil · Démonstration en boucle</figcaption></figure>';
}
function exerciseExample(example){
 if(!example)return '';
 const columns=[['Séries',example.sets],['Répétitions',example.reps],['Repos',example.rest],['Tempo',example.tempo]];
 return '<section class="exercise-panel exercise-example"><div class="exercise-panel-heading"><h2>Repères de séance</h2><span>Exemple à adapter</span></div><dl class="exercise-metrics">'+columns.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl></section>';
}
function exercisePage(e){
 const group=MUSCLE_GROUPS.find(g=>g.id===e.groupId);
 const missing=missingEquipment(e);
 const availability=missing.length?'Matériel non renseigné : '+missing.map(k=>desc('equipment',k)).join(' · '):'Compatible avec le matériel de ton profil.';
 const sheet=ATLAS_EXERCISE_SHEETS[e.groupId+'/'+e.id];
 const head=appNav()+'<section class="muscle-detail exercise-detail" aria-labelledby="stepHeading"><div class="muscle-head">'+muscleBack(muscleViewId(group),'Retour — '+group.name)+'</div><div class="exercise-title"><h1 id="stepHeading" tabindex="-1">'+esc(e.name)+'</h1>'+(sheet?'<p>'+esc(sheet.summary)+'</p>':'')+'</div>';
 const gear=exerciseGear(e,missing,availability);
 if(!sheet)return head+gear+'<div class="muscle-empty" role="status">Démonstration et fiche technique à venir.</div></section>';
 const muscles='<section class="exercise-panel"><h2>Muscles sollicités</h2><div class="exercise-muscles">'+sheet.muscles.map(m=>'<span>'+esc(m)+'</span>').join('')+'</div><p class="exercise-movement">'+esc(sheet.movement)+'</p></section>';
 const steps='<section class="exercise-panel"><h2>Exécution du mouvement</h2><ol class="exercise-steps">'+sheet.steps.map(step=>'<li><div><h3>'+esc(step.title)+'</h3><p>'+esc(step.text)+'</p></div></li>').join('')+'</ol></section>';
 const errors='<section class="exercise-panel exercise-errors"><h2>Erreurs à éviter</h2><ul>'+sheet.errors.map(error=>'<li>'+esc(error)+'</li>').join('')+'</ul></section>';
 const advice='<section class="exercise-panel exercise-tip"><h2>Conseil du coach</h2><p>'+esc(sheet.tip)+'</p></section>';
 const source=sheet.source?'<p class="exercise-source">Référence technique : <a href="'+esc(sheet.source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(sheet.source.name)+'</a></p>':'';
 return head+'<div class="exercise-sheet-grid"><div class="exercise-sheet-primary">'+exerciseDemonstration(sheet)+exerciseExample(sheet.example)+advice+'</div><div class="exercise-sheet-secondary">'+gear+muscles+steps+errors+'</div></div>'+source+'</section>';
}

function appContent(){if(activeView==='home')return home();if(activeView==='programme')return programmePage();if(activeView==='muscu-library')return muscleLibrary();const group=muscleGroupBy(activeView);if(group)return muscleGroupPage(group);const exercise=exerciseBy(activeView);if(exercise)return exercisePage(exercise);const h=hubBy(activeView);if(h)return renderHub(h);const c=hubChildBy(activeView);if(c)return renderHubChild(c);const m=moduleBy(activeView);return m?modulePage(m):home()}
function routeView(id){if(!state.completed)return;if(!['home','programme','profile'].includes(id)&&!moduleBy(id)&&!hubBy(id)&&!hubChildBy(id)&&!muscleGroupBy(id)&&!exerciseBy(id))return;if(id==='home'||id==='profile'||id==='musculation')exerciseScope='compatible';activeView=id;render(true)}

function dashboard(){
 const d=state.data;return '<div class="dash-head"><div><div class="status-text">✓ Profil créé</div><h1 tabindex="-1" id="stepHeading">Bonjour '+esc(d.name)+' !</h1><p class="tiny">Retrouve et ajuste ton profil sportif.</p></div><div class="avatar" aria-hidden="true">'+esc(d.name.trim().slice(0,1).toUpperCase())+'</div></div><div class="summary-banner"><div class="banner-copy"><div class="eyebrow">Ton objectif principal</div><h2>'+esc(desc('goals',d.priority))+'</h2><p>'+esc(d.goals.length>1?'Objectifs complémentaires : '+d.goals.filter(x=>x!==d.priority).map(x=>desc('goals',x)).join(', '):'Ton objectif pour les prochaines séances.')+'</p></div><img class="banner-photo" src="'+PHOTO+'" alt="Athlète ATLAS"></div><div class="metrics"><div class="metric"><small>Séances / semaine</small><strong>'+esc(d.days)+'</strong></div><div class="metric"><small>Durée / séance</small><strong class="range">'+esc(durationText(d.duration))+' <span style="font-size:16px">min</span></strong></div><div class="metric"><small>Niveau</small><strong class="label-size">'+esc(desc('level',d.level))+'</strong></div></div>'+cards()+'<div class="coach-box"><div class="coach-icon" aria-hidden="true">✦</div><div><strong>Coach personnalisé — à venir</strong><p>Ton profil est prêt à être utilisé par le futur moteur de programme. Aucun programme ni service d’IA n’est encore connecté dans cette version.</p></div></div><div class="actions"><button class="btn secondary small" data-action="export">Exporter mon profil (JSON)</button><button class="btn small" data-action="import">Importer un profil</button><button class="btn danger small" data-action="reset">Réinitialiser</button></div><p class="tiny">Le fichier JSON contient tes réponses personnelles. Conserve-le dans un endroit sûr.</p>'
}
function render(focus=false){
 const nav=$('#sideNav');nav.innerHTML=STEPS.map((n,i)=>{let done=state.completed||i<state.step,active=!state.completed&&i===state.step,allowed=state.completed||i<=state.furthest;return '<button class="side-btn '+(done?'done ':'')+(active?'active ':'')+(allowed?'available':'')+'" data-nav="'+i+'" '+(!allowed?'disabled':'')+' '+(active?'aria-current="step"':'')+'><span class="stepnum">'+(done?'✓':String(i+1).padStart(2,'0'))+'</span><span class="nav-title">'+esc(n)+'</span>'+(active?'<span class="nav-arrow">›</span>':'')+'</button>'}).join('');
 const main=$('#main'),appMode=state.completed&&activeView!=='profile';main.classList.toggle('dashboard',state.completed);main.classList.toggle('app-main',appMode);$('.shell').classList.toggle('app-shell',appMode);
 if(state.completed){$('#content').innerHTML=appMode?appContent():'<button type="button" class="btn secondary small profile-back" data-view="home"><span class="arrow" aria-hidden="true">‹</span> Retour à l’accueil</button>'+dashboard();$('#footer').innerHTML=''}
 else{
 const pct=Math.round((state.step+1)/6*100);
 $('#progressLabel').textContent='Étape '+(state.step+1)+' sur 6 · '+STEPS[state.step];$('#percent').textContent=pct+' %';$('#progress').setAttribute('aria-valuenow',pct);$('#progress').innerHTML=STEPS.map((_,i)=>'<span class="'+(i<state.step?'filled':i===state.step?'current':'')+'"></span>').join('');
 $('#mobileHero').classList.toggle('hide',state.step!==0);
 $('#content').innerHTML=stepContent()+'<div id="error" class="error" role="alert"></div>';
 $('#footer').innerHTML=(editMode?'<button class="btn" data-action="cancel">Annuler</button>':state.step>0?'<button class="btn" data-action="back"><span class="arrow">‹</span> Retour</button>':'<button class="btn" data-action="import">Importer</button>')+'<div class="footer-right"><span class="footer-hint">'+(state.step===5?'Vérifie tes informations':'Enregistrement local')+'</span><button class="btn primary" data-action="next">'+(state.step===5?'Enregistrer mon profil':editMode?'Valider':'Continuer')+' <span class="arrow">'+(state.step===5?'✓':'›')+'</span></button></div>'
 }
 const demo=$('#exerciseDemo');
 if(demo&&typeof demo.play==='function'&&!(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)){demo.muted=true;demo.play().catch(()=>{});}
 if(focus){window.scrollTo({top:0,behavior:'instant'});requestAnimationFrame(()=>$('#stepHeading')?.focus({preventScroll:true}))}
}
function setError(msg){const el=$('#error');if(el){el.textContent=msg;el.classList.toggle('visible',Boolean(msg));if(msg)el.scrollIntoView({block:'nearest',behavior:'smooth'})}}
let editBackup=null;
function edit(i){if(state.completed){activeView='profile';editBackup=JSON.parse(JSON.stringify(state));editMode=true;state.completed=false;state.step=i;state.furthest=5;render(true)}else{state.step=i;if(!editMode)persist();render(true)}}
function choiceChange(key,val){
 const d=state.data,multi=['goals','equipment','restrictions','activities','preferredDays'].includes(key);
 if(multi){
 const a=d[key],has=a.includes(val);if(key==='restrictions'&&!has&&['none','private'].includes(val)){d[key]=[val]}else{d[key]=has?a.filter(x=>x!==val):[...a.filter(x=>key!=='restrictions'||!['none','private'].includes(x)),val]}
 if(key==='goals'){if(d.goals.length===1)d.priority=d.goals[0];else if(!d.goals.includes(d.priority))d.priority=''}
 }else d[key]=val;
 if(!editMode)persist();
 // Rebuild goals section only when the priority selector changes; retain focus and scroll.
 if(key==='goals'){const y=window.scrollY;render();window.scrollTo(0,y);const clicked=Array.from(document.querySelectorAll('[data-choice="goals"]')).find(e=>e.dataset.value===val);clicked?.focus({preventScroll:true})}
 else{document.querySelectorAll('[data-choice="'+key+'"]').forEach(el=>{const active=multi?d[key].includes(el.dataset.value):d[key]===el.dataset.value;el.classList.toggle(el.classList.contains('chip')?'active':'selected',active);el.setAttribute('aria-pressed',String(active))})}
 setError('');
}
function next(){
 const msg=validate(state.step);if(msg){setError(msg);return}
 if(editMode&&state.step!==5){const bad=validateAll();if(bad){state.step=bad.step;render(true);setError(bad.message);return}state.completed=true;state.savedAt=new Date().toISOString();editMode=false;editBackup=null;persist();render(true);notify('Profil mis à jour.');return}
 if(state.step===5){const bad=validateAll();if(bad){state.step=bad.step;render(true);setError(bad.message);return}state.completed=true;state.savedAt=new Date().toISOString();editMode=false;editBackup=null;persist();render(true);notify(storageOK?'Profil enregistré.':'Profil créé — exporte-le pour le conserver.');return}
 state.step++;state.furthest=Math.max(state.furthest,state.step);persist();render(true)
}
function navigate(i){if(state.completed){edit(i);return}if(editMode){state.step=i;render(true);return}if(i<=state.furthest){if(i>state.step){for(let j=0;j<i;j++){const e=validate(j);if(e){state.step=j;render(true);setError(e);return}}}state.step=i;persist();render(true)}}
function cancelEdit(){if(editBackup){state=editBackup;editBackup=null;editMode=false;persist();render(true)}}
function exportProfile(){const blob=new Blob([JSON.stringify({schema:1,data:state.data,completed:state.completed,savedAt:state.savedAt},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ATLAS_Profil_'+state.data.name.replace(/[^\p{L}\p{N}-]/gu,'_')+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);notify('Export du profil lancé.')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.exerciseScope){if(muscleGroupBy(activeView)&&['all','compatible'].includes(b.dataset.exerciseScope)){exerciseScope=b.dataset.exerciseScope;render();$('#content [data-exercise-scope="'+exerciseScope+'"]')?.focus({preventScroll:true});}return}if(b.dataset.view){routeView(b.dataset.view);return}if(b.dataset.choice){choiceChange(b.dataset.choice,b.dataset.value);return}if(b.dataset.edit!==undefined){edit(Number(b.dataset.edit));return}if(b.dataset.nav!==undefined){navigate(Number(b.dataset.nav));return}switch(b.dataset.action){case'next':next();break;case'back':if(editMode){cancelEdit();break}state.step=Math.max(0,state.step-1);persist();render(true);break;case'cancel':cancelEdit();break;case'export':exportProfile();break;case'import':$('#importInput').click();break;case'reset':if(confirm('Effacer ce profil de cet appareil et recommencer ?')){state={schema:1,data:init(),step:0,furthest:0,completed:false,savedAt:null};activeView='home';exerciseScope='compatible';editMode=false;editBackup=null;persist();render(true);notify('Profil réinitialisé.')}break}});
document.addEventListener('input',e=>{const k=e.target.dataset.field;if(k){state.data[k]=e.target.value;if(!editMode)persist();setError('')}});
document.addEventListener('change',e=>{const k=e.target.dataset.field;if(k){state.data[k]=e.target.value;if(!editMode)persist();setError('')}});
document.querySelector('#importInput').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>100000)throw new Error('Fichier trop volumineux.');const j=JSON.parse(await f.text());if(j.schema!==1||!j.data)throw new Error('Format non reconnu.');const d=sanitize(j.data);const bad=validateAll(d);if(bad)throw new Error(bad.message);if((state.completed||state.data.name)&&!confirm('Remplacer le profil actuel par celui du fichier ?'))return;state={schema:1,data:d,step:5,furthest:5,completed:true,savedAt:new Date().toISOString()};activeView='home';exerciseScope='compatible';editMode=false;editBackup=null;persist();render(true);notify('Profil importé.')}catch(err){notify('Import impossible : '+(err.message||'fichier invalide'))}});
readLocal();render();
})();
