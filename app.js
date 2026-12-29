'use strict';
const KEY='matrix_v1', $=s=>document.querySelector(s), view=$('#view');
const fresh=()=>({tasks:[],log:{},over:{},small:{},notes:{},one:{},seeded:{},custom:[],sleep:{},work:{},med:{},focus:{},physio:[],phys:{},food:{},mood:{},rem:null,timer:null,pack:null,habits:[],hlog:{},hnote:{},love:{did:{},week:{},know:'',days:[]},read:{},place:{},ui:{},party:{}});
let S=load(), tab='today', arg=null, enter=true, sel=null, editing=null, sure=null;

function load(){try{return Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return fresh()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){say('Could not save. Your phone storage may be full.');return false}}
function say(t,ms=3500){const m=$('#msg');m.textContent=t;m.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>m.hidden=true,ms)}
function el(t,p={},...k){const e=document.createElement(t);for(const [a,v] of Object.entries(p)){if(a==='on')for(const [n,f] of Object.entries(v))e.addEventListener(n,f);else if(a in e&&a!=='list')e[a]=v;else e.setAttribute(a,v)}e.append(...k.filter(x=>x!=null&&x!==false));return e}
const btn=(t,f,c='')=>el('button',{type:'button',textContent:t,className:c,on:{click:f}});
const str=x=>typeof x==='string';
const pad=n=>String(n).padStart(2,'0'), iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const toD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const add=(s,n)=>{const d=toD(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((toD(a)-toD(b))/864e5);
// The day turns over at 6 in the morning, so late nights still count for the day before.
const today=()=>iso(new Date(Date.now()-6*36e5));
const nice=s=>toD(s).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});

/* ---------- daily steps ---------- */
const start=()=>S.pack&&S.pack.start||null;
const weekOf=d=>start()?Math.floor(diff(d,start())/7)+1:99;
const allSteps=()=>[...(S.pack?S.pack.steps:[]),...S.custom].map(s=>({...s,...(S.over[s.id]||{})}));
const hasSmall=()=>!!(S.pack&&S.pack.small&&S.pack.small.length);
const isSmall=d=>hasSmall()&&(d in S.small?S.small[d]:weekOf(d)<1);
const stepsFor=d=>isSmall(d)?S.pack.small:allSteps().filter(s=>!s.off&&(!s.from||s.from<=d)&&(s.week||1)<=Math.max(1,weekOf(d)));
const doneOn=(d,id)=>!!(S.log[d]&&S.log[d][id]);
function status(d){const s=stepsFor(d);if(!s.length)return'';const n=s.filter(x=>doneOn(d,x.id)).length;
  if(isSmall(d))return n===s.length?'small':'';return n/s.length>=.7?'full':''}
const firstUse=()=>Object.keys(S.log).sort()[0];
function missed(d){const f=firstUse();return !!f&&f<=d&&!status(d)}

/* ---------- tasks ---------- */
function due(t,d){if(!t.date)return false;if(t.repeat==='none'||!t.repeat){
    if(t.date===d)return true;const td=today();return d===td&&t.date<td&&(!t.doneOn||t.doneOn===td)}
  if(d<t.date)return false;const w=toD(d).getDay();
  return t.repeat==='daily'||(t.repeat==='weekdays'&&w>0&&w<6)||(t.repeat==='weekly'&&w===toD(t.date).getDay())}
const taskDone=(t,d)=>!t.repeat||t.repeat==='none'?!!t.doneOn:!!(t.done&&t.done[d]);
const tasksFor=d=>S.tasks.filter(t=>due(t,d)).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));

function check(id,title,note,on,change,edit,ic){
  const c=el('input',{type:'checkbox',checked:on,on:{change:()=>{change(c.checked);if(c.checked)POP=id;save();render()}}});
  const words=el('span',{},el('b',{textContent:title}));if(note)words.append(el('small',{textContent:note}));
  return el('div',{className:'row'+(on?' done':''),'data-id':id},el('label',{},c,ic>=0&&icon(ic),words),edit&&el('button',{type:'button',textContent:'Edit','aria-label':'Edit '+title,on:{click:edit}}))}
function taskRow(t,d){const rep={daily:'Every day',weekdays:'Weekdays',weekly:'Every week'}[t.repeat];
  const late=d&&(!t.repeat||t.repeat==='none')&&t.date<d?'From '+nice(t.date):'';
  if(editing===t.id)return taskForm(t);
  return check(t.id,t.title,[t.time,rep,late,t.note].filter(Boolean).join(' · '),d?taskDone(t,d):!!t.doneOn,v=>{
    if(d&&t.repeat&&t.repeat!=='none'){t.done=t.done||{};if(v)t.done[d]=1;else delete t.done[d]}else{if(v)t.doneOn=d||today();else delete t.doneOn}},
    ()=>{editing=t.id;render()})}
