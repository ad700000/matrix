'use strict';
/* Pictures from the private file, training, cooking, sleep, psychology and the dream page. Loaded between extra.js and app.js. */

/* ---------- pictures: too big for the normal storage, so they live in the phone's own database ---------- */
let PICS={},RAW={};
const picDb=()=>new Promise((ok,no)=>{const r=indexedDB.open('matrix',1);r.onupgradeneeded=()=>r.result.createObjectStore('pics');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function picsOn(){try{const d=await picDb(),t=d.transaction('pics'),s=t.objectStore('pics'),k=s.getAllKeys(),v=s.getAll();await new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=no});for(const u of Object.values(RAW))URL.revokeObjectURL(u);RAW={};k.result.forEach((n,i)=>RAW[n]=URL.createObjectURL(v.result[i]));d.close();swapIn()}catch(e){}}
const goodPics=p=>!!p&&typeof p==='object'&&!Array.isArray(p)&&Object.keys(p).length<400&&Object.entries(p).every(([k,v])=>/^[a-z][a-z0-9-]{1,40}$/.test(k)&&goodPhoto(v));
async function picsIn(p){const B=Object.entries(p).map(([k,v])=>{const [a,b]=v.split(','),s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return[k,new Blob([u],{type:a.slice(5).split(';')[0]})]});
  const d=await picDb(),t=d.transaction('pics','readwrite'),s=t.objectStore('pics');s.delete(IDBKeyRange.bound('a','n\uffff'));s.delete(IDBKeyRange.bound('p','z\uffff'));for(const [k,b] of B)if(!k.startsWith('o-'))s.put(b,k);await new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)});d.close();await picsOn()}
const bg=n=>PICS[n]?'background-image:url("'+PICS[n]+'")':'', ph=(n,c='')=>PICS[n]?el('div',{className:'ph '+c,style:bg(n)}):null;
const arr=(a,f)=>Array.isArray(a)&&a.every(f), num=Number.isFinite;
const goodMore=p=>(!p.gym||(str(p.gym.note)&&p.gym.moves&&Object.values(p.gym.moves).every(m=>m&&[m.name,m.pic,m.target,m.how,m.tip].every(str)&&num(m.rest))&&arr(p.gym.parts,x=>x&&[x.id,x.name,x.pic,x.line].every(str)&&arr(x.moves,k=>k in p.gym.moves))&&arr(p.gym.days,x=>x&&[x.id,x.name,x.time].every(str)&&arr(x.moves,k=>k in p.gym.moves))&&arr(p.gym.read,x=>arr(x,str))&&arr(p.gym.quotes,q=>q&&str(q.text)&&str(q.by))))
  &&(!p.recipes||arr(p.recipes,r=>r&&[r.id,r.title,r.group,r.level,r.line,r.tip,r.pic].every(str)&&[r.mins,r.serves,r.protein,r.kcal].every(num)&&arr(r.steps,str)&&arr(r.ing,i=>Array.isArray(i)&&(i[0]===null||num(i[0]))&&str(i[1])&&str(i[2]))))
  &&(!p.basics||arr(p.basics,b=>arr(b,str)))&&(!p.dream||arr(p.dream,x=>x&&[x.id,x.pic,x.when,x.title,x.line].every(str)))&&(!p.quiz||arr(p.quiz,q=>q&&[q.q,q.a,q.why].every(str)))&&(!p.alts||(typeof p.alts==='object'&&Object.values(p.alts).every(a=>arr(a,str))))&&(!p.likes||(typeof p.likes==='object'&&Object.values(p.likes).every(a=>arr(a,str))))&&(!p.src||(typeof p.src==='object'&&Object.values(p.src).every(str)))&&[p.wall,p.principles].every(a=>!a||arr(a,str));

/* ---------- choosing pictures ---------- */
const picName=k=>k==='matrix'?'Matrix':k==='review'?'Review':k==='design'?'Make it yours':k==='grow'?'Mind':k==='you'?'You':TABS[k]?TABS[k][0]:'Shelf: '+SHELF.find(x=>'s-'+x[0]===k)[1];
let when='';
const WHEN=[['','All day'],['morning','Morning'],['day','Day'],['evening','Evening'],['night','Night']];
function vPics(){if(enter)picMode='';const k=PICFOR[arg]?arg:'today',u=ui(),W=k==='today'&&when,K=W?'today-'+W:k,v=(u.photos||{})[K],set=(x,t)=>{u.photos={...u.photos};if(x){u.photos[K]=x;if(x.startsWith('f:')&&u.rotate){like(K,x.slice(2),true);u.pin={...u.pin,[K]:[today(),x.slice(2)]}}if(W)delete u.photos.today}else if(k==='today')for(const p of WHEN)delete u.photos[p[0]?'today-'+p[0]:'today'];else delete u.photos[K];save();render();say(t||(W?'Changed. It shows '+(W==='night'?'at night.':W==='day'?'during the day.':'in the '+W+'.'):'Changed.'))},some=k==='today'&&WHEN.some(p=>(u.photos||{})[p[0]?'today-'+p[0]:'today']);
  const cell=(url,on,f,n)=>el('button',{type:'button','aria-label':n||'Use this picture','aria-pressed':String(on),style:'background-image:url("'+url+'")',on:{click:f}}),file=n=>modeCell(n,K,()=>cell(PICS[n],turn(k)?turn(k)===n:v==='f:'+n||(!v&&n==='h-'+k),()=>set(n==='h-'+k&&!u.rotate?'':'f:'+n))),grid=L=>el('div',{className:'pics'},...L);
  const T=k==='today',near=T?['morning','day','evening','night'].flatMap(p=>altsOf('today-'+p)):[...(PICS['h-'+k]?['h-'+k]:[]),...altsOf(k)],mine=mineList().filter(n=>PICS[n]),sets=Object.keys(S.pack&&S.pack.alts||{}).filter(n=>/^[A-Z]/.test(n)&&altsOf(n).length),rest=Object.keys(PICS).filter(n=>/^[chl]-/.test(n)&&n!=='l-wall');
  return[hero(k,picName(k),'Pick a picture'),btn('Back',()=>history.back(),'back'),
   T&&btn('Follow the time of day'+(!some?' (on now)':''),()=>set('','It changes for the morning, the day, the evening and the night.'),!some?'main wide':'wide'),
   T&&el('h2',{textContent:'When should it show?'}),T&&el('div',{className:'chips when'},...WHEN.map(([p,n])=>el('button',{type:'button',textContent:n,className:p===when?'sel':'','aria-pressed':String(p===when),on:{click:()=>{when=p;render()}}}))),
   ...modeBar(K,()=>ownPhoto(K)),
   (mine.length||near.length)&&grid([...mine.map(file),...(T&&!picMode?['moon','milky','lake','dusk'].map(p=>cell('h-'+p+'.webp',v===p,()=>set(p),PIC[p])):[]),...near.map(file)]),
   sets.length&&el('h2',{textContent:'Collections'}),...sets.map(n=>fold('set'+n,n,altsOf(n).length+' pictures',grid(altsOf(n).map(file)))),
   !picMode&&fold('firstpics','The first ones',Object.keys(PIC).length+' pictures',grid(Object.entries(PIC).map(([p,n])=>cell('h-'+p+'.webp',v===p||(!v&&!T&&!PICS['h-'+k]&&PICFOR[k]===p),()=>set(p,n+'.'),n)))),
   rest.length&&fold('allpics','From your chapters and dream life',rest.length+' pictures',grid(rest.map(file))),removedPart()].filter(Boolean)}
