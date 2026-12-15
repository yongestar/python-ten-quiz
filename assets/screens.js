// Bento pages mirror design/calendar-final/other-screens (home, quiz, retry).
function bar(filled,total){return '<div class="bar" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<i class="'+(i<filled?'on':'')+'"></i>').join('')+'</div>'}
function drawCalendar(){const y=month.getFullYear(),m=month.getMonth(),n=new Date(y,m+1,0).getDate(),offset=(new Date(y,m,1).getDay()+6)%7;const weekdays=['一','二','三','四','五','六','日'].map(v=>`<span>${v}</span>`).join('');const cells=Array.from({length:offset},()=>'<span></span>').join('')+Array.from({length:n},(_,i)=>{const k=localDay(new Date(y,m,i+1));return `<span class="${data.stamps[k]?'checked marked ':''}${k===day?'today current':''}" aria-label="${k}${data.stamps[k]?' 已打卡':''}">${i+1}</span>`}).join('');const html='<div class="calendar-view"><header><strong>PY / 学习手账</strong></header><section class="cal-intro"><h1>打卡日历</h1><p class="calendar-message">慢慢来，今天也很好。</p></section><section class="month-paper"><div class="month-head"><h2>'+y+' 年 '+(m+1)+' 月</h2>'+btn('prev','上一月','minor')+btn('nextMonth','下一月','minor')+'</div><div class="calendar-days">'+weekdays+cells+'</div></section><section class="stamp-paper"><h2>打卡记录</h2><p>已累计打卡 '+Object.keys(data.stamps).length+' 天</p>'+(data.stamps[day]?btn('replayStamp','重看今日打卡'):'')+'</section></div>';app.innerHTML=html;return}
function drawWrong(){
 const wrong=Object.keys(data.wrong).filter(id=>byId.has(id)).reverse();
 let html='<div class="page wrong-page"><header>'+btn('home','Python 复习','link')+'<small>错题库</small></header><h1>错题库</h1>';
 if(wrong.length){
  html+='<section class="tile wrong-summary"><div class="row"><small>待复习错题</small><small>答对后自动移除</small></div><strong class="metric">'+wrong.length+' <small>道</small></strong><p>点击下面的题目重新作答。</p></section>';
  html+='<h2 class="list-title">全部错题</h2><section class="wrong-list" aria-label="全部错题">';
  html+=wrong.map(id=>{const q=byId.get(id);return '<button class="tile wrong-item" data-retry="'+esc(id)+'"><span class="wrong-meta"><small>'+esc(names[q.bank]||'练习题库')+' · '+esc(q.topic||'综合')+'</small><small>'+esc(id)+'</small></span><strong>'+esc(q.title.split('\n')[0])+'</strong><span class="wrong-go">重新作答<span class="arrow" aria-hidden="true">↗</span></span></button>'}).join('');
  html+='</section>';
 }else{
  html+='<section class="tile wrong-empty"><small>待复习错题</small><strong class="metric">0 <small>道</small></strong><h2>暂无错题</h2><p>练习中答错的题会出现在这里。</p></section><button class="next" data-act="home">去练习 →</button>';
 }
 html+='<p class="notice">'+esc(typeof noticeText==='string'?noticeText:'')+'</p></div>';
 app.innerHTML=html;
}
function draw(){
 if(screen==='calendar'){drawCalendar();return}
 if(screen==='wrong'){drawWrong();return}
 if(screen==='done')screen='calendar';
 const run=data.days[day],wrong=Object.keys(data.wrong).filter(id=>byId.has(id)),retry=screen==='retry';
 const q=retry?byId.get(reviewId):run&&byId.get(run.ids[position]);
 const total=retry?1:(run?.ids.length??10),done=retry?(last?1:0):(run?.answers.length??0);
 const bankName=retry?(q?.bank==='focus'?names.focus:names.basic):run?(names[run.bank]||''):'';
 const heading=screen==='home'?'选择题库':retry?'错题重答':'每日答题';
 let html='<div class="page '+screen+'-page">';
 html+='<header>'+btn('home','Python 复习','link')+'<small>'+esc(bankName||'十题手账')+'</small></header>';
 html+='<h1>'+heading+'</h1>';
 if(screen==='home'){
   const today=run?.answers.length||0;
  html+='<section class="grid" aria-label="练习与复习">';
  html+='<button class="tile focus" data-bank="focus"><small>机器学习</small><strong>'+names.focus+'</strong><span class="arrow" aria-hidden="true">↗</span></button>';
  html+='<button class="tile basic" data-bank="basic"><small>Python</small><strong>'+names.basic+'</strong></button>';
  html+='<button class="tile wrong" data-act="wrong"><strong>错题库</strong><small>'+(wrong.length?'待复习 '+wrong.length+' 道':'暂无错题')+'</small></button>';
  html+='<section class="tile progress"><strong>学习进度</strong><small>今日 '+today+' / '+total+' 题</small>'+bar(today,total)+'</section>';
  html+='<button class="tile stamp" data-act="calendar"><strong>打卡</strong><small>查看日历 →</small></button>';
  html+='</section>';
  html+='<figure class="crayon-art"><img src="cat-loop.gif" alt="趴在摊开手账旁眨眼、轻摆尾巴的小猫手绘动画" width="480" height="360"></figure>';
 }else if(q){
  const label=retry?'错题复习':(Array.isArray(run?.reviewIds)&&run.reviewIds.includes(q.id)?'错题复习':Array.isArray(run?.repeatIds)&&run.repeatIds.includes(q.id)?'已练巩固':'今天的新题');
  html+='<section class="bento">';
  html+='<article class="tile hero"><div class="row"><small>'+esc(label)+'</small><small>'+esc(q.id)+'</small></div><h2>'+esc(q.title.split('\n')[0])+'</h2>'+(q.code?'<pre>'+esc(q.code)+'</pre>':'')+'</article>';
  html+='<div class="tile sand"><small>'+(retry?'重答进度':'每日进度')+'</small><strong class="stat">'+String(Math.min(done+1,total)).padStart(2,'0')+' / '+String(total).padStart(2,'0')+'</strong>'+bar(done,total)+'</div>';
  html+='<div class="tile sage"><small>知识点</small><strong class="stat">'+esc(q.topic||'综合')+'</strong></div>';
  html+='</section>';
  html+='<form><fieldset><legend>选择一个答案</legend><div class="choices">'+q.options.map((v,i)=>'<label class="choice'+(last&&!last.ok&&last.answer===i?' bad-choice':'')+'" data-answer="'+i+'"><input type="radio" name="pick" value="'+i+'"'+(last?(last.answer===i?' checked':'')+' disabled':'')+'><b>'+String.fromCharCode(65+i)+'</b>'+(q.code?'<code>'+esc(v)+'</code>':'<span>'+esc(v)+'</span>')+'</label>').join('')+'</div></fieldset></form>';
  if(last){
   const removed=last.ok&&last.was;
   html+='<button class="next" data-act="'+(retry?'wrong':'advance')+'">'+(retry?'返回错题库 →':position>=total-1?'去日历打卡 →':'下一题 →')+'</button>';
   html+='<section class="result '+(last.ok?'ok':'bad')+(removed?' shred':'')+'" role="status">';
   html+='<strong>'+(last.ok?(removed?'✓ 已从错题库移除':'✓ 答对了 · '+String.fromCharCode(65+q.answer)):'你选了 '+String.fromCharCode(65+last.answer)+' · 正确答案 '+String.fromCharCode(65+q.answer))+'</strong>';
   html+='<p>'+esc(q.explain)+'</p>';
   if(q.sources?.length)html+='<small class="src">'+q.sources.map(s=>esc(s.file)+' · 单元 '+esc(s.cell)).join('　')+'</small>';
   if(removed)html+='<span class="shred-note" aria-hidden="true">错题已粉碎</span>';
   html+='</section>';
  }else{
   html+='<div class="outcome-split" role="img" aria-label="答题对撞条：左侧正确，右侧错误"><span>✓ 正确</span><span>× 错误</span></div>';
  }
 }else{
  html+='<p class="notice">今日题目已答完，去日历看看打卡记录。</p><button class="next" data-act="calendar">打开日历 →</button>';
 }
 html+='<p class="notice">'+esc(typeof noticeText==='string'?noticeText:'')+'</p></div>';
 app.innerHTML=html;
}
