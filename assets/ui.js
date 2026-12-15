const app=document.querySelector('#app'),key='python-journal-v1';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let data={days:{},wrong:{},stamps:{}},broken=false,noticeText='';
try{const saved=localStorage.getItem(key);if(saved)data=JSON.parse(saved)}catch(e){broken=true;noticeText='本机记录无法读取，当前练习不会覆盖原记录。'}
let day=localDay(),screen='home',bank=null,position=0,reviewId=null,last=null,month=new Date(new Date().getFullYear(),new Date().getMonth(),1);
let splitDrag=null;
const names={basic:'基础题库',focus:'重点题库'};
function store(){if(broken)return;try{localStorage.setItem(key,JSON.stringify(data))}catch(e){noticeText='设备未能保存进度；本次练习仅在当前窗口有效。'}}
function btn(action,label,cls='primary'){return '<button class="'+cls+'" data-act="'+action+'">'+label+'</button>'}
function todayRun(){return data.days[day]}
function show(next,kind){screen=next;draw();window.scrollTo(0,0);if(kind)feedback(kind,true)}
function checkDay(){const now=localDay();if(day===now)return false;day=now;bank=null;last=null;month=new Date(new Date().getFullYear(),new Date().getMonth(),1);screen='home';draw();return true}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDay()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-bank],[data-answer]');
 if(!b||checkDay())return;
 const act=b.dataset.act,r=todayRun();
 if(b.dataset.bank){
  const chosen=b.dataset.bank;let cur=todayRun();
  if(!cur||(!cur.answers.length&&cur.bank!==chosen)){data.days[day]=newDaily(chosen,data.wrong,data.days,day);store();cur=todayRun()}
  bank=cur.bank;noticeText='';position=cur.answers.length;last=null;
  if(position>=cur.ids.length){month=new Date(new Date().getFullYear(),new Date().getMonth(),1);show('calendar','quiz/finish/calendar/checkin');return}
  show('quiz','home/button/tap/quiz');return
 }
 if(b.dataset.retry){reviewId=b.dataset.retry;last=null;show('retry','wrong/nav/switch/retry');return}
 if(b.dataset.answer!==undefined){
  if(last)return;
  const answer=Number(b.dataset.answer);
  const result=screen==='retry'?grade(data,reviewId,answer):commitDaily(data,day,position,answer);
  if(!result)return;
  last={...result,answer};store();
  if(screen==='retry'&&last.ok){draw();feedback('retry/quiz/correct/removed');setTimeout(()=>{if(screen==='retry'&&last?.ok&&last.was){last=null;show('wrong','removed/nav/switch/empty')}},520);return}
  draw();
  feedback((screen==='retry'?'retry':'quiz')+'/quiz/'+(last.ok?'correct/correct':'incorrect/incorrect'));
  if(!last.ok){feedback('incorrect/wrong/collect/incorrect');playErrorGlitch()}
  return
 }
 if(act==='wrong'){last=null;show('wrong','wrong/nav/switch/wrong');return}
 if(act==='advance'){
  if(!last)return;
  if(position>=r.ids.length-1){if(r.answers.length===10)data.stamps[day]=true;store();month=new Date(new Date().getFullYear(),new Date().getMonth(),1);last=null;show('calendar','quiz/finish/calendar/checkin');return}
  position++;last=null;show('quiz','correct/nav/switch/quiz');return
 }
 if(act==='prev'||act==='nextMonth'){month=new Date(month.getFullYear(),month.getMonth()+(act==='prev'?-1:1),1);draw();feedback('calendar/month/change/calendar');return}
 if(act==='replayStamp'){month=new Date(new Date().getFullYear(),new Date().getMonth(),1);draw();feedback('calendar/calendar/checkin/calendar');return}
 if(act==='calendar'){month=new Date(new Date().getFullYear(),new Date().getMonth(),1);show('calendar','calendar/nav/switch/calendar');return}
 if(act==='home'||act==='back'){last=null;show('home','calendar/nav/switch/home');return}
});
function moveSplit(e){const r=splitDrag.getBoundingClientRect();splitDrag.style.setProperty('--split-pos',Math.max(18,Math.min(82,(e.clientX-r.left)*100/r.width))+'%')}
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.outcome-split');if(!el)return;
 splitDrag=el;el.classList.add('manual');try{el.setPointerCapture(e.pointerId)}catch(_){}
 moveSplit(e);
});
document.addEventListener('pointermove',e=>{if(splitDrag)moveSplit(e)});
function releaseSplit(){if(!splitDrag)return;splitDrag.classList.remove('manual');splitDrag.style.removeProperty('--split-pos');splitDrag=null}
document.addEventListener('pointerup',releaseSplit);
document.addEventListener('pointercancel',releaseSplit);
document.addEventListener('lostpointercapture',releaseSplit);
function goBack(){if(screen==='home')return false;const back=screen==='retry'?'wrong':'home';last=null;show(back,back==='wrong'?'wrong/nav/switch/wrong':'calendar/nav/switch/home');return true}
draw();feedback('home/home/enter/home');