async function picPut(n,b){try{const d=await picDb(),t=d.transaction('pics','readwrite'),s=t.objectStore('pics');b?s.put(b,n):s.delete(n);await new Promise((ok,no)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});d.close();await picsOn();return true}catch(e){say('Your phone had no room for that picture.');return false}}
function ownPhoto(k,done){const i=el('input',{type:'file',accept:'image/*',multiple:true});i.addEventListener('change',()=>{const F=[...i.files];if(F.length>1)addPhotos(F,done?'':k);else if(F[0])usePhoto(k,F[0],done)});i.click()}
function usePhoto(k,f,done){const r=new FileReader();r.onerror=()=>say('That picture could not be opened.');r.onload=()=>{const m=new Image();m.onerror=()=>say('That picture could not be opened.');m.onload=()=>{const s=Math.min(1,1600/Math.max(m.width,m.height)),c=el('canvas',{width:Math.round(m.width*s),height:Math.round(m.height*s)});c.getContext('2d').drawImage(m,0,0,c.width,c.height);
    c.toBlob(async b=>{const n='o-'+Date.now().toString(36);if(b&&await picPut(n,b)){if(done)return done('f:'+n);ui().photos={...ui().photos,[k]:'f:'+n};like(k,n,true);ui().pin={...ui().pin,[k]:[today(),n]};if(k.startsWith('today-'))delete ui().photos.today;save();render();say('Your photo is in place.')}},'image/jpeg',.86)};m.src=r.result};r.readAsDataURL(f)}
let sky=null;setInterval(()=>{const p=partOf();if(sky&&p!==sky&&tab==='today'&&!editing&&!runOpen)render();sky=p},30000);

/* ---------- headings that open with a tap ---------- */
const FOLD=new Set();
function fold(key,title,sub,...kids){const D=el('details',{className:'fold',open:FOLD.has(key),on:{toggle:()=>{D.open?FOLD.add(key):FOLD.delete(key)}}},el('summary',{},el('b',{textContent:title}),sub&&el('small',{textContent:sub})),el('div',{className:'inside'},...kids.filter(Boolean)));return D}
const readOf=L=>L.filter(c=>S.read[c.id]).length+' of '+L.length+' read';
const stat=(...a)=>el('div',{className:'stats'},...a.map(([b,s])=>el('div',{},el('b',{textContent:b}),el('small',{textContent:s}))));
const chips=(L,cur,f)=>el('div',{className:'chips'},...L.map(x=>el('button',{type:'button',textContent:x,className:x===cur?'sel':'','aria-pressed':String(x===cur),on:{click:()=>f(x)}})));
const quote=q=>el('figure',{},el('blockquote',{textContent:q.text}),q.by&&el('figcaption',{textContent:q.by}));
let lock=null;async function awake(on){try{if(on&&!lock){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null)}else if(!on&&lock){const l=lock;lock=null;await l.release()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&runOpen&&(gym||cook))awake(true)});

/* ---------- training ---------- */
const GY=()=>S.pack&&S.pack.gym, setsOf=(d,x)=>S.work[d]&&S.work[d].sets&&S.work[d].sets[x]||[];
const worked=d=>!!S.work[d]&&(Object.values(S.work[d].did||{}).some(v=>v.trim())||Object.values(S.work[d].sets||{}).some(a=>a.length));
const trained=()=>nights(7).filter(worked).length;
const want=m=>+((/^(\d+) (?:sets|holds)/.exec(m.target)||[0,1])[1]), unit=m=>/second/.test(m.target)?'seconds':/minutes/.test(m.target)?'minutes':'reps';
const low=m=>+((/of (\d+)/.exec(m.target)||/^(\d+) (?:minutes|slow)/.exec(m.target)||[0,unit(m)==='minutes'?2:5])[1]);
const partSets=(p,d)=>p.moves.reduce((a,x)=>a+setsOf(d,x).length,0), weekSets=(p,m)=>[0,1,2,3,4,5,6].reduce((a,i)=>a+partSets(p,add(m,i)),0);
const goalOf=p=>/neck|core/.test(p.id)?6:8;
const power=(m,[kg,n])=>m.kg?kg*(1+n/30):n, bestOf=(x,m,before)=>Math.max(0,...Object.keys(S.work).filter(d=>!before||d<before).flatMap(d=>setsOf(d,x)).map(s=>power(m,s)));
const lastDay=(x,d)=>Object.keys(S.work).filter(k=>k<d&&setsOf(k,x).length).sort().pop();
const setTxt=(m,s)=>(m.kg&&s[0]?s[0]+' kg x ':'')+s[1]+(unit(m)==='seconds'?' s':unit(m)==='minutes'?' min':'');
const ago=d=>{const n=diff(today(),d);return n?n===1?'yesterday':n+' days ago':'today'};
let motto=0;
function vWorkout(){const d=today(),g=GY();
  const out=[hero('workout','Workout','Strong, even, able to do anything',ring(trained()/4,'tr',trained()+' of 4','this week'))];
  const st=el('div',{},...physio(d).slice(1)),phn=S.physio.filter(x=>(S.phys[d]||{})[x.id]).length;
  if(!g)return[...out,el('p',{className:'soft',textContent:'Your training plan comes with your private file.'}),fold('phys','Your stretches',S.physio.length?phn+' of '+S.physio.length+' today':'',st)];
  if(enter&&g.quotes.length)motto=Math.floor(Math.random()*g.quotes.length);
  if(S.gym&&S.gym.d===d&&S.gym.i<S.gym.list.length)out.push(btn('Carry on: '+S.gym.name+', '+(S.gym.i+1)+' of '+S.gym.list.length,()=>runGym(),'main wide'));
  if(g.quotes.length)out.push(quote(g.quotes[motto%g.quotes.length]));
  const seq=g.days.filter(x=>x.id!=='easy'),lastId=Object.keys(S.work).sort().reverse().map(x=>S.work[x].id).find(i=>seq.some(x=>x.id===i)),nx=seq[(seq.findIndex(x=>x.id===lastId)+1)%seq.length];
  out.push(fuel('gym'));
  out.push(el('h2',{textContent:'Train'}),el('div',{className:'cards'},...g.days.map(x=>el('button',{type:'button',className:'pcard short2',on:{click:()=>show('gday',x.id)}},el('span',{className:'ph',style:bg({push:'m-chest',pull:'m-back',frame:'m-biceps'}[x.id]||'g-pinch')}),el('span',{className:'in'},el('b',{textContent:x.name}),el('small',{textContent:(x===nx?'Next for you · ':'')+x.time}))))));
  out.push(el('h2',{textContent:'Body parts'}),el('p',{className:'soft',textContent:'The ring fills with your sets this week. Tap the picture to train it, or the name to see how.'}),el('div',{className:'card'},...g.parts.map(p=>partRow(p))));
  out.push(fold('phys','Your stretches',S.physio.length?phn+' of '+S.physio.length+' today':'Add the ones from your physio',st),month(),bests(),measures(),
    fold('gread','How to grow, from the videos you like',g.read.length+' short parts',...g.read.map((r,i)=>fold('gr'+i,r[0],'',...r.slice(1).join('\n').split(/\n+/).map(t=>el('p',{textContent:t}))))),el('p',{className:'soft',textContent:g.note}));
  return out}
