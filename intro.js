
(() => {
 'use strict';
 const intro=document.getElementById('atlasIntro'), art=document.getElementById('introArt'), replay=document.getElementById('introReplay');
 const thunder=document.getElementById('introThunder'), gate=document.getElementById('introLaunchGate'), launch=document.getElementById('introLaunch');
 const lightning=document.getElementById('introLightning');
 const ink=lightning?.getContext('2d');
 const appParts=[document.getElementById('top'),document.querySelector('.shell')];
 const reduce=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const readingTime=6000,transitionTime=420;
 let timer=null,closingTimer=null,watchdog=null,shown=false,started=false,closing=false,previousFocus=null,playToken=0;
 // Coordonnées du poster 941 × 1672 : les éclairs parcourent le ciel
 // d'un bout à l'autre. Le globe et le Titan occultent réellement le trait.
 const strikes=[
   {at:.78,span:.98,strength:1,
    clouds:[[88,450,235],[755,609,220]],
    trunk:[[50,-25],[73,66],[45,128],[93,187],[57,239],[96,308],[61,361],[119,422],[91,478],[175,522],[147,573],[237,616],[286,586],[361,654],[418,622],[491,684],[565,635],[626,663],[690,607],[756,634],[804,577],[852,590],[905,530],[967,548]],
    forks:[
      {w:2.1,p:[[93,187],[19,218],[51,280],[-20,324]]},
      {w:2.0,p:[[96,308],[35,350],[76,395],[-20,433]]},
      {w:2.8,p:[[119,422],[179,438],[221,419],[293,465],[344,433]]},
      {w:1.75,p:[[91,478],[28,517],[62,570],[-25,613]]},
      {w:2.65,p:[[147,573],[114,626],[155,654],[88,685],[-15,730]]},
      {w:1.15,p:[[114,626],[57,627],[32,659]]},
      {w:2.45,p:[[237,616],[265,667],[221,701],[180,712]]},
      {w:2.6,p:[[626,663],[677,709],[736,694],[790,740],[845,714],[943,748]]},
      {w:1.4,p:[[736,694],[752,665],[803,666],[850,645]]},
      {w:2.3,p:[[690,607],[721,556],[784,548],[823,499],[906,476],[961,407]]},
      {w:1.45,p:[[823,499],[849,453],[914,431],[957,368]]},
      {w:2.15,p:[[804,577],[852,630],[910,620],[962,653]]}
    ]},
   {at:2.08,span:.94,strength:.88,
    clouds:[[867,376,205],[680,755,205],[177,696,165]],
    trunk:[[900,-18],[870,64],[908,110],[875,163],[919,231],[884,279],[922,344],[868,413],[910,460],[838,526],[864,581],[793,607],[747,671],[686,646],[627,710],[573,694],[511,748],[441,688],[379,724],[311,664],[241,705],[175,663],[101,688],[41,635],[-25,653]],
    forks:[
      {w:2.2,p:[[908,110],[948,154],[930,200],[964,254]]},
      {w:1.7,p:[[919,231],[872,247],[846,290],[815,310]]},
      {w:2.5,p:[[868,413],[819,420],[787,453],[735,444]]},
      {w:2.3,p:[[910,460],[942,502],[923,557],[973,580]]},
      {w:2.45,p:[[793,607],[835,651],[899,632],[964,690]]},
      {w:2.7,p:[[747,671],[760,730],[821,758],[849,825],[943,860]]},
      {w:1.45,p:[[821,758],[881,742],[915,766]]},
      {w:2,p:[[627,710],[603,767],[548,790],[505,843]]},
      {w:1.8,p:[[241,705],[204,747],[148,728],[107,770],[-16,785]]},
      {w:1.3,p:[[101,688],[72,741],[22,720],[-20,745]]}
    ]}
 ];
 // Masque d'occlusion dans le repère du visuel d'origine.
 // Le cercle terrestre et le corps du Titan sont traités séparément :
 // on retire l'éclair et son halo à ces endroits, sans retoucher l'image.
 const planetMask='M 235 -12 C 160 49 112 157 112 257 C 108 385 179 477 277 524 C 364 569 476 595 575 566 C 700 548 786 470 830 367 C 884 241 858 83 758 -12 Z';
 const titanMask='M 148 209 C 140 220 132 236 126 261 C 114 279 119 301 135 322 L 138 350 C 137 373 128 394 139 425 C 154 464 182 486 216 513 C 246 538 280 552 311 548 C 317 577 325 606 332 630 L 350 656 L 335 676 C 310 698 293 712 287 731 C 279 750 285 758 298 763 L 269 777 C 228 773 193 774 173 797 L 158 810 L 125 817 L 109 828 L 76 835 L 57 860 L 50 891 L 60 897 L 89 875 L 130 871 L 145 885 L 119 897 L 142 913 L 185 917 L 194 946 L 166 993 L 148 1020 L 114 1072 L 93 1118 L 76 1172 L 53 1234 L 31 1300 L 8 1321 L 91 1322 L 108 1276 L 143 1221 L 163 1189 L 194 1159 L 239 1127 L 280 1150 L 336 1118 L 373 1085 L 416 1035 L 454 1038 L 493 1005 L 534 961 L 568 915 L 611 867 L 640 913 L 653 966 L 670 1012 L 706 1033 L 784 1031 L 805 1019 L 757 997 L 715 959 C 705 911 718 859 724 806 C 729 766 715 724 684 708 C 644 685 605 690 562 707 L 538 707 C 548 673 565 643 587 610 C 606 594 625 601 651 603 C 699 608 730 592 758 579 C 783 559 795 532 802 503 L 812 462 L 829 428 L 842 396 L 846 356 L 837 339 L 821 365 L 810 400 L 796 427 L 774 445 L 739 463 L 716 493 L 685 497 L 648 484 L 614 474 L 582 460 L 556 424 L 560 398 L 548 368 L 554 338 L 539 313 L 514 299 L 489 288 L 461 292 L 430 301 L 400 295 L 372 298 L 345 286 L 319 305 L 301 326 L 279 339 L 278 360 L 291 374 L 269 398 L 233 403 L 211 385 L 199 361 L 188 328 L 184 297 L 183 269 L 177 244 L 185 217 L 177 210 L 162 226 L 149 258 L 157 226 Z';
 function hideBehindSubject(){
   ink.save();ink.globalCompositeOperation='destination-out';ink.shadowBlur=0;ink.fillStyle='#000';
   ink.fill(new Path2D(planetMask));ink.fill(new Path2D(titanMask));
   ink.restore();
 }
 let lightningFrame=0,painted=-1,visualStart=0,audioClock=false;
 function resetLightning(){
   cancelAnimationFrame(lightningFrame);lightningFrame=0;painted=-1;
   if(lightning)lightning.style.opacity='0';
   if(ink)ink.clearRect(0,0,lightning.width,lightning.height);
 }
 function trace(points,coreWidth){
   const path=new Path2D();path.moveTo(...points[0]);
   // Micro-déviations déterministes entre les grands changements de direction :
   // évite le contour trop géométrique d'un pictogramme d'éclair.
   let seed=points[0][0]*91+points.length*41;
   const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
   for(let i=1;i<points.length;i++){
     const [ax,ay]=points[i-1],[bx,by]=points[i];
     const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1;
     const count=Math.max(2,Math.ceil(len/9));
     for(let j=1;j<count;j++){
       const q=j/count,jitter=(rand()-.5)*Math.min(15,len*.32);
       path.lineTo(ax+dx*q-dy/len*jitter,ay+dy*q+dx/len*jitter);
     }
     path.lineTo(bx,by);
   }
   ink.lineJoin='round';ink.lineCap='round';
   // Le coeur reste blanc, avec une lueur froide diffuse plutôt qu'un tube néon.
   for(const [width,color,blur] of [[coreWidth*4.2,'rgba(125,181,255,.10)',28],[coreWidth*2.15,'rgba(184,216,255,.22)',7],[coreWidth,'rgba(252,252,255,.98)',0]]){
     ink.lineWidth=width;ink.strokeStyle=color;ink.shadowColor='#9ed2ff';ink.shadowBlur=blur;ink.stroke(path);
   }
   ink.shadowBlur=0;
 }
 function drawStrike(strike){
   ink.clearRect(0,0,lightning.width,lightning.height);
   // Halo limité aux nuages, sans flash blanc plein écran.
   for(const [x,y,r] of strike.clouds){
     const glow=ink.createRadialGradient(x,y,0,x,y,r*1.65);
     glow.addColorStop(0,'rgba(177,211,255,.31)');
     glow.addColorStop(.4,'rgba(133,180,238,.13)');
     glow.addColorStop(1,'rgba(107,161,228,0)');
     ink.fillStyle=glow;ink.fillRect(0,0,lightning.width,lightning.height);
   }
   strike.forks.forEach(f=>trace(f.p,f.w));
   trace(strike.trunk,5.4);
   hideBehindSubject();
 }
 function animateLightning(now){
   if(!shown||!started||closing||reduce()||!ink){resetLightning();return}
   // Synchronisation avec la lecture réelle, y compris si le son démarre en retard.
   const t=audioClock&&!thunder.error?thunder.currentTime:(now-visualStart)/1000;
   const idx=strikes.findIndex(s=>t>=s.at&&t<s.at+s.span);
   if(idx<0)lightning.style.opacity='0';
   else{
     const s=strikes[idx],age=t-s.at;
     if(painted!==idx){drawStrike(s);painted=idx}
     const attack=Math.min(1,age/.065);
     const decay=Math.exp(-Math.max(0,age-.12)*3.65);
     const tail=Math.min(1,Math.max(0,(s.span-age)/.16));
     lightning.style.opacity=String(attack*decay*tail*s.strength);
   }
   if(t<strikes[strikes.length-1].at+strikes[strikes.length-1].span)lightningFrame=requestAnimationFrame(animateLightning);
   else resetLightning();
 }
 function startLightning(withSound){
   resetLightning();
   if(!ink||reduce())return;
   visualStart=performance.now();audioClock=withSound;
   lightningFrame=requestAnimationFrame(animateLightning);
 }
 thunder.volume=.8;
 intro.style.setProperty('--atlas-splash-image','url("'+art.src+'")');
 function stopSound(){resetLightning();playToken++;clearTimeout(watchdog);thunder.pause();try{thunder.currentTime=0}catch(e){}}
 function unlock(){appParts.forEach(el=>{if(el)el.inert=false});document.body.classList.remove('intro-active')}
 function finish(){
   if(!shown)return;
   clearTimeout(timer);clearTimeout(closingTimer);stopSound();shown=false;started=false;closing=false;
   intro.hidden=true;intro.setAttribute('aria-hidden','true');gate.hidden=true;
   intro.classList.remove('is-playing','is-closing');unlock();
   const target=previousFocus&&previousFocus!==document.body?previousFocus:document.getElementById('stepHeading');
   if(target&&typeof target.focus==='function')target.focus({preventScroll:true});previousFocus=null;
   if(typeof CustomEvent==='function'&&typeof document.dispatchEvent==='function')document.dispatchEvent(new CustomEvent('atlas:intro-ended'));
 }
 function close(){
   if(!shown||!started||closing)return;
   clearTimeout(timer);resetLightning();closing=true;intro.classList.add('is-closing');
   if(reduce())finish();else closingTimer=setTimeout(finish,transitionTime);
 }
 function beginVisual(withSound=false){
   if(!shown||started)return;
   clearTimeout(watchdog);started=true;gate.hidden=true;
   intro.classList.remove('is-playing');void intro.offsetWidth;intro.classList.add('is-playing');
   intro.focus({preventScroll:true});
   startLightning(withSound);
   timer=setTimeout(close,reduce()?readingTime+transitionTime:readingTime);
 }
 function fallback(token,fromGesture){
   if(token!==playToken||!shown||started)return;
   stopSound();
   // If the actual launch gesture still fails (e.g. unavailable sound), don't lock the app.
   // The full non-skippable visual intro still runs, without sound.
   if(fromGesture){beginVisual();return}
   gate.hidden=false;launch.focus({preventScroll:true});
 }
 function attempt(fromGesture=false){
   if(!shown||started)return;
   stopSound();const token=++playToken;
   gate.hidden=true;
   try{
     const p=thunder.play();
     watchdog=setTimeout(()=>fallback(token,fromGesture),1500);
     Promise.resolve(p).then(()=>{
       if(token!==playToken||!shown||started)return;
       clearTimeout(watchdog);beginVisual(true);
     }).catch(()=>fallback(token,fromGesture));
   }catch(e){fallback(token,fromGesture)}
 }
 function show(fromGesture=false){
   if(shown)return;
   clearTimeout(timer);clearTimeout(closingTimer);
   shown=true;started=false;closing=false;previousFocus=document.activeElement;
   intro.hidden=false;intro.setAttribute('aria-hidden','false');gate.hidden=true;
   intro.classList.remove('is-playing','is-closing');document.body.classList.add('intro-active');
   appParts.forEach(el=>{if(el)el.inert=true});intro.focus({preventScroll:true});
   attempt(fromGesture);
 }
 launch.addEventListener('click',()=>attempt(true));
 replay.addEventListener('click',()=>show(true));
 document.addEventListener('keydown',e=>{
   if(!shown)return;
   if(e.key==='Escape'){e.preventDefault();return}
   if(e.key==='Tab'){e.preventDefault();(gate.hidden?intro:launch).focus({preventScroll:true})}
 });
 show(false);
})();

