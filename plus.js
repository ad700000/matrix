/* ---------- the best habits of other apps: close the day, family, mentor, challenges, 90 days ---------- */
'use strict';
const PL=k=>S.pack&&S.pack.plus&&Array.isArray(S.pack.plus[k])?S.pack.plus[k]:[];
const goodPlus=p=>!p.plus||(typeof p.plus==='object'&&(!p.plus.quests||arr(p.plus.quests,q=>q&&[q.id,q.title,q.why,q.rule,q.pic].every(str)&&num(q.days)))&&(!p.plus.mentor||arr(p.plus.mentor,q=>q&&[q.title,q.ask,q.ch].every(str)&&arr(q.p,str)))&&(!p.plus.meet||arr(p.plus.meet,q=>arr(q,str)))&&[p.plus.ask,p.plus.askfam].every(a=>!a||arr(a,str)));
const area=(l,v,f,h='',rows=3)=>{const t=el('textarea',{value:v||'',placeholder:h,rows,on:{input:()=>{f(t.value);save()}}});return el('label',{className:'field'},l,t)};

/* close the day */
const DQ=[['good','Three good things from today','Small ones count'],['learn','What would you do differently?','One line is enough']];
const isEvening=()=>['evening','night'].includes(partOf());
function closeCard(){const o=S.diary[today()]||{};return el('button',{type:'button',className:'chap'+(o.closed?' read':''),on:{click:()=>show('close')}},icon(4),el('span',{},el('b',{textContent:o.closed?'The day is closed':'Close the day'}),el('small',{textContent:o.closed?'Sleep well. Tomorrow is ready.':'Three minutes, then you\'re free'})))}
function vClose(){const d=today(),t=add(d,1),o=S.diary[d]||{},up=(k,v)=>{S.diary[d]={...(S.diary[d]||{}),[k]:v};save()},st=stepsFor(d),open=tasksFor(d).filter(x=>!taskDone(x,d)&&(!x.repeat||x.repeat==='none')),one=el('input',{value:S.one[t]||'',placeholder:'Tomorrow counts if I finish...',maxLength:200,'aria-label':'The one thing for tomorrow',on:{input:()=>{S.one[t]=one.value;save()}}});
  const old=Object.keys(S.diary).filter(x=>x<d&&DQ.some(([k])=>S.diary[x][k])).sort().reverse();
  return[hero('health','Close the day',nice(d)),stat([st.filter(s=>doneOn(d,s.id)).length+' of '+st.length,'steps'],[protOf(d)+' g','protein'],[setsToday(),'sets']),
    ...DQ.map(([k,q,h])=>area(q,o[k],v=>up(k,v),h)),el('label',{className:'field'},'The one thing for tomorrow',one),
    open.length&&el('h2',{textContent:'Still open'}),open.length&&el('div',{className:'card'},...open.map(x=>el('div',{className:'sugg'},el('span',{textContent:x.title}),el('span',{className:'two'},btn('Tomorrow',()=>{x.date=t;save();render();say('Moved to tomorrow.')}),btn('Someday',()=>{x.date=null;save();render();say('It waits in Someday.')}))))),
    btn(o.closed?'Closed. Go to Sleep':'Close the day',()=>{if(!(S.diary[d]||{}).closed){up('closed',1);celebrate()}show('health')},'main wide'),
    old.length&&fold('olddays','Your older days',old.length+' written',...old.slice(0,60).map(x=>el('div',{className:'card'},el('b',{textContent:nice(x)}),...DQ.map(([k,q])=>S.diary[x][k]&&el('p',{textContent:S.diary[x][k]})))))].filter(Boolean)}

/* the day hour by hour, on Tasks */
function hours(d){const L=[...tasksFor(d).filter(t=>t.time).map(t=>[t.time,t.title,taskDone(t,d)]),...rems().map(([t,h])=>[h,t,false])],key=h=>h<'06:00'?'2'+h:'1'+h,n=new Date(),now=pad(n.getHours())+':'+pad(n.getMinutes());
  if(d===today())L.push([now,'Now',null]);L.sort((a,b)=>key(a[0]).localeCompare(key(b[0])));
  return fold('hours','Hour by hour','Give a task a time and it lands here',el('div',{className:'line'},...L.map(([h,t,x])=>el('div',{className:x===null?'at':x?'ok':''},el('small',{textContent:h}),el('span',{textContent:t})))))}