function partRow(p){const d=today(),m=monday(d),n=weekSets(p,m),G=goalOf(p),l=Object.keys(S.work).filter(x=>partSets(p,x)).sort().pop();
  return el('div',{className:'hrow'},el('button',{type:'button',className:'hbtn'+(n>=G?' on':''),'data-id':'gp'+p.id,'aria-label':'Train '+p.name+', '+n+' of '+G+' sets this week',on:{click:()=>startGym(p.name,p.moves.slice(0,4),p.id)}},ring(n/G,'gp'+p.id,'',''),el('i',{className:'ic',style:bg(p.pic)+(PICS[p.pic]?';background-size:cover;background-position:center':'')})),
    el('button',{type:'button',className:'hname',on:{click:()=>show('part',p.id)}},el('b',{textContent:p.name}),el('small',{textContent:n+' of '+G+' sets · '+rested(p)}),el('span',{className:'dots','aria-hidden':'true'},...[0,1,2,3,4,5,6].map(i=>el('i',{className:partSets(p,add(m,i))?'on':'',style:'--hue:var(--main)'})))))}
const heroPic=(n,title,sub,extra)=>{const h=hero('workout',title,sub,extra);h.classList.add('tall');h.querySelector('.swap')?.remove();if(RAW[n])h.append(el('button',{type:'button',className:'swap',textContent:'Change picture',on:{click:()=>show('swap',n)}}));if(PICS[n])h.querySelector('.pic').style.cssText=bg(n);return h};
function moveCard(x){const m=GY().moves[x],l=lastDay(x,add(today(),1)),b=bestOf(x,m);
  return fold('mv'+x,m.name,m.target,ph(m.pic),el('p',{textContent:m.how}),m.tip&&el('p',{className:'tipp',textContent:m.tip}),l&&el('p',{className:'soft',textContent:'Last time, '+ago(l)+': '+setsOf(l,x).map(s=>setTxt(m,s)).join(', ')+(m.kg&&b?'. Best about '+Math.round(b)+' kg for one.':'')}),btn('Only this one',()=>startGym(m.name,[x],'')))}
function vGday(){const x=GY()&&GY().days.find(y=>y.id===arg);if(!x)return vWorkout();
  return[heroPic({push:'m-chest',pull:'m-back',frame:'m-biceps'}[x.id]||'g-pinch',x.name,x.time+' · '+x.moves.length+' exercises'),btn('Back',()=>history.back(),'back'),btn('Start',()=>startGym(x.name,x.moves,x.id),'main wide'),...x.moves.map(moveCard),el('p',{className:'soft',textContent:GY().note})]}
function vPart(){const p=GY()&&GY().parts.find(y=>y.id===arg);if(!p)return vWorkout();const d=today(),W=18,s0=add(monday(d),-7*(W-1)),G=goalOf(p),wk=Array.from({length:W},(_,i)=>weekSets(p,add(s0,7*i))),all=Object.keys(S.work).reduce((a,x)=>a+partSets(p,x),0),l=Object.keys(S.work).filter(x=>partSets(p,x)).sort().pop();
  const cells=Array.from({length:W*7},(_,i)=>{const x=add(s0,i),n=x>d?0:partSets(p,x);return el('i',{style:'--hue:var(--main);--a:'+(n?Math.min(1,.3+n/8):0),title:nice(x),className:x>d?'off':''})});
  return[heroPic(p.pic,p.name,p.line),btn('Back',()=>history.back(),'back'),stat([wk[W-1]+'/'+G,'sets this week'],[Math.max(...wk),'best week'],[all,'sets in total'],[l?ago(l).replace(' days ago','d'):'-','last time']),
    el('div',{className:'card'},el('div',{className:'heat',role:'img','aria-label':'Your last eighteen weeks'},...cells),el('small',{className:'soft',textContent:'Your last 18 weeks. Brighter means more sets.'})),btn('Train it now',()=>startGym(p.name,p.moves.slice(0,4),p.id),'main wide'),el('h2',{textContent:'Exercises'}),...p.moves.map(moveCard)]}
