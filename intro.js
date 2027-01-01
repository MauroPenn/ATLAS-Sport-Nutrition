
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
 // Positions en pixels de l'affiche originale 941 × 1672 : les éclairs
 // passent dans les nuages latéraux, à l'écart du Titan et du texte.
 // Les deux impacts correspondent aux attaques mesurées à 0,8 et 2,1 s.
 const strikes=[
   {at:.78,span:.78,strength:1,cloud:[65,287,145],
    trunk:[[48,-22],[61,30],[48,64],[77,105],[52,153],[65,187],[27,236],[45,267],[31,303],[67,349],[52,382],[95,435],[72,479],[101,517],[82,563],[109,599],[89,633]],
    forks:[
      [[61,30],[26,68],[37,93],[7,120],[-7,155]],
      [[52,153],[95,179],[88,203],[111,233],[98,259]],
      [[27,236],[10,265],[20,293],[-11,323]],
      [[67,349],[110,373],[93,396],[118,421]],
      [[72,479],[41,509],[52,536],[19,577],[-7,590]],
      [[101,517],[72,541],[61,583],[35,602]]
    ]},
   {at:2.08,span:.74,strength:.78,cloud:[904,355,142],
    trunk:[[917,-15],[900,48],[920,89],[886,129],[901,164],[880,207],[916,255],[895,295],[927,329],[901,379],[916,411],[878,455],[899,494],[868,539],[887,568],[860,591]],
    forks:[
      [[900,48],[934,72],[923,99],[950,130]],
      [[901,164],[934,183],[946,217]],
      [[916,255],[932,280],[944,306]],
      [[901,379],[868,401],[879,432],[852,457]],
      [[899,494],[930,513],[917,548],[945,576]]
    ]}
 ];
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
     const count=Math.max(2,Math.ceil(len/13));
     for(let j=1;j<count;j++){
       const q=j/count,jitter=(rand()-.5)*Math.min(13,len*.25);
       path.lineTo(ax+dx*q-dy/len*jitter,ay+dy*q+dx/len*jitter);
     }
     path.lineTo(bx,by);
   }
   ink.lineJoin='round';ink.lineCap='round';
   // Un halo diffus, un fil bleu pâle, puis le coeur blanc.
   for(const [width,color,blur] of [[coreWidth*2.7,'rgba(135,187,255,.13)',13],[coreWidth*1.6,'rgba(194,223,255,.38)',4],[coreWidth,'rgba(252,252,255,.98)',0]]){
     ink.lineWidth=width;ink.strokeStyle=color;ink.shadowColor='#9ed2ff';ink.shadowBlur=blur;ink.stroke(path);
   }
   ink.shadowBlur=0;
 }
 function drawStrike(strike){
   ink.clearRect(0,0,lightning.width,lightning.height);
   const [x,y,r]=strike.cloud;
   const glow=ink.createRadialGradient(x,y,0,x,y,r*1.65);
   glow.addColorStop(0,'rgba(130,192,255,.24)');glow.addColorStop(.36,'rgba(118,170,235,.10)');glow.addColorStop(1,'rgba(107,161,228,0)');
   ink.fillStyle=glow;ink.fillRect(0,0,lightning.width,lightning.height);
   strike.forks.forEach((f,i)=>trace(f,i===0?1.7:1.05));
   trace(strike.trunk,3.8);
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
     const decay=Math.exp(-Math.max(0,age-.095)*4.7);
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

