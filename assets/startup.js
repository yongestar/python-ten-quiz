const intro=document.querySelector('#startup-intro');
if(intro){
  if(typeof playSound==='function')playSound(design.soundEvents?.['startup/reveal/enter']||'轻鸣');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){intro.remove()}
  else{setTimeout(()=>{intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),240)},1120)}
}
