const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');process.chdir(__dirname);assert.equal(fs.existsSync('assets/cat-loop.gif'),true);assert.equal(fs.existsSync('assets/crayon-cat.png'),false);const catGif=fs.readFileSync('assets/cat-loop.gif');assert.equal(catGif.subarray(0,6).toString('ascii'),'GIF89a');assert(catGif.includes(Buffer.from('NETSCAPE2.0')));const catGce=catGif.indexOf(Buffer.from([0x21,0xf9,0x04]));assert(catGce>0&&(catGif[catGce+3]&1)===1);
const ctx=vm.createContext({assert,console});
vm.runInContext(['banks','templates','study'].map(f=>fs.readFileSync('assets/'+f+'.js','utf8')).join('\n')+`
assert.equal(byId.size,20120);assert.equal(questions.filter(q=>q.bank==='focus').length,120);
for(const errors of [0,1,2,8,120]){const wrong=Object.fromEntries(questions.filter(q=>q.bank==='focus').slice(0,errors).map(q=>[q.id,true]));for(const bank of ['basic','focus']){const run=newDaily(bank,wrong);const expected=bank==='focus'&&errors===120?2:10;assert.equal(run.ids.length,expected);assert.equal(new Set(run.ids).size,expected);assert(run.ids.every(id=>wrong[id]||byId.get(id).bank===bank));if(bank==='basic')assert.equal(run.ids.filter(id=>wrong[id]).length,Math.min(2,errors));}}
const d={days:{today:newDaily('focus',{})},wrong:{},stamps:{}};const run=d.days.today,q=byId.get(run.ids[0]);commitDaily(d,'today',0,(q.answer+1)%q.options.length);assert(d.wrong[q.id]);assert.equal(commitDaily(d,'today',0,q.answer),null);assert.equal(JSON.parse(JSON.stringify(d)).days.today.answers.length,1);assert(grade(d,q.id,q.answer).was);assert(!d.wrong[q.id]);for(let i=1;i<10;i++){const result=commitDaily(d,'today',i,byId.get(run.ids[i]).answer);assert.equal(result.first,i===9)}assert.equal(Object.keys(d.stamps).length,1);assert.equal(commitDaily(d,'today',10,0),null);
console.log('20120 questions; daily mix, unique IDs, resume, wrong retry, duplicate submissions and check-in passed');`,ctx);