const MS=[['kg','Weight, kg'],['fore','Forearm, cm'],['arm','Upper arm, cm'],['sh','Shoulders, cm'],['neck','Neck, cm']];
function measures(){const L=S.meas,f={},a=L[0],z=L[L.length-1];
  return fold('meas','My measurements',z?'Last on '+nice(z.d):'Once a month, same morning',L.length>1&&el('div',{className:'stats'},...MS.filter(([k])=>a[k]&&z[k]).slice(0,5).map(([k,t])=>{const c=Math.round((z[k]-a[k])*10)/10;return el('div',{},el('b',{textContent:(c>0?'+':'')+c}),el('small',{textContent:t.split(',')[0]}))})),
    el('div',{className:'grid2'},...MS.map(([k,t])=>{f[k]=el('input',{type:'number',step:'0.1',min:0,inputMode:'decimal',placeholder:z&&z[k]?String(z[k]):''});return el('label',{className:'field'},t,f[k])})),
    btn('Save today',()=>{const r={d:today()};for(const [k] of MS)if(+f[k].value>0)r[k]=+f[k].value;if(Object.keys(r).length<2)return say('Fill in at least one.');const o=L.findIndex(x=>x.d===r.d);if(o>=0)L[o]={...L[o],...r};else L.push(r);save();render();say('Saved.')},'main'))}

function startGym(name,list,id){if(S.timer)return say('Finish or reset your timer first.');S.gym={name,list:[...list],i:0,d:today(),t:Date.now(),id,best:[]};save();runGym()}
function runGym(){gym={rest:0,q:Math.floor(Math.random()*999)};try{snd=snd||new AudioContext()}catch(e){}openRun();awake(true);render()}
function gymDone(){const s=S.gym;S.gym=null;save();gym={over:s};celebrate();buzz([80,60,80])}
function logSet(m,x,kg,n){const s=S.gym,d=s.d,w=S.work[d]=S.work[d]||{};w.id=s.id&&GY().days.some(y=>y.id===s.id)?s.id:w.id||'';w.sets=w.sets||{};const old=bestOf(x,m,d),so=Math.max(0,...setsOf(d,x).map(q=>power(m,q)));(w.sets[x]=w.sets[x]||[]).push([kg,n]);const p=power(m,[kg,n]);
  if(old&&p>old&&p>so){if(!s.best.includes(m.name))s.best.push(m.name);say('New best on '+m.name.toLowerCase()+'.');soon(()=>burst($('#run .ring'),16))}
  gym.kg=gym.n=null;gym.hold=0;if(setsOf(d,x).length>=want(m)){s.i++;if(s.i>=s.list.length)return gymDone()}
  gym.len=m.rest;gym.rest=Date.now()+m.rest*1e3;gym.q++;save();buzz(20)}
function stepper(l,v,by,f){const i=el('input',{type:'number',inputMode:'decimal',step:'any',min:0,value:v,'aria-label':l,on:{input:()=>f(Math.max(0,+i.value||0))}}),mv=k=>()=>{i.value=Math.max(0,Math.round((+i.value+k)*100)/100);f(+i.value);buzz(8)};
  return el('div',{className:'stepper'},el('small',{textContent:l}),el('div',{},el('button',{type:'button',textContent:'−','aria-label':'Less '+l,on:{click:mv(-by)}}),i,el('button',{type:'button',textContent:'+','aria-label':'More '+l,on:{click:mv(by)}})))}
function gymRun(){const M=GY().moves,Q=GY().quotes;
  if(gym.over){const o=gym.over,k=o.list.flatMap(x=>setsOf(o.d,x).map(s=>[M[x],s])),kg=k.reduce((a,[m,s])=>a+(m.kg&&unit(m)==='reps'?s[0]*s[1]:0),0);return[ring(1,'gymx','✓',''),el('h2',{textContent:o.name+', done'}),stat([k.length,'sets'],[Math.round(kg),'kg moved'],[Math.max(1,Math.round((Date.now()-o.t)/6e4)),'minutes']),o.best.length&&el('p',{textContent:'New best: '+o.best.join(', ')+'.'}),Q.length&&quote(Q[gym.q>=0?gym.q%Q.length:0]),el('h3',{textContent:'Now feed it'}),el('p',{textContent:protOf(o.d)>=protGoal()?'You already have your protein for today. Drink water and rest.':(protGoal()-protOf(o.d))+' g of protein to go today. Pick one of these.'}),protOf(o.d)<protGoal()&&el('div',{className:'cards eatnow'},...pickFor(true).map(r=>{const c=rcard(r);c.addEventListener('click',()=>{runOpen=false;gym=null;awake(false);render()});return c})),btn('Close',closeRun,'main')]}
  const s=S.gym;if(!s){return[el('h2',{textContent:'Nothing running'}),btn('Close',closeRun,'main')]}
  const x=s.list[s.i],m=M[x],done=setsOf(s.d,x),n=want(m),u=unit(m);
  if(gym.rest||gym.hold){const end=gym.rest||gym.hold,g=ring(1,'gymr','','','huge');g.querySelector('span').replaceChildren(el('b',{textContent:Math.max(0,Math.ceil((end-Date.now())/1000))}),el('small',{textContent:gym.rest?'rest':'hold'}));
    return gym.rest?[g,Q.length&&el('div',{className:'saying'},quote(Q[gym.q%Q.length])),el('p',{textContent:'Next: '+m.name+', set '+(done.length+1)+' of '+n}),el('div',{className:'btns'},btn('I\'m ready',()=>{gym.rest=0;render()},'main'),btn('+15 seconds',()=>{gym.rest+=15e3;gym.len+=15;render()}),btn('Close',closeRun))]
      :[g,el('h2',{textContent:m.name}),el('p',{textContent:m.tip||m.how}),btn('Stop here',()=>{const got=Math.max(1,Math.round(gym.len-(gym.hold-Date.now())/1000));logSet(m,x,gym.kg||0,u==='minutes'?Math.max(1,Math.round(got/60)):got);render()},'main')]}
  const l=lastDay(x,s.d),L=l?setsOf(l,x):[],ref=done[done.length-1]||L[0];if(gym.kg==null)gym.kg=ref?ref[0]:m.kg?5:0;if(gym.n==null)gym.n=(L[done.length]||ref||[0,low(m)])[1];
  const secs=()=>gym.n*(u==='minutes'?60:1);
  return[el('p',{className:'soft top',textContent:s.name+' · '+(s.i+1)+' of '+s.list.length}),fill((s.i+done.length/n)/s.list.length,'gymf'),ph(m.pic,'big'),el('h2',{textContent:m.name}),el('p',{textContent:'Set '+(done.length+1)+' of '+n+' · '+m.target}),
    el('p',{className:'soft',textContent:l?'Last time: '+L.map(q=>setTxt(m,q)).join(', ')+'. '+(topped(m,L)?'You reached the top every time, so add 1 or 2 kg today.':'Beat one of them.'):'First time, so start light. You should have two or three left at the end.'}),
    !done.length&&warm(m,gym.kg)&&el('p',{textContent:warm(m,gym.kg)}),
    el('div',{className:'steppers'},m.kg&&stepper('Weight, kg',gym.kg,1,v=>gym.kg=v),stepper(u==='reps'?'Reps':u[0].toUpperCase()+u.slice(1),gym.n,u==='seconds'?5:1,v=>gym.n=v)),
    btn('Set done',()=>{if(!(gym.n>0))return say('How many did you do?');logSet(m,x,m.kg?gym.kg:0,gym.n);render()},'main wide'),u!=='reps'&&btn('Time it for me',()=>{gym.len=secs()+4;gym.hold=Date.now()+gym.len*1e3;gym.len=secs();render()},'wide'),
    fold('ghow','How to do it','',el('p',{textContent:m.how}),m.tip&&el('p',{textContent:m.tip}),moveNote(x)),S.mnote[x]&&el('p',{className:'soft',textContent:'Your note: '+S.mnote[x]}),
    el('div',{className:'btns'},done.length>0&&btn('Take back last set',()=>{done.pop();gym.kg=gym.n=null;save();render()}),btn('Skip this one',()=>{s.i++;gym.kg=gym.n=null;if(s.i>=s.list.length)gymDone();else save();render()}),btn('Close',closeRun)),].flat()}

