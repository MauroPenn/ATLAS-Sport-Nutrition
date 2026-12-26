
(() => {
 'use strict';
 const dlg=document.getElementById('coachWelcome'), heading=document.getElementById('coachHeading'), next=document.getElementById('coachContinue'), replay=document.getElementById('coachReplay');
 const voice=document.getElementById('coachAudio'), voiceBtn=document.getElementById('coachVoice'), voiceText=document.getElementById('coachVoiceText');
 const parts=[document.getElementById('top'),document.querySelector('.shell')];
 const key='atlas.coach.welcome.v1';
 let seen=false, active=false, previousFocus=null, voiceStatus='idle', playId=0;
 try{seen=localStorage.getItem(key)==='seen'}catch(e){}
 function profileComplete(){return document.getElementById('main').classList.contains('dashboard')}
 function firstStep(){return (document.getElementById('progressLabel').textContent||'').startsWith('Étape 1 sur 6')}
 function setVoiceState(s){voiceStatus=s;if(voiceBtn){voiceBtn.classList.toggle('is-speaking',s==='playing');voiceBtn.setAttribute('aria-pressed',String(s==='playing'||s==='pending'));voiceText.textContent=s==='playing'||s==='pending'?'Arrêter la voix':'Écouter le coach'}}
 function stopVoice(){playId++;if(voice){voice.pause();try{voice.currentTime=0}catch(e){}}setVoiceState('idle')}
 function playVoice(){
   if(!voice)return;
   stopVoice();
   const token=++playId;
   voice.volume=.9;setVoiceState('pending');
   try{Promise.resolve(voice.play()).then(()=>{if(token===playId)setVoiceState('playing')}).catch(()=>{if(token===playId)setVoiceState('idle')})}catch(e){if(token===playId)setVoiceState('idle')}
 }
 function shouldAutoPlay(){return true}
 function show(manual=false){
   if(active)return;
   if(!manual&&(seen||profileComplete()||!firstStep()))return;
   active=true;previousFocus=document.activeElement;
   next.innerHTML=(profileComplete()?'Retour à mon espace':firstStep()?'Commencer mon profil':'Reprendre mon profil')+' <span aria-hidden="true" class="arrow">›</span>';
   dlg.hidden=false;dlg.classList.add('is-open');dlg.setAttribute('aria-hidden','false');
   parts.forEach(e=>{if(e)e.inert=true});document.body.classList.add('intro-active');
   heading.focus({preventScroll:true});
   if(shouldAutoPlay())playVoice();
 }
 function close(){
   if(!active)return;
   stopVoice();active=false;seen=true;
   try{localStorage.setItem(key,'seen')}catch(e){}
   dlg.hidden=true;dlg.classList.remove('is-open');dlg.setAttribute('aria-hidden','true');
   parts.forEach(e=>{if(e)e.inert=false});document.body.classList.remove('intro-active');
   const target=previousFocus&&previousFocus!==document.body?previousFocus:document.getElementById('stepHeading');
   if(target&&typeof target.focus==='function')target.focus({preventScroll:true});previousFocus=null;
 }
 next.addEventListener('click',close);
 replay.addEventListener('click',()=>show(true));
 document.addEventListener('atlas:intro-ended',()=>show(false));
 if(voiceBtn)voiceBtn.addEventListener('click',()=>{if(voiceStatus==='playing'||voiceStatus==='pending')stopVoice();else playVoice()});
 if(voice)voice.addEventListener('ended',()=>setVoiceState('idle'));
 document.addEventListener('keydown',e=>{
   if(!active)return;
   if(e.key==='Escape'){e.preventDefault();close()}
   if(e.key==='Tab'){e.preventDefault();const controls=voiceBtn?[voiceBtn,next]:[next];const i=controls.indexOf(document.activeElement);controls[(i+(e.shiftKey?-1:1)+controls.length)%controls.length].focus({preventScroll:true})}
 });
})();
