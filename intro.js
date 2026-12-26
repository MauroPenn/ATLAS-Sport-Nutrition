
(() => {
 'use strict';
 const intro=document.getElementById('atlasIntro'), art=document.getElementById('introArt'), replay=document.getElementById('introReplay');
 const thunder=document.getElementById('introThunder'), gate=document.getElementById('introLaunchGate'), launch=document.getElementById('introLaunch');
 const appParts=[document.getElementById('top'),document.querySelector('.shell')];
 const reduce=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const readingTime=6000,transitionTime=420;
 let timer=null,closingTimer=null,watchdog=null,shown=false,started=false,closing=false,previousFocus=null,playToken=0;
 thunder.volume=.8;
 intro.style.setProperty('--atlas-splash-image','url("'+art.src+'")');
 function stopSound(){playToken++;clearTimeout(watchdog);thunder.pause();try{thunder.currentTime=0}catch(e){}}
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
   clearTimeout(timer);closing=true;intro.classList.add('is-closing');
   if(reduce())finish();else closingTimer=setTimeout(finish,transitionTime);
 }
 function beginVisual(){
   if(!shown||started)return;
   clearTimeout(watchdog);started=true;gate.hidden=true;
   intro.classList.remove('is-playing');void intro.offsetWidth;intro.classList.add('is-playing');
   intro.focus({preventScroll:true});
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
       clearTimeout(watchdog);beginVisual();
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