/* ---------- food feeds the training, training feeds the food ---------- */
const setsToday=()=>Object.values((S.work[today()]||{}).sets||{}).reduce((a,x)=>a+x.length,0);
const pickFor=after=>{const R=RC();if(!R.length)return[];const L=after?[...R].sort((a,b)=>b.protein-a.protein).slice(0,8):R.filter(r=>r.mins<=35&&r.ing.some(i=>/rice|pasta|spaghetti|wrap|oat|macaroni/i.test(i[2]))),n=L.length,i=((diff(today(),'2027-01-01')%n)+n)%n;return n?[...new Set([L[i],L[(i+1)%n]])]:[]};
function fuel(where){if(!GY()||!RC().length)return null;const d=today(),G=protGoal(),p=protOf(d),n=setsToday(),t=worked(d),need=Math.max(0,G-p),both=nights(7).filter(x=>worked(x)&&protOf(x)>=G*.8).length;
  const line=t?(need?'You trained today'+(n?', '+n+' sets':'')+'. '+need+' g of protein to go.':'Trained and fed. Now sleep, so your body can use it.'):need?'Nothing trained yet. Eat something with rice, pasta or a wrap one or two hours before you start.':'You\'ve eaten for it. Now use it.';
  return el('div',{className:'card fuel'},el('h3',{textContent:'Fuel'}),el('p',{textContent:line}),
    el('div',{className:'fbars'},...nights(7).map(x=>el('div',{'aria-label':nice(x)+': '+protOf(x)+' g protein'+(worked(x)?', trained':'')},el('span',{},el('i',{style:'height:'+Math.min(100,protOf(x)/G*100)+'%'})),el('u',{className:worked(x)?'on':''}),el('small',{textContent:'SMTWTFS'[toD(x).getDay()]})))),
    el('small',{className:'soft',textContent:'The bar is protein. The dot is training. '+(both?both+(both===1?' day':' days')+' this week had both.':'Aim for days with both.')}),
    need>0&&el('div',{className:'cards'},...pickFor(t).map(rcard)),
    el('div',{className:'btns'},where==='food'?!t&&btn('Go and train',()=>show('workout'),'main'):need>0&&btn('See all the food',()=>show('food'))))}

/* ---------- cooking ---------- */
let cook=null, FF='All', HAVE=new Set(), EAT={};
const RC=()=>S.pack&&S.pack.recipes||[], protGoal=()=>S.pack&&S.pack.food&&num(S.pack.food.protein)?S.pack.food.protein:110;
function eat(g,t,k=0){const d=today();(S.prot[d]=S.prot[d]||[]).push([t,g,k]);save();render();say(t+': '+g+' g of protein'+(k?', '+k+' kcal':'')+'.')}
const protOf=d=>(S.prot[d]||[]).reduce((a,x)=>a+x[1],0);
const amount=(a,u)=>{if(a===null)return'';if(/^(g|ml|kg)$/.test(u))return String(Math.round(a/5)*5||Math.round(a));const w=Math.floor(a+.05),f=a-w;return(w||'')+(f>.62?'¾':f>.4?'½':f>.17?'¼':'')||'¼'};
const ingTxt=(i,k)=>[i[0]===null?'':amount(i[0]*k,i[1]),i[1],i[2]].filter(Boolean).join(' ');
function rcard(r){return el('button',{type:'button',className:'pcard',on:{click:()=>show('recipe',r.id)}},el('span',{className:'ph',style:bg(r.pic)}),el('span',{className:'in'},el('b',{textContent:r.title}),el('small',{textContent:r.mins+' min · '+r.protein+' g protein'})))}
function vFood(){const F=S.pack&&S.pack.food,d=today(),f=S.food[d]||{ticks:{},note:''},R=RC(),p=protOf(d),G=protGoal();
  if(!F)return[hero('food','Food','Cooked at home, cooked well'),el('p',{textContent:'Your recipes come with your private file.'})];
  const out=[hero('food','Food','Cooked at home, cooked well',ring(p/G,'prot'+d,p+' g','of '+G+' g protein'))];
  out.push(btn('Add what I ate',()=>show('ate'),'main wide'),stat([kcalOf(d),'kcal of '+kGoal()],[p+' g','protein of '+G],[(S.prot[d]||[]).length,'things eaten']),fuel('food'),week7());
  if(R.length){const t=R[((diff(d,'2027-01-01')*5)%R.length+R.length)%R.length];
    out.push(el('h2',{textContent:'Tonight?'}),el('button',{type:'button',className:'pcard feat',on:{click:()=>show('recipe',t.id)}},el('span',{className:'ph',style:bg(t.pic)}),el('span',{className:'in'},el('b',{textContent:t.title}),el('small',{textContent:t.line}),el('small',{textContent:t.mins+' min · '+t.level+' · '+t.protein+' g protein'}))));
    const g=['All',...new Set(R.map(r=>r.group))];if(!g.includes(FF))FF='All';out.push(el('h2',{textContent:'All recipes'}),chips(g,FF,x=>{FF=x;render()}),el('div',{className:'cards'},...R.filter(r=>FF==='All'||r.group===FF).map(rcard)))}
  const keep=()=>{S.food[d]=f;save()},note=el('textarea',{value:f.note,placeholder:'What did you eat, and how did you feel after?','aria-label':'Food note',on:{input:()=>{f.note=note.value;keep()}}}),nt=Object.keys(f.ticks).length,left=S.shop.filter(x=>!x.on).length;
  out.push(fold('shop','Shopping list',S.shop.length?left+' to buy':'Empty',...shopList()),
    fold('plate','Today\'s plate',nt+' of '+F.ticks.length,...F.ticks.map(t=>check('fd'+t,t,'',!!f.ticks[t],v=>{if(v)f.ticks[t]=1;else delete f.ticks[t];S.food[d]=f})),note),
    (S.pack.basics||[]).length&&fold('basics','Cook like you know how',S.pack.basics.length+' rules that fix most food',...S.pack.basics.map(b=>el('p',{},el('b',{textContent:b[0]+'. '}),b[1]))),
    fold('buy','What to buy','Good food from the market',el('p',{className:'soft',textContent:F.note}),...F.groups.map((g,i)=>fold('buy'+i,g.title,'',...g.items.map(x=>el('p',{},el('b',{textContent:x.name}),el('br'),x.why))))),fold('plates','Easy plates','',...F.plates.map(x=>el('p',{textContent:x}))),PL('diets').length&&fold('diets','Which way of eating?','The popular ones, and which is yours',...PL('diets').map(b=>el('p',{},el('b',{textContent:b[0]+'. '}),b[1]))));
  return out.filter(Boolean)}