/* 90 days */
function goals(){return fold('goals','Next 90 days',S.goals.length?S.goals.length+(S.goals.length===1?' goal':' goals'):'Three goals at most, so they get finished',...S.goals.map((g,i)=>{const left=Math.max(0,90-diff(today(),g.from)),r=el('input',{type:'range',min:0,max:100,step:5,value:g.p||0,'aria-label':'How far',on:{change:()=>{const was=g.p;g.p=+r.value;save();render();if(g.p===100&&was!==100){celebrate();say('You did it.')}}}}),nx=el('input',{value:g.next||'',maxLength:160,placeholder:'The very next step',on:{input:()=>{g.next=nx.value;save()}}});
    return el('div',{className:'card'},el('b',{textContent:g.t}),el('p',{className:'soft',textContent:(g.p||0)+'% · '+left+' days left'}),r,el('label',{className:'field'},'The very next step',nx),el('div',{className:'btns'},btn('Put it on today',()=>{if(!(g.next||'').trim())return say('Write the next step first.');S.tasks.push({id:'t'+Date.now().toString(36)+i,title:g.next.trim(),date:today(),time:'',note:g.t,repeat:'none'});save();say('It is on today.')},'main'),confirmBtn('goal'+i,'Remove','Tap again to remove',()=>{S.goals.splice(i,1);save();render()})))}),
    S.goals.length<3&&(()=>{const t=el('input',{placeholder:'What will be true in 90 days?',maxLength:120,'aria-label':'New goal'});return el('div',{className:'quick'},t,btn('Add',()=>{if(!t.value.trim())return t.focus();S.goals.push({t:t.value.trim(),next:'',p:0,from:today()});FOLD.add('goals');save();render()}))})())}

/* question cards */
function deck(k,title,sub){const L=PL(k);if(!L.length)return null;const i=(S.decks[k]||0)%L.length;return fold('deck'+k,title,sub,el('div',{className:'qcard'},el('small',{textContent:(i+1)+' of '+L.length}),el('p',{textContent:L[i]})),el('div',{className:'btns'},btn('Next question',()=>{S.decks[k]=(i+1)%L.length;save();render();buzz(8)},'main'),i>0&&btn('Back one',()=>{S.decks[k]=i-1;save();render()})))}

/* family */
function vFamily(){const d=today(),late=p=>!p.last||diff(d,p.last)>=p.every,wk=monday(d),M=PL('meet'),kept=[0,1,2,3].filter(i=>S.fam[add(wk,-7*i)]).length;
  const n=el('input',{placeholder:'Name',maxLength:40,'aria-label':'Name'}),e=el('select',{'aria-label':'How often'},...[[1,'Every day'],[3,'Every 3 days'],[7,'Every week'],[14,'Every 2 weeks'],[30,'Every month']].map(([v,t])=>el('option',{value:v,textContent:t})));e.value='7';
  return[hero('family','Family','The people it\'s all for',S.people.length?ring(S.people.filter(p=>!late(p)).length/S.people.length,'fam',S.people.filter(p=>!late(p)).length+' of '+S.people.length,'close'):null),
    el('h2',{textContent:'Stay close'}),S.people.length?el('div',{className:'card'},...[...S.people].sort((a,b)=>late(b)-late(a)).map(p=>el('div',{className:'sugg'},el('span',{},el('b',{textContent:p.n}),el('small',{textContent:p.last===d?'You talked today':p.last?'Last time '+ago(p.last):'Not yet'})),el('span',{className:'two'},btn(p.last===d?'Undo':'We talked',()=>{if(p.last===d)p.last=p.was||'';else{p.was=p.last;p.last=d;buzz(20)}save();render()},late(p)?'main':''),confirmBtn('pp'+p.n,'Remove','Sure?',()=>{S.people=S.people.filter(x=>x!==p);save();render()}))))):el('p',{className:'soft',textContent:'Add the people you never want to drift from. The app shows who it\'s been too long with.'}),
    el('div',{className:'grid2'},n,e),btn('Add this person',()=>{if(!n.value.trim())return n.focus();S.people.push({n:n.value.trim(),every:+e.value,last:''});save();render()}),
    M.length&&fold('meet','The weekly family talk',S.fam[wk]?'Done this week':kept?kept+' of the last 4 weeks':'20 minutes, on a call works too',...M.map(([t,x])=>el('div',{},el('h3',{textContent:t}),el('p',{textContent:x}))),btn(S.fam[wk]?'Done this week. Undo':'We did it this week',()=>{if(S.fam[wk])delete S.fam[wk];else{S.fam[wk]=1;celebrate()}save();render()},S.fam[wk]?'':'main')),
    deck('askfam','Questions for your family','For the car, the table or a call'),
    fold('father','The father and husband I\'ll be','Write it while you\'re young',area('What will they always be able to say about you?',S.notes.father,v=>S.notes.father=v,'He was home for dinner. He said sorry first.',6)),
    fold('trad','Traditions worth keeping','And the ones you\'ll start',area('Meals, songs, places, Sundays',S.notes.trad,v=>S.notes.trad=v,'',5))].filter(Boolean)}