function taskForm(t){const n=!t.id, f=(l,i)=>el('label',{className:'field'},l,i);
  const title=el('input',{value:t.title||'',placeholder:'What needs doing?',maxLength:200}),date=el('input',{type:'date',value:t.date||''}),time=el('input',{type:'time',value:t.time||''}),note=el('input',{value:t.note||'',maxLength:400}),
  rep=el('select',{},...[['none','Once'],['daily','Every day'],['weekdays','Weekdays'],['weekly','Every week']].map(([v,x])=>el('option',{value:v,textContent:x})));rep.value=t.repeat||'none';
  const done=()=>{if(!title.value.trim()){title.focus();return say('Give the task a name first.')}
    if(rep.value!=='none'&&!date.value)date.value=today();
    Object.assign(t,{title:title.value.trim(),date:date.value||null,time:time.value,note:note.value.trim(),repeat:rep.value});
    if(n){t.id='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);S.tasks.push(t)}editing=null;save();render()};
  title.addEventListener('keydown',e=>{if(e.key==='Enter')done()});
  return el('div',{className:'card'},f('Task',title),el('div',{className:'grid2'},f('Day (blank for someday)',date),f('Time',time)),f('Repeat',rep),f('Note',note),
    el('div',{className:'btns'},btn(n?'Add task':'Save',done,'main'),btn('Cancel',()=>{editing=null;render()}),!n&&confirmBtn('del'+t.id,'Delete','Tap again to delete',()=>{S.tasks=S.tasks.filter(x=>x!==t);editing=null;save();render()})))}
function confirmBtn(id,a,b,f){return btn(sure===id?b:a,()=>{if(sure===id){sure=null;f()}else{sure=id;render()}})}
function stepRow(s,d){if(editing==='s'+s.id){
    const t=el('input',{value:s.title,maxLength:200}),n=el('textarea',{value:s.note||'',maxLength:500});
    return el('div',{className:'card'},el('label',{className:'field'},'Step',t),el('label',{className:'field'},'How',n),el('div',{className:'btns'},
      btn('Save',()=>{if(!t.value.trim())return say('Give the step a name first.');S.over[s.id]={...S.over[s.id],title:t.value.trim(),note:n.value.trim()};editing=null;save();render()},'main'),
      btn('Cancel',()=>{editing=null;render()}),s.id[0]==='c'&&S.custom.some(x=>x.id===s.id)&&confirmBtn('step'+s.id,'Delete','Tap again to delete',()=>{S.custom=S.custom.filter(x=>x.id!==s.id);editing=null;save();render()}),btn('Pause this step',()=>{S.over[s.id]={...S.over[s.id],off:true};editing=null;save();render();say('Paused. You can bring it back in Review.')})))}
  return check(s.id,s.title,s.note,doneOn(d,s.id),v=>{S.log[d]=S.log[d]||{};if(v)S.log[d][s.id]=1;else delete S.log[d][s.id]},isSmall(d)?null:()=>{editing='s'+s.id;render()},s.icon)}

/* ---------- timers ---------- */
const left=()=>{const t=S.timer;return t?Math.max(0,t.left-(t.at?Date.now()-t.at:0)):0};
const mmss=x=>{const s=Math.ceil(x/1000);return pad(Math.floor(s/60))+':'+pad(s%60)};
function tick(){runTick();const c=document.querySelectorAll('.clock');if(S.timer&&S.timer.at&&left()===0){const t=S.timer,box=t.kind==='med'?S.med:S.focus,d=today();box[d]=(box[d]||0)+t.min;S.timer=null;save();if(runOpen){runDone=t;celebrate()}
    buzz([300,150,300]);say(t.kind==='med'?t.min+' quiet minutes. Well done.':t.min+' minutes done. Go and rest.');const a=document.activeElement;if(!editing&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))render();else renderRun()}
  else if(S.timer)c.forEach(x=>x.textContent=mmss(left()))}
// While you sit in a focus block, a nudge to stand up every half hour.
let snd=null;const beep=()=>{try{snd=snd||new AudioContext();snd.resume();const o=snd.createOscillator(),g=snd.createGain();o.frequency.value=520;g.gain.setValueAtTime(.15,snd.currentTime);g.gain.exponentialRampToValueAtTime(.001,snd.currentTime+1.2);o.connect(g);g.connect(snd.destination);o.start();o.stop(snd.currentTime+1.2)}catch(e){}};
function nudge(){const t=S.timer;if(!t||!t.at||t.kind!=='focus'||!left())return;const k=Math.floor((t.min*60e3-left())/18e5);if(k>(t.up||0)){t.up=k;save();beep();buzz(400);say('Half an hour. Stand up for two minutes and move a little.',20000)}}
setInterval(()=>{nudge();tick()},1000);
function timerCard(kind,mins){const t=S.timer,mine=t&&t.kind===kind;
  if(t&&!mine)return el('div',{className:'card'},el('p',{textContent:'Your '+(t.kind==='med'?'meditation':'focus')+' timer is on. Finish or reset it first.'}));
  const go=m=>{try{snd=snd||new AudioContext()}catch(e){}S.timer={kind,min:m,left:m*60e3,at:Date.now()};SEEN.run=0;save();openRun();render()};
  if(!mine)return el('div',{className:'btns'},...mins.map((m,i)=>btn((i?'':'Start ')+m+' minutes',()=>go(m),i?'':'main')));
  return el('div',{className:'card'},el('div',{className:'clock',textContent:mmss(left())}),el('div',{className:'btns'},btn('Open the timer',()=>{openRun();render()},'main'),btn('Reset',()=>{S.timer=null;save();render()})))}

/* ---------- sleep, body, mind ---------- */
// Clock times are counted from noon, so 23:00 and 01:00 sit next to each other.
const fromNoon=t=>{const [h,m]=t.split(':').map(Number);return (h*60+m+720)%1440}, clock=m=>{m=(Math.round(m)+720)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
const slept=x=>x&&x.bed&&x.up?(fromNoon(x.up)-fromNoon(x.bed)+1440)%1440:null, hm=m=>Math.floor(m/60)+' h '+pad(Math.round(m)%60);
const nights=n=>Array.from({length:n},(_,i)=>add(today(),i-n+1)), mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
function sleepStats(){const g=nights(7).map(d=>S.sleep[d]).filter(x=>slept(x)!==null);return g.length?{n:g.length,dur:mean(g.map(slept)),bed:mean(g.map(x=>fromNoon(x.bed))),last:mean(g.slice(-2).map(x=>fromNoon(x.bed)))}:null}
const MOODS=['Heavy','Low','Okay','Good','Great'];
function moodCard(){const d=today(),m=S.mood[d],heavy=m===0||[0,1,2].every(i=>S.mood[add(d,-i)]<=1);
  return el('div',{className:'card'},el('p',{textContent:'How are you today?'}),el('div',{className:'moods'},...MOODS.map((t,i)=>el('button',{type:'button',textContent:t,className:m===i?'sel':'','aria-pressed':String(m===i),on:{click:()=>{S.mood[d]=i;save();render()}}}))),
    heavy&&el('p',{},'Tell someone you trust today, even in one line. Make today a small day. If you ever feel like you might not want to be here, get help now: ',el('a',{href:'https://findahelpline.com',target:'_blank',rel:'noopener noreferrer',textContent:'findahelpline.com'}),' lists people you can talk to in your country.'))}
function vHealth(){const d=today(),z=S.sleep[d]||{},st=sleepStats(),sl=slept(z),out=[hero('health','Sleep and calm',sl===null?'Log last night when you wake up':'Last night',sl===null?null:ring(sl/480,'sl'+d,hm(sl).replace(' h ',':'),'of 8 hours')),moodCard()];
  const time=(k,l)=>{const i=el('input',{type:'time',value:z[k]||'',on:{change:()=>{S.sleep[d]={...(S.sleep[d]||{}),[k]:i.value};save();render()}}});return el('label',{className:'field'},l,i)};
  out.push(el('h2',{textContent:'Sleep'}),el('div',{className:'card'},el('div',{className:'grid2'},time('bed','Fell asleep last night'),time('up','Woke up')),slept(z)!==null&&el('p',{textContent:'You slept '+hm(slept(z))+'.'}),
    el('div',{className:'bars'},...nights(7).map(x=>{const v=slept(S.sleep[x]);return el('div',{'aria-label':nice(x)+': '+(v===null?'nothing logged':hm(v))},el('i',{style:'height:'+(v===null?2:Math.min(80,Math.round(v/7.5)))+'px'}),el('small',{textContent:v===null?'-':(v/60).toFixed(1)}),el('small',{textContent:'SMTWTFS'[toD(x).getDay()]}))})),
    st&&el('p',{textContent:'Average '+hm(st.dur)+' over '+st.n+(st.n===1?' night':' nights')+'. You usually fall asleep around '+clock(st.bed)+'.'}),
    st&&el('p',{textContent:st.last>690?'Tonight, try to have the phone out of the room by '+clock(Math.max(660,st.last-30))+'. Half an hour earlier is enough.':'Your nights are in a good place. Keep the same times.'}),
    !st&&el('p',{className:'soft',textContent:'Fill this in when you wake up. The app can only know what you type. It cannot listen to you sleep.'})));
  out.push(el('h2',{textContent:'Meditation'}),el('p',{className:'soft',textContent:S.med[d]?S.med[d]+' minutes today.':'Start with three minutes. Breathe in as the light grows, and out as it fades.'}),timerCard('med',[3,5,10]));
  return out}
function physio(d){const done=S.phys[d]||{},nw=el('input',{placeholder:'Add an exercise, like: side stretch, 2 x 30 seconds',maxLength:200,'aria-label':'New stretch'}),put=()=>{if(!nw.value.trim())return nw.focus();S.physio.push({id:'p'+Date.now().toString(36)+S.physio.length,title:nw.value.trim()});save();render()};
  nw.addEventListener('keydown',e=>{if(e.key==='Enter')put()});
  return[el('h2',{textContent:'Your stretches'}),S.physio.length?el('div',{className:'card'},...S.physio.map(x=>{const k='ph'+x.id;if(editing!==k)return check(x.id,x.title,'',!!done[x.id],v=>{S.phys[d]=S.phys[d]||{};if(v)S.phys[d][x.id]=1;else delete S.phys[d][x.id]},()=>{editing=k;render()});
      const t=el('input',{value:x.title,maxLength:200});return el('div',{},el('label',{className:'field'},'Exercise',t),el('div',{className:'btns'},btn('Save',()=>{if(!t.value.trim())return t.focus();x.title=t.value.trim();editing=null;save();render()},'main'),btn('Cancel',()=>{editing=null;render()}),confirmBtn(k,'Delete','Tap again to delete',()=>{S.physio=S.physio.filter(y=>y!==x);editing=null;save();render()})))})):el('p',{className:'soft',textContent:'Type in the exercises your physio gave you, one at a time. Then tick them off here every day.'}),
    el('div',{className:'quick'},nw,btn('Add',put)),el('p',{className:'soft',textContent:'Stretched on '+nights(7).filter(x=>S.phys[x]&&Object.keys(S.phys[x]).length).length+' of the last seven days.'})]}
function vWorkout(){const d=today(),out=[hero('workout','Workout','Upper body, both sides even',ring(trained()/4,'tr',trained()+' of 4','this week')),...physio(d),el('h2',{textContent:'Training'})];
  const W=S.pack&&S.pack.workouts||[];
  if(!W.length)out.push(el('p',{className:'soft',textContent:'Your workouts come with your private file.'}));
  else{const wk=S.work[d]||{},pick=W.find(w=>w.id===wk.id);
    if(S.pack.workoutNote)out.push(el('p',{className:'soft',textContent:S.pack.workoutNote}));
    out.push(el('div',{className:'btns'},...W.map(w=>btn(w.title,()=>{S.work[d]={id:w.id,did:wk.id===w.id?wk.did:{}};save();render()},pick===w?'main':''))));
    if(pick)out.push(btn('Start '+pick.title,()=>{gym={id:pick.id,i:0,rest:0};SEEN.gym=0;openRun();render()},'main wide'),el('div',{className:'card'},...pick.moves.map(m=>{const old=Object.keys(S.work).filter(x=>x<d&&S.work[x].did&&S.work[x].did[m.title]).sort().pop();
      const i=el('input',{value:wk.did[m.title]||'',placeholder:'What you did, like 8, 7, 6',maxLength:80,on:{input:()=>{S.work[d].did[m.title]=i.value;save()}}});
      return el('label',{className:'field'},el('b',{textContent:m.title}),' '+m.target+(old?'. Last time: '+S.work[old].did[m.title]:''),i)}),btn('Clear today',()=>{delete S.work[d];save();render()})));
    out.push(el('p',{className:'soft',textContent:'Trained on '+trained()+' of the last seven days.'}))}
  return out}
const trained=()=>nights(7).filter(x=>S.work[x]&&Object.values(S.work[x].did||{}).some(v=>v.trim())).length;

function vFood(){const F=S.pack&&S.pack.food,d=today(),f=S.food[d]||{ticks:{},note:''},out=[];const nt=Object.keys(f.ticks).length;out.push(hero('food','Food','Good food you can get at home',F?ring(nt/F.ticks.length,'fd'+d,nt+' of '+F.ticks.length,'today'):null));
  if(!F)return[...out,el('p',{textContent:'Your food guide comes with your private file.'})];
  const keep=()=>{S.food[d]=f;save()},note=el('textarea',{value:f.note,placeholder:'What did you eat, and how did you feel after?','aria-label':'Food note',on:{input:()=>{f.note=note.value;keep()}}});
  out.push(el('p',{className:'soft',textContent:F.note}),el('h2',{textContent:'Today'}),el('div',{className:'card'},...F.ticks.map(t=>check(t,t,'',!!f.ticks[t],v=>{if(v)f.ticks[t]=1;else delete f.ticks[t];S.food[d]=f}))),note,
    el('h2',{textContent:'Easy plates'}),el('div',{className:'card'},...F.plates.map(p=>el('p',{textContent:p}))),el('h2',{textContent:'What to buy'}),
    ...F.groups.map(g=>el('details',{},el('summary',{textContent:g.title}),...g.items.map(x=>el('p',{},el('b',{textContent:x.name}),el('br'),x.why)))));
  return out}
function vMore(){const go=(t,i,n,w)=>el('button',{type:'button',className:'tile',on:{click:()=>show(t)}},icon(i),el('span',{},el('b',{textContent:n}),el('small',{textContent:w})));
  return[hero('more','More'),go('library',3,'Books','Champions, men, love, sales and whole books'),go('plan',18,'Tasks','Your week and your ideas'),go('health',4,'Sleep and calm','Sleep log, meditation, how you feel'),go('matrix',24,'Matrix','Your profile, your plan and your answers'),go('review',20,'Review','Your 28 days, reminders, backup and updates'),go('design',26,'Make it yours','Colours, pictures and the bottom bar'),
   ...NAV.filter(k=>!(ui().nav||NAV).includes(k)).map(k=>go(k,TABS[k][1],TABS[k][0],'Not on your bottom bar')),credits()]}
function credits(){const p=el('p',{className:'soft',style:'white-space:pre-line;overflow-wrap:anywhere'}),d=el('details',{},el('summary',{textContent:'Who took the photos'}),p);d.addEventListener('toggle',async()=>{if(d.open&&!p.textContent)try{p.textContent=await(await fetch('credits.txt')).text()+(S.pack&&str(S.pack.credits)?S.pack.credits:'')}catch(e){p.textContent='Could not open the list.'}});return d}
function show(t,a=null,push=true){if(push&&(t!==tab||a!==arg))history.pushState({t,a},'');tab=t;arg=a;editing=String(editing).startsWith('hn')?editing:null;sure=null;enter=true;view.replaceChildren();render();scrollTo(0,0)}
history.replaceState({t:'today',a:null},'');addEventListener('popstate',e=>{if(e.state&&e.state.t){if(runOpen)closeRun();show(e.state.t,e.state.a,false)}});

/* ---------- reminders ---------- */
const REM=[['Wake up. Water, light, one line.','10:00'],['Start block one. Phone in another room.','11:00'],['Shut down for the night. Phone out of the room.','02:30']];
const rems=()=>S.rem||(S.rem=(S.pack&&Array.isArray(S.pack.reminders)?S.pack.reminders.filter(x=>x&&str(x.title)&&/^\d\d:\d\d$/.test(x.time)).map(x=>[x.title,x.time]):REM).map(x=>[...x]));
function ics(title,time,freq){const e=x=>x.replace(/[\\;,]/g,m=>'\\'+m).replace(/\r?\n/g,' '),[h,m]=time.split(':'),n=new Date();let day=new Date(n.getFullYear(),n.getMonth(),n.getDate(),+h,+m);if(day<n)day.setDate(day.getDate()+1);let rule='FREQ=DAILY';if(freq&&freq.t==='every')rule+=';INTERVAL='+freq.n;if(freq&&freq.t==='days'&&freq.d.length<7){rule='FREQ=WEEKLY;BYDAY='+freq.d.map(i=>['MO','TU','WE','TH','FR','SA','SU'][i]).join();while(!freq.d.includes((day.getDay()+6)%7))day.setDate(day.getDate()+1)}const D=iso(day).replace(/-/g,'');
  return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Matrix//EN','BEGIN:VEVENT','UID:'+Date.now().toString(36)+Math.random().toString(36).slice(2)+'@matrix','DTSTAMP:'+n.toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+D+'T'+h+m+'00','DURATION:PT5M','RRULE:'+rule,'SUMMARY:'+e(title),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(title),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
function download(name,type,text){const a=el('a',{href:URL.createObjectURL(new Blob([text],{type})),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function vReminders(){const L=rems();return el('details',{},el('summary',{textContent:'Reminders'}),el('p',{textContent:'This app cannot wake your phone while it is closed, but your calendar can. Set a time, tap the button, open the file and save it. It then repeats every day. If you change a time later, delete the old one in your calendar.'}),
  ...L.map((x,i)=>{const t=el('input',{value:x[0],maxLength:120,'aria-label':'Reminder',on:{input:()=>{x[0]=t.value;save()}}}),h=el('input',{type:'time',value:x[1],'aria-label':'Time',on:{change:()=>{if(h.value){x[1]=h.value;save()}}}});
    return el('div',{className:'card'},t,h,el('div',{className:'btns'},btn('Put in my calendar',()=>{if(!x[0].trim())return say('Write the reminder first.');download('reminder-'+(i+1)+'.ics','text/calendar',ics(x[0].trim(),x[1]))},'main'),btn('Remove',()=>{L.splice(i,1);save();render()})))}),
  btn('Add a reminder',()=>{L.push(['','12:00']);save();render()}))}

/* ---------- screens ---------- */
let whole=false;// Today opens calm: three things. The rest is one tap away.
function vToday(){const d=today(),steps=stepsFor(d),ts=tasksFor(d),hs=habitsFor(d),n=steps.filter(s=>doneOn(d,s.id)).length+ts.filter(t=>taskDone(t,d)).length+hs.filter(h=>hDone(h,d)).length,all=steps.length+ts.length+hs.length,out=[],hr=new Date().getHours(),name=ui().name||S.pack&&str(S.pack.name)&&S.pack.name||'';
  out.push(hero('today',(hr<5?'Still up':hr<12?'Good morning':hr<18?'Good afternoon':'Good evening')+(name?', '+name:''),nice(d),all?ring(n/all,'day'+d,Math.round(n/all*100)+'%',n+' of '+all+' done'):null));
  const Q=S.pack&&S.pack.quotes||[];if(Q.length){const q=Q[((diff(d,'2027-01-01')%Q.length)+Q.length)%Q.length];out.push(el('figure',{},el('blockquote',{textContent:q.text}),el('figcaption',{textContent:q.by})))}
  if(all&&n===all&&!S.party[d]){S.party={[d]:1};save();soon(celebrate);say('Everything is done. Now enjoy your evening.')}
  if(!S.pack)out.push(el('div',{className:'card'},el('p',{textContent:'Load your private file to add your profile, matrix and daily steps. It stays on this phone.'}),btn('Load my file',()=>$('#file').click(),'main')));
  if(!whole){const next=[...steps.filter(s=>!doneOn(d,s.id)).map(s=>stepRow(s,d)),...ts.filter(t=>!taskDone(t,d)).map(t=>taskRow(t,d)),...hs.filter(h=>!hDone(h,d)).map(h=>el('div',{className:'nexth'},hButton(h),el('span',{textContent:h.title})))],more=next.length-3;
    if(next.length)out.push(el('h2',{textContent:n?'Next':'Start here'}),el('div',{className:'card'},...next.slice(0,3)));else if(all)out.push(el('p',{className:'calm',textContent:'That was everything. Now rest.'}));
    if(editing==='new')out.push(taskForm({date:d}));
    out.push(el('div',{className:'btns'},btn(more>0?'Whole day, '+more+' more':'Whole day',()=>{whole=true;render();scrollTo(0,0)},'main'),editing!=='new'&&btn('Add a task',()=>{editing='new';render()})));
    const bw=(S.pack&&S.pack.library||[]).find(c=>c.id==='before');if(bw)out.push(chCard(bw));
    const l=lastRead();if(l)out.push(el('button',{type:'button',className:'chap',on:{click:()=>show(ui().last.t,ui().last.a)}},icon(l[0]),el('span',{},el('small',{textContent:'Carry on reading'}),el('b',{textContent:l[1]}),el('small',{textContent:l[2]}))));else if(S.pack)out.push(el('button',{type:'button',className:'chap',on:{click:()=>show('library')}},icon(3),el('span',{},el('b',{textContent:'Books'}),el('small',{textContent:'Pick one chapter for tonight'}))));
    return out}
  out.push(btn('Show less',()=>{whole=false;render();scrollTo(0,0)},'back'));
  out.push(el('div',{className:'short'},...[['library',3,'Books'],['plan',18,'Tasks'],['health',4,'Sleep'],['matrix',24,'Matrix']].map(([k,i,t])=>el('button',{type:'button',on:{click:()=>show(k)}},icon(i),t))));
  if(hs.length)out.push(el('h2',{textContent:'Habits'}),el('div',{className:'hstrip'},...hs.map(h=>el('div',{},hButton(h),h.title+(h.goal>1?' '+hGot(h,d)+'/'+h.goal:'')))));
  if(S.pack&&!isSmall(d)&&missed(add(d,-1)))out.push(el('div',{className:'card'},el('p',{textContent:"Yesterday didn't count, and that's okay. Just don't miss two in a row. Today can be a small day."}),btn('Make today small',()=>{S.small[d]=true;save();render()},'main')));
  if(S.pack){const one=el('input',{value:S.one[d]||'',placeholder:'Today counts if I finish...',maxLength:200,'aria-label':'The one thing for today',on:{input:()=>{S.one[d]=one.value;save()}}});out.push(one);
    out.push(el('h2',{textContent:isSmall(d)?'The small day':'Your day'}),el('div',{className:'card'},...steps.map(s=>stepRow(s,d))));
    if(status(d))out.push(el('p',{textContent:status(d)==='small'?'Small day done. That is a full pass.':'Today counts. Well done.'}));
    const nw=el('input',{placeholder:'Add your own daily step',maxLength:200,'aria-label':'New daily step'}),addStep=()=>{if(!nw.value.trim())return nw.focus();S.custom.push({id:'c'+Date.now().toString(36),title:nw.value.trim(),note:'',week:0,from:d});save();render()};nw.addEventListener('keydown',e=>{if(e.key==='Enter')addStep()});
    if(!isSmall(d))out.push(el('div',{className:'quick'},nw,btn('Add',addStep)));
    if(hasSmall())out.push(btn(isSmall(d)?'Do the full day instead':'Make today small',()=>{S.small[d]=!isSmall(d);save();render()}))}
  if(S.pack&&slept(S.sleep[d])===null)out.push(btn('Log last night\'s sleep',()=>show('health')));
  const pr=practice(d);if(pr)out.push(el('h2',{textContent:'From your books'}),el('div',{className:'card you'},doRow(pr[0],pr[1]),btn('Read '+pr[0].title,()=>show('chapter',pr[0].id))));
  out.push(el('h2',{textContent:'Tasks'}),ts.length?el('div',{className:'card'},...ts.map(t=>taskRow(t,d))):el('p',{className:'soft',textContent:'No tasks for today.'}));
  const qt=el('input',{placeholder:'Quick task for today',maxLength:200,'aria-label':'Quick task'}),addQ=()=>{if(!qt.value.trim())return qt.focus();S.tasks.push({id:'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:qt.value.trim(),date:d,time:'',note:'',repeat:'none'});save();render()};qt.addEventListener('keydown',e=>{if(e.key==='Enter')addQ()});
  if(editing!=='new')out.push(el('div',{className:'quick'},qt,btn('Add',addQ)));
  out.push(editing==='new'?taskForm({date:d}):btn('Add a task',()=>{editing='new';render()},'main'));
  out.push(el('h2',{textContent:'Focus block'}),S.focus[d]?el('p',{className:'soft',textContent:S.focus[d]+' focused minutes today.'}):null,timerCard('focus',[90,50,25]));
  return out}
function vPlan(){/* the Tasks tab */const d=sel||today(),mon=add(d,-((toD(d).getDay()+6)%7)),some=S.tasks.filter(t=>!t.date&&(!t.doneOn||t.doneOn===today()));
  return[hero('plan','Tasks','One week at a time'),el('div',{className:'btns'},btn('Earlier',()=>{sel=add(d,-7);render()}),btn('Today',()=>{sel=null;render()}),btn('Later',()=>{sel=add(d,7);render()})),
    el('div',{className:'week'},...[0,1,2,3,4,5,6].map(i=>{const x=add(mon,i),k=tasksFor(x).length;return el('button',{type:'button',className:x===d?'sel':'','aria-pressed':String(x===d),'aria-label':nice(x)+', '+k+' tasks',on:{click:()=>{sel=x;editing=null;render()}}},'MTWTFSS'[i],el('br'),String(toD(x).getDate()),el('br'),k?'•'.repeat(Math.min(k,3)):' ')})),
    el('h2',{textContent:nice(d)}),tasksFor(d).length?el('div',{className:'card'},...tasksFor(d).map(t=>taskRow(t,d))):el('p',{className:'soft',textContent:'Nothing planned.'}),
    editing==='new'?taskForm({date:d}):btn('Add a task',()=>{editing='new';render()},'main'),
    ...weekCard(d),
    el('h2',{textContent:'Someday'}),some.length?el('div',{className:'card'},...some.map(t=>taskRow(t,null))):el('p',{className:'soft',textContent:'Put ideas here so they stop pulling at you. Leave the day blank when you add one.'})]}
function weekCard(d){const w=S.pack&&S.pack.week&&S.pack.week[(toD(d).getDay()+6)%7];if(!w)return[];const mins=w.items.reduce((a,x)=>a+x.min,0);
  return[el('h2',{textContent:'Suggested: '+w.focus}),el('div',{className:'card'},...w.items.map(x=>el('div',{className:'sugg'},el('span',{},x.title+' ',el('small',{textContent:x.min?x.min+' min':'no limit'})),btn('Add',()=>{S.tasks.push({id:'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:x.title,date:d,time:'',note:x.min?x.min+' minutes':'',repeat:'none'});save();render();say('Added.')})))),
    el('p',{className:'soft',textContent:'About '+hm(mins)+' in all. These are ideas, so take only what fits.'})]}
function clean(html){const doc=new DOMParser().parseFromString(html,'text/html');const ok=new Set(['P','B','I','BR','H3','DIV','TABLE','TBODY','TR','TH','TD','A','SPAN']);
  const walk=(from,to)=>{for(const n of from.childNodes){if(n.nodeType===3)to.append(n.data);else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'){if(!ok.has(n.tagName)){walk(n,to);continue}
    const e=document.createElement(n.tagName);if(['card','wrap','soft'].includes(n.className))e.className=n.className;
    if(n.tagName==='A'&&/^https:\/\//.test(n.getAttribute('href')||'')){e.href=n.getAttribute('href');e.target='_blank';e.rel='noopener noreferrer'}walk(n,e);to.append(e)}}};
  const f=document.createDocumentFragment();walk(doc.body,f);return f}
function vMatrix(){if(!S.pack)return[el('h1',{textContent:'Matrix'}),el('p',{textContent:'Your private file is not loaded yet.'}),btn('Load my file',()=>$('#file').click(),'main')];
  return[el('h1',{textContent:'Matrix'}),...S.pack.sections.map(s=>el('details',{},el('summary',{textContent:s.title}),clean(s.html))),
    el('details',{},el('summary',{textContent:'Your answers'}),...S.pack.questions.map((q,i)=>{const t=el('textarea',{value:S.notes['q'+i]||'',on:{input:()=>{S.notes['q'+i]=t.value;save()}}});return el('label',{className:'field'},q,t)}))]}
function rates(){const d=today(),f=firstUse(),r={};for(let i=1;i<=7;i++){const x=add(d,-i);if(!f||x<f||isSmall(x))continue;for(const s of stepsFor(x)){r[s.id]=r[s.id]||{t:s.title,n:0,of:0};r[s.id].of++;if(doneOn(x,s.id))r[s.id].n++}}return r}
function vReview(){const out=[el('h1',{textContent:'Review'})],r=Object.entries(rates()),d=today();
  if(start()){const len=S.pack.days||28;out.push(el('h2',{textContent:'Your '+len+' days'}),el('div',{className:'days'},...Array.from({length:len},(_,i)=>{const x=add(start(),i),st=x>d?'':status(x);return el('button',{type:'button',disabled:true,className:st,textContent:toD(x).getDate(),'aria-label':nice(x)+(st?', done':'')})})),el('p',{className:'soft',textContent:'Orange is a full day (at least 7 in 10 steps). Teal is a small day. Both count.'}))}
  out.push(el('h2',{textContent:'Last seven days'}));
  if(r.length){const enough=r.filter(([,x])=>x.of>=3).sort((a,b)=>a[1].n/a[1].of-b[1].n/b[1].of);
    if(enough.length&&enough[0][1].n/enough[0][1].of<.5){const [id,x]=enough[0];out.push(el('div',{className:'card'},el('p',{textContent:'"'+x.t+'" keeps slipping: '+x.n+' of '+x.of+' days. The step is probably too big. Rewrite it so small that you could do it tired.'}),btn('Make it smaller',()=>{const s=today();if(isSmall(s))S.small[s]=false;editing='s'+id;tab='today';save();render()},'main')))}
    out.push(el('div',{className:'card'},...r.map(([,x])=>el('p',{},x.t+' ',el('span',{className:'soft',textContent:x.n+' of '+x.of})))))}
  else out.push(el('p',{className:'soft',textContent:'Use the app for a day and your week shows up here.'}));
  const off=allSteps().filter(s=>s.off);if(off.length)out.push(el('h2',{textContent:'Paused steps'}),el('div',{className:'card'},...off.map(s=>el('p',{},s.title+' ',btn('Bring back',()=>{S.over[s.id].off=false;save();render()})))));
  const w=el('textarea',{value:S.notes.week||'',placeholder:'What worked? What got in the way?','aria-label':'Weekly note',on:{input:()=>{S.notes.week=w.value;save()}}});out.push(el('h2',{textContent:'Your weekly note'}),w);
  out.push(el('h2',{textContent:'Tools'}),vReminders(),el('h2',{textContent:'Update the app'}),el('p',{textContent:'Copy your summary, give it to Claude or any other AI, and ask for a new plan file. Loading a plan file keeps your tasks, ticks and answers. The summary includes your average sleep and training days. It leaves out your answers, your notes and how you felt.'}),
    el('div',{className:'btns'},btn('Copy my summary',copySummary,'main'),btn('Load a file',()=>$('#file').click())),
    el('h2',{textContent:'Backup'}),el('p',{textContent:'Everything is only on this phone. Save a backup every week, and keep it private because it holds your answers.'}),btn('Save a backup',()=>{
      download('matrix-backup-'+d+'.json','application/json',JSON.stringify({type:'matrix-backup',data:S,photos:PH,books:books()}))}));
  return out}
async function copySummary(){const l=['My last seven days:',...Object.values(rates()).map(x=>'- '+x.t+': '+x.n+' of '+x.of),'','My current steps:',...allSteps().map(s=>'- '+s.title+(s.off?' (paused)':'')+' [id '+s.id+', starts week '+(s.week||1)+']'),'',...(sleepStats()?['Average sleep: '+hm(sleepStats().dur)+', falling asleep around '+clock(sleepStats().bed)]:[]),'Training days this week: '+trained(),'Open tasks: '+S.tasks.filter(t=>!t.doneOn).length,'','Please talk this through with me first. Then give me my new daily plan as a file ending in .json, in exactly this form. Keep the same id for a step that stays, and use a new id in small letters and numbers for a new step:','{"type":"matrix-plan","steps":[{"id":"wake","week":1,"title":"Short name","note":"How to do it"}]}'];
  try{await navigator.clipboard.writeText(l.join('\n'));say('Copied.')}catch(e){say('Your phone blocked copying.')}}

/* ---------- files ---------- */
function goodPack(p){return p&&p.type==='matrix-pack'&&Array.isArray(p.steps)&&Array.isArray(p.small)&&Array.isArray(p.sections)&&Array.isArray(p.questions)&&p.questions.every(str)&&[...p.steps,...p.small].every(s=>s&&str(s.id)&&str(s.title))&&p.sections.every(s=>s&&str(s.title)&&str(s.html))&&(!p.quotes||p.quotes.every(q=>q&&str(q.text)&&str(q.by)))&&(!p.workouts||p.workouts.every(w=>w&&str(w.id)&&str(w.title)&&Array.isArray(w.moves)&&w.moves.every(m=>m&&str(m.title)&&str(m.target))))&&(!p.food||(str(p.food.note)&&[p.food.ticks,p.food.plates].every(a=>Array.isArray(a)&&a.every(str))&&Array.isArray(p.food.groups)&&p.food.groups.every(g=>g&&str(g.title)&&Array.isArray(g.items)&&g.items.every(x=>x&&str(x.name)&&str(x.why)))))&&(!p.week||(p.week.length===7&&p.week.every(w=>w&&str(w.focus)&&Array.isArray(w.items)&&w.items.every(x=>x&&str(x.title)&&Number.isFinite(x.min)))))&&(!p.library||(Array.isArray(p.library)&&p.library.every(c=>c&&[c.id,c.shelf,c.title,c.by,c.from].every(str)&&Number.isInteger(c.icon)&&[c.do,c.you,c.leave].every(x=>Array.isArray(x)&&x.every(str))&&Array.isArray(c.parts)&&c.parts.every(q=>q&&str(q.h)&&Array.isArray(q.p)&&q.p.every(str)))))&&(!p.habits||(Array.isArray(p.habits)&&p.habits.every(h=>h&&str(h.id)&&str(h.title)&&Number.isInteger(h.icon))))&&(!p.start||/^\d{4}-\d\d-\d\d$/.test(p.start))}
const goodPlan=p=>!!p&&p.type==='matrix-plan'&&Array.isArray(p.steps)&&p.steps.length>0&&p.steps.length<31&&p.steps.every(s=>s&&/^[a-z0-9]{1,20}$/.test(s.id)&&str(s.title)&&(s.week===undefined||Number.isInteger(s.week)))&&new Set(p.steps.map(s=>s.id)).size===p.steps.length;
let waiting=null;
$('#file').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let j;try{j=JSON.parse(await f.text())}catch(x){return say('That file could not be read.')}
  if(goodPack(j)){if(j.books){if(goodBooks(j.books))saveBooks(j.books);delete j.books}if(goodPhoto(j.faces)){PH.faces=j.faces;savePhotos();facesOn()}delete j.faces;S.pack=j;(Array.isArray(j.answers)?j.answers:[]).forEach((a,i)=>{if(str(a)&&!S.notes['q'+i])S.notes['q'+i]=a});
    for(const t of Array.isArray(j.tasks)?j.tasks:[])if(t&&str(t.id)&&str(t.title)&&!S.seeded[t.id]){S.seeded[t.id]=1;S.tasks.push({id:t.id,title:t.title,date:/^\d{4}-\d\d-\d\d$/.test(t.date)?t.date:null,time:'',note:str(t.note)?t.note:'',repeat:'none'})}
    for(const h of j.habits||[])if(!S.seeded['h_'+h.id]){S.seeded['h_'+h.id]=1;S.habits.push(newHabit(h.title,h.icon,{...h,from:today()}))}
    if(save()){show('today');say('Your file is loaded.')}return}
  if(goodPlan(j)){if(!S.pack)return say('Load your private file first.');S.pack.steps=j.steps.map(x=>({id:x.id,week:x.week||1,title:x.title,note:str(x.note)?x.note:''}));S.over={};if(save()){tab='today';editing=null;render();say('Your new plan is in.')}return}
  if(j&&j.type==='matrix-backup'&&j.data&&Array.isArray(j.data.tasks)&&(!j.data.pack||goodPack(j.data.pack))){waiting=j.data;waiting.photos_=j.photos;waiting.books_=goodBooks(j.books)?j.books:null;render();return}
  say('That is not a Matrix file.')});

function render(){const y=scrollY;let v;
  if(waiting)v=[el('h1',{textContent:'Restore this backup?'}),el('p',{textContent:'It replaces everything in the app on this phone.'}),el('div',{className:'btns'},btn('Replace everything',()=>{PH={};for(const k in waiting.photos_||{})if(goodPhoto(waiting.photos_[k]))PH[k]=waiting.photos_[k];delete waiting.photos_;if(waiting.books_&&waiting.books_.length)saveBooks(waiting.books_);delete waiting.books_;S=Object.assign(fresh(),waiting);waiting=null;savePhotos();facesOn();save();applyLook();buildNav();render();say('Backup restored.')},'main'),btn('Cancel',()=>{waiting=null;render()}))];
  else v={today:vToday,plan:vPlan,health:vHealth,workout:vWorkout,food:vFood,more:vMore,matrix:vMatrix,review:vReview,habits:vHabits,habit:vHabit,hform:vHForm,love:vLove,library:vLibrary,chapter:vChapter,shelf:vShelf,book:vBook,page:vPage,design:vDesign}[tab]();
  const strip=view.querySelector('.hstrip'),sx=strip?strip.scrollLeft:0,open=[...view.querySelectorAll('details')].map(x=>x.open);
  view.replaceChildren(...v.filter(Boolean));if(!enter)view.querySelectorAll('details').forEach((x,i)=>x.open=!!open[i]);
  const s2=view.querySelector('.hstrip');if(s2)s2.scrollLeft=sx;view.classList.toggle('now',enter);const he=view.querySelector('.hero');if(he)he.classList.toggle('now',enter);enter=false;
  const L=ui().nav||NAV,home=L.includes(tab)?tab:{habit:'habits',hform:'habits',chapter:'library',shelf:'library',book:'library',page:'library'}[tab]||'more',cur=L.includes(home)?home:'more';
  document.querySelectorAll('nav button').forEach(b=>b.dataset.tab===cur?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  renderRun();popped();
  const f=editing&&view.querySelector('.card .field input');if(f&&render.e!==editing)f.focus();else scrollTo(0,y);render.e=editing}
function buildNav(){const n=$('nav'),L=Array.isArray(ui().nav)&&ui().nav.length===5&&ui().nav.every(k=>TABS[k])?ui().nav:(delete ui().nav,NAV);n.replaceChildren(...[...L,'more'].map(k=>el('button',{type:'button','data-tab':k,on:{click:()=>show(k)}},icon(TABS[k][1]),TABS[k][0])))}
let shown=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(shown!==today()&&!editing){shown=today();render()}}});
applyLook();buildNav();render();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
