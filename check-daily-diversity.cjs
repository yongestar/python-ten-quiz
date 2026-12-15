// Run from the review-android directory with Node.js.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({assert,console});
for(const f of ['banks','templates','study'])vm.runInContext(fs.readFileSync('assets/'+f+'.js','utf8'),ctx);
vm.runInContext(`
for(const bank of new Set(questions.map(q=>q.bank))){
 const qs=questions.filter(q=>q.bank===bank), available=new Set(qs.map(dailyKey)),days={},ever=new Set();let overlaps=0,previous=new Set(),seed=718;
 Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const wrong=Object.fromEntries(qs.slice(0,3).map(q=>[q.id,true]));
 for(let d=1;d<=28;d++){
  const day='2026-02-'+String(d).padStart(2,'0'),r=newDaily(bank,wrong,days,day);assert.equal(r.ids.length,10);assert.equal(new Set(r.ids).size,10);assert.equal(r.reviewIds.length,2);
  const fresh=r.ids.filter(id=>!r.reviewIds.includes(id)),keys=new Set(fresh.map(id=>dailyKey(byId.get(id))));
  if(available.size>=12)assert.equal(keys.size,fresh.length);
  for(const id of fresh){assert(!wrong[id]);assert.equal(r.repeatIds.includes(id),ever.has(id))}
  overlaps+=[...keys].filter(k=>previous.has(k)).length;previous=keys;days[day]=r;r.answers=Array(10).fill(0);r.ids.forEach(id=>ever.add(id));
 }
 console.log(bank,qs.length,'questions,',available.size,'templates; 28 days, adjacent non-review template overlaps:',overlaps);
}
`,ctx);