/* mentor */
function vMentor(){const L=PL('mentor');return[hero('mentor','Mentor','What\'s going on?'),L.length?null:el('p',{className:'soft',textContent:'The answers come with your private file.'}),
  ...L.map((m,i)=>{const c=chapters().find(x=>x.id===m.ch),k='m'+i;return fold('men'+i,m.title,'',...m.p.map(t=>el('p',{textContent:t})),area(m.ask,S.notes[k],v=>S.notes[k]=v,'Write it here. Nobody else sees it.',2),c&&btn('Read '+c.title,()=>show('chapter',c.id),'main'))}),
  fold('breathe','Breathe for two minutes','Longer out than in, to slow you down',el('div',{className:'breath'},el('i',{}),el('b',{className:'in1',textContent:'In'}),el('b',{className:'out1',textContent:'Out'})),el('p',{className:'soft',textContent:'In through your nose for four, out for six. Stop if you feel dizzy.'}))].filter(Boolean)}

/* challenges: one at a time, and a missed day never sends you back to zero */
function vQuest(){const Q=PL('quests'),c=S.quest&&Q.find(q=>q.id===S.quest.id),d=today();if(!Q.length)return[hero('quest','Challenges'),el('p',{className:'soft',textContent:'The challenges come with your private file.'})];
  const n=c?Object.keys(S.quest.days).length:0,on=c&&S.quest.days[d];
  return[hero('quest','Challenges','One at a time',c?ring(n/c.days,'quest',n,'of '+c.days+' days'):null),
    c&&el('div',{className:'card'},el('h3',{textContent:c.title}),el('p',{textContent:c.rule}),el('p',{className:'soft',textContent:'Miss a day and you just carry on. The number never goes back to zero.'}),btn(on?'Done today. Undo':'I did it today',()=>{if(on)delete S.quest.days[d];else{S.quest.days[d]=1;buzz(20);if(n+1>=c.days){S.quests[c.id]=d;S.quest=null;celebrate();say(c.title+' finished. That one is yours now.')}}save();render()},on?'':'main wide'),confirmBtn('qstop','Stop this challenge','Tap again to stop',()=>{S.quest=null;save();render()})),
    el('h2',{textContent:c?'For later':'Pick one'}),...Q.filter(q=>q!==c).map(q=>{const f=fold('q'+q.id,q.title,S.quests[q.id]?'Finished':q.days+' days',q.pic&&PICS[q.pic]&&el('div',{className:'ph big',style:bg(q.pic)}),el('p',{textContent:q.why}),el('p',{textContent:q.rule}),!c&&btn('Start today',()=>{S.quest={id:q.id,from:d,days:{}};save();render();scrollTo(0,0)},'main'));return f})].filter(Boolean)}

/* training: warm up, know when to add weight, see the month */
const high=m=>+((/ to (\d+)/.exec(m.target)||/of (\d+)/.exec(m.target)||[0,0])[1]);
const topped=(m,L)=>unit(m)==='reps'&&m.kg&&high(m)>0&&L.length>=want(m)&&L.every(q=>q[1]>=high(m));
const warm=(m,kg)=>m.kg&&unit(m)==='reps'&&kg>=8?'Warm up first: 10 easy ones with '+Math.round(kg*.5)+' kg, then 5 with '+Math.round(kg*.75)+' kg.':'';
function month(){const d=today(),a=add(monday(d),-21),n=Array.from({length:28},(_,i)=>add(a,i)),k=n.filter(worked).length;return fold('month','Your last four weeks',k+(k===1?' training day':' training days'),el('div',{className:'days'},...n.map(x=>el('button',{type:'button',disabled:true,className:worked(x)?'full':'',textContent:toD(x).getDate(),'aria-label':nice(x)+(worked(x)?', trained':'')}))),el('p',{className:'soft',textContent:'The gaps are where you grow. Three or four orange days a week is plenty.'}))}