function shopList(){const i=el('input',{placeholder:'Add something',maxLength:100,'aria-label':'Add to the list'}),put=()=>{if(!i.value.trim())return i.focus();S.shop.push({t:i.value.trim()});save();render()};i.addEventListener('keydown',e=>{if(e.key==='Enter')put()});
  return[...S.shop.map((x,k)=>check('sh'+k,x.t,'',!!x.on,v=>{x.on=v})),el('div',{className:'quick'},i,btn('Add',put)),S.shop.some(x=>x.on)&&btn('Clear what I bought',()=>{S.shop=S.shop.filter(x=>!x.on);save();render()})]}
function vRecipe(){const r=RC().find(x=>x.id===arg);if(!r)return vFood();if(enter)HAVE=new Set();const n=EAT[r.id]||r.serves,k=n/r.serves,c=S.cook[r.id];
  const more=q=>{EAT[r.id]=Math.max(1,Math.min(12,n+q));render()};
  return[heroPic(r.pic,r.title,r.line),btn('Back',()=>history.back(),'back'),stat([r.mins,'minutes'],[r.protein+' g','protein'],[r.kcal,'kcal each'],[c?c.n:0,c&&c.n===1?'time cooked':'times cooked']),
    btn('Cook it, step by step',()=>{if(S.timer)return say('Finish or reset your timer first.');cook={id:r.id,i:0,end:0};try{snd=snd||new AudioContext()}catch(e){}openRun();awake(true);render()},'main wide'),
    el('div',{className:'port'},el('h2',{textContent:'Ingredients'}),el('div',{},el('button',{type:'button',textContent:'−','aria-label':'Fewer plates',on:{click:()=>more(-1)}}),el('b',{textContent:n+(n===1?' plate':' plates')}),el('button',{type:'button',textContent:'+','aria-label':'More plates',on:{click:()=>more(1)}}))),
    el('div',{className:'card'},...r.ing.map((x,i)=>check('ig'+i,ingTxt(x,k),'',HAVE.has(i),v=>{v?HAVE.add(i):HAVE.delete(i)}))),
    btn('Put the rest on my shopping list',()=>{const L=r.ing.filter((x,i)=>!HAVE.has(i)&&!/^salt/.test(x[2])).map(x=>ingTxt(x,k));for(const t of L)if(!S.shop.some(y=>y.t===t&&!y.on))S.shop.push({t});save();say(L.length+' things are on your list.')}),
    el('h2',{textContent:'How'}),el('ol',{className:'steps'},...r.steps.map(x=>el('li',{textContent:x}))),el('div',{className:'card you'},el('h3',{textContent:'Worth knowing'}),el('p',{textContent:r.tip})),
    btn('I ate a plate of this',()=>eat(r.protein,r.title,r.kcal),'wide')]}
const WORD={one:1,two:2,three:3,four:4,five:5,ten:10,fifteen:15,twenty:20};
const timesIn=t=>[...new Set([...t.matchAll(/(\d+|one|two|three|four|five|ten|fifteen|twenty)(?: more)? (minute|hour)s?/gi)].map(m=>(+m[1]||WORD[m[1].toLowerCase()])*(m[2][0].toLowerCase()==='h'?60:1)))].filter(x=>x>0&&x<=240).slice(0,3);
function cookRun(){const r=RC().find(x=>x.id===cook.id),N=r.steps.length;
  if(cook.i>=N)return[ring(1,'cookx','✓',''),el('h2',{textContent:'Serve it hot'}),el('p',{textContent:'Sit down for it, with no phone. You made this.'}),btn('I ate this, add '+r.protein+' g',()=>{const c=S.cook[r.id]=S.cook[r.id]||{n:0};c.n++;c.last=today();closeRun();eat(r.protein,r.title);celebrate()},'main wide'),btn('I cooked it for others',()=>{const c=S.cook[r.id]=S.cook[r.id]||{n:0};c.n++;c.last=today();save();closeRun();celebrate()},'wide'),btn('Close',closeRun)];
  const t=timesIn(r.steps[cook.i]),k=(EAT[r.id]||r.serves)/r.serves;
  return[el('p',{className:'soft top',textContent:'Step '+(cook.i+1)+' of '+N}),fill((cook.i+1)/N,'cookf'),cook.end?el('div',{className:'ctime'},el('b',{textContent:mmss(Math.max(0,cook.end-Date.now()))}),btn('Stop',()=>{cook.end=0;render()})):null,el('p',{className:'cstep',textContent:r.steps[cook.i]}),
    t.length&&el('div',{className:'btns'},...t.map(m=>btn('Timer, '+(m>=60?hm(m):m+' min'),()=>{cook.end=Date.now()+m*6e4;render()}))),
    fold('cing','Ingredients','',...r.ing.map(x=>el('p',{textContent:ingTxt(x,k)}))),
    el('div',{className:'btns two'},btn('Back',()=>{if(cook.i){cook.i--;render()}else closeRun()}),btn(cook.i+1<N?'Next':'Done',()=>{cook.i++;if(cook.i>=N)buzz([80,60,80]);render()},'main')),btn('Close',closeRun)]}

