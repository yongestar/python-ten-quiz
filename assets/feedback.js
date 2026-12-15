const tracks={'确认':'confirmation_001.ogg','退回':'back_001.ogg','落下':'drop_001.ogg','轻鸣':'bong_001.ogg','轻点':'click1.wav'},players={};let soundAt=0;
if(typeof Audio!=='undefined')for(const name in tracks){players[name]=new Audio(tracks[name]);players[name].preload='auto'}
function playSound(name){
 const now=Date.now();if(name==='静音'||!tracks[name]||now-soundAt<90||typeof Audio==='undefined')return;
 soundAt=now;const names=name==='退回'?['退回','落下']:[name];
 for(const key of names){const audio=players[key]||(players[key]=new Audio(tracks[key]));audio.preload='auto';audio.volume=key==='轻鸣'?.42:key==='轻点'?.34:.9;try{audio.currentTime=0}catch(e){}try{const p=audio.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
}
function feedback(event,entering=false){
 const sound=design.soundEvents?.[event];if(sound)playSound(sound);
 if(!app.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const [,scope,trigger]=event.split('/'),items=design.motionPlan?.items||[];
 if(entering&&scope!=='nav'&&design.assignments.some(a=>a.dimension==='motion'&&a.scope==='global'&&a.trigger==='enter'&&a.value==='轻动效'))app.animate([{opacity:.7},{opacity:1}],{duration:180});
 const targets={'答题反馈动效':'.result','微交互':'.choices','错题归集动效':'.result.bad,.result.ok','打卡反馈动效':'.calendar-days .today','进度奖励动效':'.tile.progress .bar i.on:last-of-type'};
 const frames={'答题反馈动效':[{opacity:.45},{opacity:1}],'微交互':[{opacity:.55},{opacity:1}],'错题归集动效':[{opacity:.3,transform:'translateX(-8px)'},{opacity:1,transform:'none'}],'打卡反馈动效':[{transform:'scale(1.18) rotate(-8deg)'},{transform:'none'}],'进度奖励动效':[{transform:'scaleX(.1)'},{transform:'scaleX(1)'}]};
 for(const item of items.filter(i=>i.scope===scope&&i.trigger===trigger)){if(!targets[item.value])continue;for(const target of app.querySelectorAll(targets[item.value])){target.style.transformBox='fill-box';target.style.transformOrigin=item.scope==='reward'?'left':'center';target.animate(frames[item.value],{duration:item.duration})}}
}
function playErrorGlitch(){
 const main=document.querySelector('main');if(!main||typeof document.createElement!=='function'||!document.body||typeof document.body.append!=='function')return;
 document.querySelector('.signal-tear')?.remove();
 if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const rect=main.getBoundingClientRect(),fx=document.createElement('div');fx.className='signal-tear';fx.setAttribute('aria-hidden','true');fx.inert=true;
 for(const [top,bottom,dx] of [[13,82,9],[30,64,-12],[55,40,7],[81,15,-8]]){
  const band=document.createElement('div'),copy=main.cloneNode(true);copy.querySelectorAll('script').forEach(el=>el.remove());copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  band.className='signal-band';band.style.clipPath='inset('+top+'% 0 '+bottom+'% 0)';band.style.setProperty('--dx',dx+'px');Object.assign(copy.style,{position:'absolute',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',margin:'0'});band.append(copy);fx.append(band)
 }
 document.body.append(fx);setTimeout(()=>fx.remove(),340)
}
document.addEventListener('pointerdown',e=>{const button=e.target.closest('button,a,label.choice,[role=button]');if(!button)return;if(button.matches('label.choice'))return;
 if(button.matches('[data-bank],[data-act="wrong"]')){playSound('轻点');if(!app.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const item=design.motionPlan?.items?.find(i=>i.scope==='button'&&i.trigger==='tap'&&i.value==='弹性动效');if(item){button.style.transformBox='fill-box';button.style.transformOrigin='center';button.animate([{transform:'scale(1)'},{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:item.duration})}return}
 if(button.matches('[data-act="prev"],[data-act="nextMonth"]'))return;
 if(button.matches('[data-act]'))playSound('轻点')});
