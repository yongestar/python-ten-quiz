for (const question of questions) {
  if (question.code && question.title.endsWith("\n" + question.code)) {
    question.title = question.title.slice(0, -question.code.length - 1).trimEnd();
  }
}
const byId=new Map(questions.map(q=>[q.id,q]));
function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function pick(list,n){const a=list.slice();for(let i=0;i<Math.min(n,a.length);i++){const j=i+Math.floor(Math.random()*(a.length-i));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
const keyCache=new Map();
function dailyKey(q){if(!keyCache.has(q.id))keyCache.set(q.id,templateKey(q));return keyCache.get(q.id)}
function newDaily(bank,wrong,days={},day=localDay()){
  const last=new Map(),seen=new Map(),groups=new Map(),count=new Map();
  for(const date of Object.keys(days).filter(d=>d<day).sort()){
    const run=days[date];
    for(const id of run.ids){const q=byId.get(id);if(q)last.set(dailyKey(q),date)}
    for(const id of run.ids.slice(0,run.answers.length))seen.set(id,date);
  }
  const errors=Object.keys(wrong).filter(id=>byId.has(id)),reviewIds=pick(errors,2),ids=reviewIds.slice(),repeatIds=[];
  for(const id of reviewIds){const k=dailyKey(byId.get(id));count.set(k,(count.get(k)||0)+1)}
  for(const q of questions){if(q.bank!==bank||Object.hasOwnProperty.call(wrong,q.id))continue;const k=dailyKey(q);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q.id)}
  const cutoff=new Date(day+'T12:00:00');cutoff.setDate(cutoff.getDate()-7);const recentStart=localDay(cutoff);
  while(ids.length<10&&groups.size){
    let best=null,keys=[];
    for(const [k,pool] of groups){const date=last.get(k)||'';const unseen=pool.some(id=>!seen.has(id))?'0':'1';const rank=[count.get(k)||0,date>=recentStart?'1'+date+unseen:'0'+unseen+date].join('|');if(best===null||rank<best){best=rank;keys=[k]}else if(rank===best)keys.push(k)}
    const k=keys[Math.floor(Math.random()*keys.length)],pool=groups.get(k);let eligible=pool.filter(id=>!seen.has(id));
    if(!eligible.length){const oldest=pool.reduce((d,id)=>seen.get(id)<d?seen.get(id):d,'9999');eligible=pool.filter(id=>seen.get(id)===oldest)}
    const id=eligible[Math.floor(Math.random()*eligible.length)];ids.push(id);if(seen.has(id))repeatIds.push(id);count.set(k,(count.get(k)||0)+1);pool.splice(pool.indexOf(id),1);if(!pool.length)groups.delete(k);
  }
  return {bank,ids:pick(ids,ids.length),reviewIds,repeatIds,answers:[]};
}
function grade(data,id,answer){const q=byId.get(id),ok=q.answer===answer,was=Object.hasOwnProperty.call(data.wrong,id);if(ok)delete data.wrong[id];else data.wrong[id]=true;return {ok,was}}
function commitDaily(data,day,index,answer){const run=data.days[day];if(!run||run.answers.length!==index||index>=run.ids.length)return null;const id=run.ids[index],result=grade(data,id,answer);run.answers.push(answer);const first=run.answers.length===10&&!data.stamps[day];if(first)data.stamps[day]=true;return {...result,first}}