/* ---------- sleep ---------- */
const WIND=['Write tomorrow down','Phone charging in another room','Lights low','Wash your face, brush your teeth','Paper pages, not a screen','Five slow minutes of breathing'];
const mor=t=>{const [h,m]=t.split(':').map(Number);return h*60+m}, clk=m=>{m=(m+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
function wakePlan(){const w=S.wake;if(!w)return null;const n=Math.floor(diff(today(),w.from)/3),a=mor(w.now),g=mor(w.goal),at=k=>Math.max(g,a-15*k);return{t:at(n),next:at(n+1),day:add(w.from,(n+1)*3),done:at(n)===g}}
function vHealth(){const d=today(),z=S.sleep[d]||{},st=sleepStats(),sl=slept(z),W=S.wind[d]||{},wn=WIND.filter((_,i)=>W[i]).length,p=wakePlan(),L=chapters('sleep'),tm=add(d,1);
  const time=(k,l)=>{const i=el('input',{type:'time',value:z[k]||'',on:{change:()=>{S.sleep[d]={...(S.sleep[d]||{}),[k]:i.value};save();render()}}});return el('label',{className:'field'},l,i)};
  const nx=el('input',{placeholder:'One thing for tomorrow',maxLength:200,'aria-label':'For tomorrow'}),put=()=>{if(!nx.value.trim())return nx.focus();S.tasks.push({id:'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:nx.value.trim(),date:tm,time:'',note:'',repeat:'none'});save();render()};nx.addEventListener('keydown',e=>{if(e.key==='Enter')put()});
  const a=el('input',{type:'time',value:'11:00'}),b=el('input',{type:'time',value:'07:30'}),T=tasksFor(tm);
  return[hero('health','Sleep','Tomorrow starts tonight',sl===null?null:ring(sl/480,'sl'+d,hm(sl).replace(' h ',':'),'of 8 hours')),
   el('div',{className:'card'},el('div',{className:'grid2'},time('bed','Fell asleep last night'),time('up','Woke up')),sl!==null&&el('p',{textContent:'You slept '+hm(sl)+'.'}),
    el('div',{className:'bars'},...nights(7).map(x=>{const v=slept(S.sleep[x]);return el('div',{'aria-label':nice(x)+': '+(v===null?'nothing logged':hm(v))},el('i',{style:'height:'+(v===null?2:Math.min(80,Math.round(v/7.5)))+'px'}),el('small',{textContent:v===null?'-':(v/60).toFixed(1)}),el('small',{textContent:'SMTWTFS'[toD(x).getDay()]}))})),
    st?el('p',{textContent:'Average '+hm(st.dur)+' over '+st.n+(st.n===1?' night':' nights')+'. You usually fall asleep around '+clock(st.bed)+'. '+(st.last>690?'Tonight, try to have the phone out of the room by '+clock(Math.max(660,st.last-30))+'.':'Your nights are in a good place. Keep the same times.')}):el('p',{className:'soft',textContent:'Fill this in when you wake up. The app can only know what you type.'})),
   fold('wind','Tonight, before bed',wn+' of '+WIND.length+' done',...WIND.map((t,i)=>check('wd'+i,t,'',!!W[i],v=>{const o=S.wind[d]=S.wind[d]||{};if(v)o[i]=1;else delete o[i]}))),
   fold('tomo','Put tomorrow on paper',T.length?T.length+' waiting for tomorrow':'So your head can let go of it',...T.map(t=>el('p',{textContent:'• '+t.title})),el('div',{className:'quick'},nx,btn('Add',put)),el('p',{className:'soft',textContent:'In one small study, people who wrote down what they still had to do fell asleep about nine minutes sooner than people who wrote about what they had finished.'})),
   fold('wake','Move your morning, slowly',p?(p.done?'You\'re there: ':'Get up at ')+clk(p.t)+' today':'Fifteen minutes every three days',...(p?[el('p',{className:'cstep',textContent:clk(p.t)}),el('p',{textContent:p.done?'This is your time now. Keep it at the weekend too.':'On '+nice(p.day)+' it becomes '+clk(p.next)+'. If a step is too hard, stay on it three more days.'}),!p.done&&btn('Stay here three more days',()=>{S.wake.from=add(S.wake.from,3);save();render()}),btn('Start again',()=>{S.wake=null;save();render()})]:[el('p',{textContent:'You can\'t force sleep, but you can choose when you get up. Get up, go to the light, and the night follows a few days later.'}),el('div',{className:'grid2'},el('label',{className:'field'},'I get up at',a),el('label',{className:'field'},'I want',b)),btn('Make my plan',()=>{if(!a.value||!b.value||mor(b.value)>=mor(a.value))return say('The time you want should be earlier than now.');S.wake={now:a.value,goal:b.value,from:d};save();render()},'main')])),
   L.length&&fold('zread','Read about sleep',readOf(L),...L.map(chCard)),
   fold('med','Sit quietly',S.med[d]?S.med[d]+' minutes today':'Three minutes is enough',el('p',{className:'soft',textContent:'Breathe in as the light grows, and out as it fades.'}),timerCard('med',[3,5,10])),
   el('h2',{textContent:'How are you today?'}),moodCard()]}

/* ---------- psychology ---------- */
let QZ=null;
function vMind(){const q=S.pack&&S.pack.quiz||[],L=chapters('mind'),al=['influence','emotion','laws48','human','winfriends','strings'].map(i=>chapters().find(c=>c.id===i)).filter(Boolean),z=S.quiz;
  if(!L.length)return[hero('mind','Psychology'),el('p',{textContent:'Your psychology pages come with your private file.'})];
  const out=[hero('mind','Psychology','See the trick. Never need one.',z.n?ring(z.ok/z.n,'quiz',Math.round(z.ok/z.n*100)+'%','spotted'):null)];
  if(q.length){const x=q[z.i%q.length],all=[...new Set(q.map(y=>y.a))];let o=[x.a];for(let k=z.i*3+1;o.length<4&&k<z.i*3+40;k++){const v=all[k%all.length];if(!o.includes(v))o.push(v)}const r=z.i%o.length;o=[...o.slice(r),...o.slice(0,r)];
    out.push(el('h2',{textContent:'What\'s pulling here?'}),el('div',{className:'card quiz'},el('p',{className:'cstep',textContent:x.q}),el('div',{className:'opts'},...o.map(v=>el('button',{type:'button',disabled:QZ!==null,className:QZ===null?'':v===x.a?'right':v===QZ?'wrong':'',textContent:v,on:{click:e=>{QZ=v;z.n++;if(v===x.a){z.ok++;burst(e.currentTarget);buzz(20)}save();render()}}}))),
      QZ!==null&&el('p',{},el('b',{textContent:QZ===x.a?'Yes. ':'It\'s '+x.a.toLowerCase()+'. '}),x.why),QZ!==null&&btn('Next one',()=>{QZ=null;z.i++;save();render()},'main')))}
  out.push(el('h2',{textContent:'Read'}),...L.map(chCard),al.length&&fold('mal','More on people',readOf(al),...al.map(chCard)));return out.filter(Boolean)}

/* ---------- the dream, one step at a time ---------- */
const offList=x=>{const o=S.dream[x.id]||{};return o.off===undefined?!!x.off:!!o.off};
function vDream(){const L=[...(S.pack&&S.pack.dream||[]),...(S.mydream||[])],D=L.filter(x=>!offList(x)),gone=L.filter(offList);if(!D.length)return[hero('dream','Dream life'),el('p',{textContent:'Your steps come with your private file.'})];
  const got=D.filter(x=>(S.dream[x.id]||{}).got).length,P=S.pack.principles||[],I=S.pack.wall||[],mine=el('textarea',{value:S.notes.rules||P.join('\n'),rows:6,'aria-label':'What I live by',on:{input:()=>{S.notes.rules=mine.value;save()}}});
  return[hero('dream','Dream life','One step, then the next',ring(got/D.length,'dream',got+' of '+D.length,'lived')),lifeTabs(),
   ...D.map(x=>{const o=S.dream[x.id]||{},up=(k,v)=>{S.dream[x.id]={...(S.dream[x.id]||{}),[k]:v};save()},f=(k,t)=>{const i=el('input',{type:'number',min:0,inputMode:'decimal',value:o[k]||'',on:{change:()=>{up(k,Math.max(0,+i.value||0));render()}}});return el('label',{className:'field'},t,i)};
     const c=fold('dr'+x.id,x.title,'',x.pic&&PICS[x.pic]&&el('div',{className:'ph big',style:bg(x.pic)}),el('p',{textContent:x.line}),x.goal&&el('div',{className:'grid2'},f('price','What it costs, $'),f('saved','Saved so far, $')),o.price>0&&fill((o.saved||0)/o.price,'ds'+x.id),o.price>0&&el('p',{className:'soft',textContent:(o.saved||0)>=o.price?'You have it. Buy it with cash and enjoy it.':'$'+Math.round(o.price-(o.saved||0)).toLocaleString('en-GB')+' to go.'}),btn(o.got?'Lived it. Tap to undo':'I have this now',()=>{up('got',o.got?'':today());if(!o.got){celebrate();buzz([80,60,80])}render()},o.got?'':'main'),x.pic&&btn('Change picture',()=>show('swap',x.pic)),btn('Take this off my list',()=>{up('off',1);render();say('Taken off. It waits at the bottom of this page.')},'back'));
     c.classList.add('dream');if(o.got)c.classList.add('got');const s=c.querySelector('summary');s.style.cssText=bg(x.pic)||'background-image:url("h-dusk.webp")';s.replaceChildren(el('span',{},el('small',{textContent:o.got?'Lived, '+nice(o.got):x.when}),el('b',{textContent:x.title}),o.price>0&&!o.got&&fill((o.saved||0)/o.price,'dt'+x.id)));return c}),gone.length&&fold('goneoff','Taken off',gone.length+(gone.length===1?' thing':' things'),...gone.map(x=>el('div',{className:'sugg'},el('b',{textContent:x.title}),btn('Put it back',()=>{S.dream[x.id]={...(S.dream[x.id]||{}),off:0};save();render()}),x.own&&confirmBtn('dd'+x.id,'Delete','Tap again to delete',()=>{S.mydream=S.mydream.filter(y=>y.id!==x.id);save();render()})))),addDream(),
   fold('rules','What I live by','Write your own wall',mine,el('p',{className:'soft',textContent:'One rule on each line. Read them in the morning.'})),
   I.length&&fold('wall','What\'s on his wall',I.length+' rules',ph('l-wall','sheet'),...I.map(t=>el('p',{textContent:t})))].filter(Boolean)}

/* the once-a-second part */
function runTick(){if(runOpen&&gym&&(gym.rest||gym.hold)){const end=gym.rest||gym.hold,left=Math.ceil((end-Date.now())/1000),b=$('#run .ring b'),a=$('#run .huge .arc');
    if(left<=0){beep();buzz(gym.rest?300:[200,100,200]);if(gym.rest)gym.rest=0;else{const x=S.gym.list[S.gym.i],m=GY().moves[x];logSet(m,x,gym.kg||0,gym.n)}render()}
    else{if(b)b.textContent=left>gym.len?'Ready':left;if(a)a.setAttribute('stroke-dashoffset',2*Math.PI*52*(1-Math.min(1,left/gym.len)));const q=GY().quotes,s=$('#run .saying');if(gym.rest&&s&&q.length>1&&left%14===0)s.replaceChildren(quote(q[++gym.q%q.length]))}}
  if(cook&&cook.end){const l=cook.end-Date.now(),b=$('#run .ctime b');if(l<=0){cook.end=0;beep();setTimeout(beep,700);buzz([400,200,400]);say('Time. Check the pan.',9000);render()}else if(b)b.textContent=mmss(l)}
  if(S.timer){const f=1-left()/(S.timer.min*60e3);SEEN.run=f;const a=$('#run .huge .arc');if(a){a.setAttribute('stroke-dashoffset',2*Math.PI*52*(1-f));a.style.opacity=1}}}