let fakeNow=new Date(2026,1,10,12);const RealDate=Date;
class TestDate extends RealDate{constructor(...args){super(...(args.length?args:[fakeNow]))}static now(){return fakeNow.getTime()}}
const handlers={},el={innerHTML:'',textContent:'',className:'',classList:{add(){},remove(){}},querySelector(){return null}},played=[];
class FakeAudio{constructor(src){this.src=src;this.preload='';this.volume=1;this.currentTime=0}play(){played.push(this.src+'@'+this.volume);return Promise.resolve()}}
const dom={querySelector(){return el},addEventListener(k,v){(handlers[k]||=[]).push(v)}};
const storage=new Map(),timers=[];
Object.assign(ctx,{Audio:FakeAudio,Date:TestDate,document:dom,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},window:{scrollTo(){},matchMedia(){return {matches:false}}},setTimeout(fn){timers.push(fn)}});
vm.runInContext(['design','feedback','screens','ui'].map(f=>fs.readFileSync('assets/'+f+'.js','utf8')).join('\n'),ctx);
const click=dataset=>(handlers.click||[]).forEach(fn=>fn({target:{closest:()=>({dataset})}}));
const html=()=>el.innerHTML;
const read=code=>vm.runInContext(code,ctx);
const css=fs.readFileSync('assets/bento.css','utf8');assert.match(css,/@keyframes split-drift\{0%,100%\{--split-pos:50%\}40%\{--split-pos:64%\}70%\{--split-pos:36%\}\}/);assert.match(css,/animation:split-drift 4\.2s ease-in-out infinite/);assert.equal(/split-hit-(ok|bad)/.test(css),false);assert.match(css,/@keyframes signal-offset\{0%\{transform:translateX\(var\(--dx\)\)\}38%\{transform:translateX\(calc\(var\(--dx\)\*-\.5\)\)\}70%,100%\{transform:none;opacity:0\}\}/);assert.match(css,/@keyframes signal-decay/);assert.match(css,/prefers-reduced-motion:reduce\)\{\.signal-tear\{display:none/);assert.match(css,/\.choice\.bad-choice:has\(input:checked\)\{[^}]*border-color:#b42318/);
assert.equal(played.length,0);

assert.match(html(),/data-bank="focus"/);assert.match(html(),/data-bank="basic"/);assert.match(html(),/data-act="wrong"[^>]*><strong>错题库<\/strong>/);assert.equal(/每日复习|继续练习/.test(html()),false);
assert(html().includes('<img src="cat-loop.gif" alt="趴在摊开手账旁眨眼、轻摆尾巴的小猫手绘动画" width="480" height="360">'));assert.equal(/crayon-cat\.png/.test(html()),false);
click({act:'wrong'});assert.equal(read('screen'),'wrong');assert.match(html(),/错题库/);assert.match(html(),/暂无错题/);assert.match(html(),/data-act="home">去练习/);
click({act:'home'});assert.equal(read('screen'),'home');
click({bank:'basic'});assert.equal(read('screen'),'quiz');assert.equal(read('data.days[day].bank'),'basic');assert.match(html(),/基础题库/);assert.match(html(),/每日答题/);assert.match(html(),/选择一个答案/);
click({act:'home'});assert.equal(read('screen'),'home');
click({bank:'focus'});assert.equal(read('screen'),'quiz');assert.equal(read('data.days[day].bank'),'focus');assert.match(html(),/重点题库/);assert.match(html(),/class="outcome-split" role="img"/);assert.match(html(),/✓ 正确<\/span><span>× 错误/);assert.equal(/class="next"/.test(html()),false);
for(let i=0;i<10;i++){
  const q=read('byId.get(data.days[day].ids[position])');
  if(i===1){const ids=read('data.days[day].ids.join(",")');click({act:'home'});click({bank:'basic'});assert.equal(read('screen'),'quiz');assert.equal(read('data.days[day].bank'),'focus');assert.equal(read('data.days[day].answers.length'),1);assert.equal(read('data.days[day].ids.join(",")'),ids);assert.equal(read('position'),1);}
  played.length=0;read('soundAt=0');click({answer:String(q.answer)});
  assert.match(html(),/答对了/);assert.deepEqual(played,['confirmation_001.ogg@0.9']);
  const label=i<9?'下一题 →':'去日历打卡 →';assert(html().includes('<button class="next" data-act="advance">'+label+'</button><section class="result ok" role="status">'));assert.equal((html().match(/class="next"/g)||[]).length,1);assert.equal(/outcome-split|locked|bad-choice/.test(html()),false);
  if(i<9)click({act:'advance'});
}
assert.equal(read('screen'),'quiz');assert.match(html(),/去日历打卡/);
click({act:'advance'});assert.equal(read('screen'),'calendar');assert.match(html(),/已累计打卡 1 天/);
assert.equal(JSON.parse(storage.get('python-journal-v1')).stamps['2026-02-10'],true);

fakeNow=new RealDate(2026,1,11,12);click({act:'home'});
assert.equal(read('screen'),'home');
assert.match(html(),/错题库/);assert.match(html(),/暂无错题/);
click({bank:'focus'});assert.equal(read('screen'),'quiz');assert.equal(read('data.days[day].bank'),'focus');
const wrongId=read('data.days[day].ids[position]'),wrongQ=read('byId.get(data.days[day].ids[position])');
played.length=0;read('soundAt=0');click({answer:String((wrongQ.answer+1)%wrongQ.options.length)});
assert(read('data.wrong["'+wrongId+'"]'));
assert.match(html(),/你选了/);assert.match(html(),/正确答案/);assert.deepEqual(played,['back_001.ogg@0.9','drop_001.ogg@0.9']);
assert(html().includes('<button class="next" data-act="advance">下一题 →</button><section class="result bad" role="status">'));assert.equal((html().match(/class="next"/g)||[]).length,1);assert.equal(/outcome-split|locked/.test(html()),false);assert(html().includes('class="choice bad-choice" data-answer="'+((wrongQ.answer+1)%wrongQ.options.length)+'"'));assert.equal((html().match(/bad-choice/g)||[]).length,1);
click({act:'advance'});
click({act:'wrong'});assert.equal(read('screen'),'wrong');assert.match(html(),new RegExp('data-retry="'+wrongId+'"'));assert.match(html(),/1 <small>道<\/small>/);
click({retry:wrongId});
assert.equal(read('screen'),'retry');assert.match(html(),/错题重答/);assert.match(html(),/class="outcome-split" role="img"/);assert.equal(/class="next"/.test(html()),false);
played.length=0;read('soundAt=0');click({answer:String((wrongQ.answer+1)%wrongQ.options.length)});assert(read('data.wrong["'+wrongId+'"]'));
assert.deepEqual(played,['back_001.ogg@0.9','drop_001.ogg@0.9']);assert(html().includes('<button class="next" data-act="wrong">返回错题库 →</button><section class="result bad" role="status">'));assert.equal((html().match(/class="next"/g)||[]).length,1);assert.equal(/outcome-split|locked/.test(html()),false);assert(html().includes('class="choice bad-choice" data-answer="'+((wrongQ.answer+1)%wrongQ.options.length)+'"'));assert.equal((html().match(/bad-choice/g)||[]).length,1);
click({act:'wrong'});assert.equal(read('screen'),'wrong');assert.match(html(),new RegExp('data-retry="'+wrongId+'"'));
click({retry:wrongId});
played.length=0;read('soundAt=0');click({answer:String(wrongQ.answer)});
assert(!read('data.wrong["'+wrongId+'"]'));assert.deepEqual(played,['confirmation_001.ogg@0.9']);
assert.equal(read('screen'),'retry');assert.match(html(),/result ok shred/);assert.match(html(),/已从错题库移除/);
assert(html().includes('<button class="next" data-act="wrong">返回错题库 →</button><section class="result ok shred" role="status">'));assert.equal((html().match(/class="next"/g)||[]).length,1);assert.equal(/outcome-split|locked/.test(html()),false);
assert.equal(timers.length,1);timers.shift()();
assert.equal(read('screen'),'wrong');assert.match(html(),/暂无错题/);assert.equal(read('goBack()'),true);assert.equal(read('screen'),'home');
console.log('UI flow: corrected buttons sit in the old split-bar slot; split drifts only before answering; correct/wrong sounds and wrong-answer glitch assets verified');
