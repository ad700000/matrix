'use strict';
/* Look, motion, habits, relationships and library. Loaded before app.js, which holds the data and the other screens. */

/* ---------- look ---------- */
const ICONS=['Meditate','Water','Banana','Open book','Moon','Sunrise','Dumbbell','Pull-up bar','Stretch','Running shoe','Heart','Apple','Greens','Egg','Fish','Coffee','Phone','Bed','Notebook','Target','Watch','Idea','Brain','Helmet','Crown','Swords','Spark','Two chairs','Message','Home','School','Coins','Camera','Microphone','Music','Tree'];
// 0 to 35 are the app's own photos. 36 and up come with your private file.
const NAMED={food:11,mind:22,dream:20,family:29,mentor:27};
const icon=(i,c='')=>{if(str(i)){if(i.startsWith('f:')&&PICS[i.slice(2)])return el('i',{className:'ic '+c,style:bg(i.slice(2))+';background-size:cover;background-position:center 30%','aria-hidden':'true'});if(PICS['i-'+i])return el('i',{className:'ic '+c,style:bg('i-'+i)+';background-size:cover;background-position:center','aria-hidden':'true'});i=NAMED[i]||3}const f=i>=36&&!!PH.faces,k=f?i-36:i>=36?3:i,n=f?8:6;return el('i',{className:'ic '+(f?'fc ':'')+c,style:'background-position:'+(k%n*100/(n-1))+'% '+(Math.floor(k/n)*100/(n-1))+'%','aria-hidden':'true'})};
function facesOn(){let s=document.getElementById('faces');if(!s){s=document.createElement('style');s.id='faces';document.head.append(s)}s.textContent=goodPhoto(PH.faces)?'.ic.fc{background-image:url('+PH.faces+');background-size:800% 800%}':''}
const TABS={today:['Today',5],habits:['Habits',19],workout:['Workout',6],food:['Food','food'],love:['Love',10],library:['Books',3],health:['Sleep',4],plan:['Tasks',18],mind:['Psychology','mind'],dream:['Dream life','dream'],family:['Family','family'],mentor:['Mentor','mentor'],quest:['Challenges',25],money:['Money',31],more:['More',35]};
const tabIc=(k,d)=>{const v=(ui().icons||{})[k];return Number.isInteger(v)&&v>=0&&v<36||str(v)&&(v.startsWith('f:')?PICS[v.slice(2)]:PICS['i-'+v])?v:d===undefined?TABS[k][1]:d};
const NAV=['today','habits','workout','food','love'];
const PIC={lake:'Lake at sunset',moon:'Moon over a peak',statue:'Marble Hercules',gym:'Dumbbells',food:'Market',stars:'Two under the stars',chairs:'Two chairs at dusk',milky:'Milky Way',dusk:'Quiet water',books:'Library',suit:'Suit and watch'};
const PICFOR={matrix:'lake',review:'dusk',design:'milky',grow:'statue',you:'lake',today:'lake',habits:'dusk',workout:'gym',food:'food',love:'stars',library:'books',health:'moon',more:'milky',plan:'books',mind:'milky',dream:'suit',family:'stars',mentor:'suit',quest:'dusk',money:'chairs','s-mind':'statue','s-sleep':'moon','s-champ':'statue','s-man':'suit','s-love':'stars','s-build':'dusk','s-sales':'chairs','s-book':'books','s-full':'milky'};
const THEMES={'Teal and sunset':['#0b1a20','#4cc7bd','#f2a45c'],'Midnight':['#0c1024','#7fa8ff','#f4c16b'],'Gotham':['#111214','#d9b45a','#8fb7c9'],'Forest':['#0e1a14','#7fcf9a','#e8b765'],'Wine':['#1c0f16','#e88fa2','#f0bd7a'],'Morning':['#f4efe6','#0f766e','#b4531a']};
const ui=()=>S.ui||(S.ui={});
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), hex=a=>'#'+a.map(v=>pad(Math.round(v).toString(16))).join('');
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return hex(a.map((v,i)=>v+(b[i]-v)*t))};
const lum=h=>{const [r,g,b]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
const readable=(c,bg,ink)=>{for(let i=0;i<10&&contrast(c,bg)<4.6;i++)c=mix(c,ink,.15);return c};
const isHex=x=>/^#[0-9a-f]{6}$/i.test(x);
function applyLook(){const u=ui(),c=(Array.isArray(u.colors)&&u.colors.length===3&&u.colors.every(isHex)?u.colors:THEMES['Teal and sunset']),bg=c[0],dark=lum(bg)<.25,ink=dark?'#eef3f1':'#17211f',r=document.documentElement,card=mix(bg,dark?'#ffffff':'#ffffff',dark?.065:.55);
  const V={bg,card,line:mix(bg,ink,.17),deep:dark?mix(bg,'#000000',.28):mix(bg,'#ffffff',.8),ink,soft:readable(mix(ink,bg,.3),card,ink),teal:readable(c[1],card,ink),sun:readable(c[2],card,ink),onteal:contrast(c[1],'#06201e')>4.5?'#06201e':'#ffffff',main:c[1],warm:c[2]};
  for(const k in V)r.style.setProperty('--'+k,V[k]);r.style.colorScheme=dark?'dark':'light';r.dataset.dark=dark?'1':'';r.style.fontSize=u.big?'18px':'16px';r.classList.toggle('still',!!u.still);r.classList.toggle('words',!!u.words);r.classList.toggle('square',u.corner==='square');r.dataset.top=['small','large'].includes(u.top)?u.top:'';r.style.setProperty('--head',u.font==='modern'?'system-ui,sans-serif':'Georgia,"Times New Roman",serif');
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=bg}
// Your own header pictures sit apart from the rest, so ticking a box stays fast.
let PH=(()=>{try{const p=JSON.parse(localStorage.getItem('matrix_photos')||'{}');return p&&typeof p==='object'?p:{}}catch(e){return{}}})();
const goodPhoto=x=>typeof x==='string'&&/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(x);
facesOn();
function savePhotos(){try{localStorage.setItem('matrix_photos',JSON.stringify(PH));return true}catch(e){say('That picture is too big for your phone storage.');return false}}
// Today follows the clock: morning, day, evening and night each have their own pictures.
const partOf=(h=new Date().getHours())=>h<5?'night':h<11?'morning':h<17?'day':h<20?'evening':'night', SKY={morning:'lake',day:'lake',evening:'dusk',night:'moon'};
const altsOf=k=>(S.pack&&S.pack.alts&&S.pack.alts[k]||[]).filter(n=>PICS[n]), ofDay=L=>L[((diff(today(),'2027-01-01')%L.length)+L.length)%L.length];
function picOf(k){const R=turn(k);if(R)return PICS[R];const F=ui().photos||{},w=k==='today'&&!F.today&&F['today-'+partOf()],v=w||F[k];if(v==='own'&&goodPhoto(PH[k]))return PH[k];if(str(v)&&v.startsWith('f:')&&PICS[v.slice(2)])return PICS[v.slice(2)];if(PIC[v])return 'h-'+v+'.webp';
  if(k==='today'){const L=altsOf('today-'+partOf());return L.length?PICS[ofDay(L)]:'h-'+SKY[partOf()]+'.webp'}
  if(v==='mix'){const L=[...(PICS['h-'+k]?['h-'+k]:[]),...altsOf(k)];if(L.length)return PICS[ofDay(L)]}
  return PICS['h-'+k]||PICS[altsOf(k)[0]]||'h-'+(PICFOR[k]||'lake')+'.webp'}
function hero(k,title,sub,extra){return el('header',{className:'hero'+(extra?' tall':'')},k==='you'&&PICS['y-mind']&&PICS['h-you']&&picOf('you')===PICS['h-you']?mindPic():el('div',{className:'pic',style:'background-image:url("'+picOf(k)+'")'}),el('div',{className:'heroin'},el('div',{},el('h1',{textContent:title}),sub&&el('p',{textContent:sub})),extra),PICFOR[k]&&tab!=='pics'&&el('button',{type:'button',className:'swap',textContent:'Change picture',on:{click:()=>show('pics',k)}}))}

/* ---------- motion ---------- */
const calm=()=>!!ui().still||matchMedia('(prefers-reduced-motion:reduce)').matches, SEEN={};
const soon=f=>setTimeout(()=>requestAnimationFrame(f),40);
const sv=(t,a,...k)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const x in a)e.setAttribute(x,a[x]);e.append(...k);return e};
const buzz=x=>{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(x)};
function ring(f,key,big,small,cls=''){f=Math.max(0,Math.min(1,f||0));const C=2*Math.PI*52,was=calm()?f:(SEEN[key]||0);SEEN[key]=f;
  const arc=sv('circle',{cx:60,cy:60,r:52,class:'arc','stroke-dasharray':C,'stroke-dashoffset':C*(1-was)});arc.style.opacity=f||was?1:0;
  if(was!==f)soon(()=>arc.setAttribute('stroke-dashoffset',C*(1-f)));
  const t=el('b',{textContent:big});if(/^\d+%$/.test(big)&&was!==f)count(t,Math.round(was*100),Math.round(f*100));
  return el('div',{className:'ring '+cls+(f>=1?' full':''),role:'img','aria-label':big+' '+(small||'')},sv('svg',{viewBox:'0 0 120 120'},sv('circle',{cx:60,cy:60,r:52,class:'track'}),arc),el('span',{},t,small&&el('small',{textContent:small})))}
function count(e,a,b){const t0=performance.now(),step=n=>{const k=Math.min(1,(n-t0)/800);e.textContent=Math.round(a+(b-a)*(1-(1-k)**3))+'%';if(k<1&&e.isConnected)requestAnimationFrame(step);else e.textContent=b+'%'};e.textContent=a+'%';soon(()=>step(performance.now()))}
function fill(f,key){f=Math.max(0,Math.min(1,f||0));const was=calm()?f:(SEEN[key]||0);SEEN[key]=f;const i=el('i',{style:'width:'+was*100+'%'});if(was!==f)soon(()=>i.style.width=f*100+'%');return el('div',{className:'bar'},i)}
function burst(e,n=12){if(calm()||!e)return;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.4,d=34+Math.random()*30,s=el('i',{className:'spark','aria-hidden':'true',style:`left:${x}px;top:${y}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;background:var(--${i%2?'main':'warm'})`});document.body.append(s);setTimeout(()=>s.remove(),750)}}
function celebrate(){if(calm())return;for(let i=0;i<46;i++){const s=el('i',{className:'conf','aria-hidden':'true',style:`left:${Math.random()*100}vw;animation-delay:${Math.random()*.5}s;--r:${Math.random()*720-360}deg;--d:${Math.random()*80-40}px;background:var(--${['main','warm','ink'][i%3]})`});document.body.append(s);setTimeout(()=>s.remove(),3000)}}
let POP=null;
const popped=()=>{if(!POP)return;const e=[...document.querySelectorAll('[data-id]')].find(x=>x.dataset.id===POP);POP=null;if(e){e.classList.add('pop');burst(e.querySelector('input')||e);buzz(12)}};

/* ---------- habits ---------- */
const SECS=['Morning','Afternoon','Evening','Any time'], HUES=['#4cc7bd','#f2a45c','#8fb0ff','#e58fa6','#a7cf7c'];
const wd=d=>(toD(d).getDay()+6)%7, monday=d=>add(d,-wd(d));
const hGot=(h,d)=>(S.hlog[h.id]||{})[d]||0, hDone=(h,d)=>hGot(h,d)>=h.goal;
function hDue(h,d){if(h.off||d<h.from)return false;const f=h.freq;if(f.t==='days')return f.d.includes(wd(d));if(f.t==='every')return diff(d,h.from)%f.n===0;
  let c=0;for(let x=monday(d);x<d;x=add(x,1))if(hDone(h,x))c++;return c<f.n||hDone(h,d)}
const habitsFor=d=>S.habits.filter(h=>hDue(h,d));
function hStats(h){const td=today(),log=S.hlog[h.id]||{},first=[h.from,...Object.keys(log)].sort()[0],n=Math.min(730,diff(td,first)+1);let run=0,best=0,total=0,did=0,due=0;
  const days=Array.from({length:Math.max(1,n)},(_,i)=>add(td,i-Math.max(1,n)+1));total=days.filter(d=>hDone(h,d)).length;
  if(h.freq.t==='week'){for(let m=monday(first);m<=td;m=add(m,7)){let c=0;for(let i=0;i<7;i++)if(hDone(h,add(m,i)))c++;if(c>=h.freq.n){run++;best=Math.max(best,run)}else if(monday(td)!==m)run=0}
    const last=days.slice(-28);did=last.filter(d=>hDone(h,d)).length;due=Math.max(1,Math.round(last.length/7*h.freq.n));}
  else{for(const d of days){const on=h.freq.t==='days'?h.freq.d.includes(wd(d)):diff(d,h.from)%h.freq.n===0;if(!on||d<h.from)continue;if(hDone(h,d)){run++;best=Math.max(best,run)}else if(d!==td)run=0}
    for(const d of days.slice(-30)){const on=d>=h.from&&(h.freq.t==='days'?h.freq.d.includes(wd(d)):diff(d,h.from)%h.freq.n===0);if(on&&(d!==td||hDone(h,d))){due++;if(hDone(h,d))did++}}}
  return{run,best,total,rate:due?Math.min(100,Math.round(did/due*100)):0,unit:h.freq.t==='week'?'week':'day'}}
function hSet(h,d,v){S.hlog[h.id]=S.hlog[h.id]||{};if(v>0)S.hlog[h.id][d]=v;else delete S.hlog[h.id][d]}
function hTap(h){const d=today(),g=hGot(h,d);if(h.goal>1&&g>=h.goal){show('habit',h.id);return}
  hSet(h,d,h.goal>1?g+1:g?0:1);const full=hDone(h,d);if(full||h.goal>1)POP='h'+h.id;if(full){const r=hStats(h).run;if([3,7,14,21,30,60,90,180,365].includes(r)){say(h.title+': '+r+' in a row. That is who you are now.');soon(celebrate)}}
  save();if(full&&h.ask){editing='hn'+h.id;if(tab!=='habit')return show('habit',h.id)}render()}
const often=h=>h.freq.t==='week'?h.freq.n+' times a week':h.freq.t==='every'?'Every '+h.freq.n+' days':h.freq.d.length===7?'Every day':h.freq.d.length===5&&!h.freq.d.some(x=>x>4)?'Weekdays':h.freq.d.map(i=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]).join(', ');
function hButton(h){const d=today(),g=hGot(h,d),f=Math.min(1,g/h.goal);return el('button',{type:'button',className:'hbtn'+(f>=1?' on':''),style:'--hue:'+h.hue,'data-id':'h'+h.id,'aria-pressed':String(f>=1),'aria-label':h.title+(h.goal>1?', '+g+' of '+h.goal:f>=1?', done':', not done'),on:{click:()=>hTap(h)}},ring(f,'h'+h.id+d,'',''),icon(h.icon))}
function hRow(h){const s=hStats(h),d=today(),m=monday(d);
  return el('div',{className:'hrow'},hButton(h),el('button',{type:'button',className:'hname',on:{click:()=>show('habit',h.id)}},el('b',{textContent:h.title}),el('small',{textContent:[h.goal>1?hGot(h,d)+' of '+h.goal+(h.unit?' '+h.unit:''):hDone(h,d)?(h.quit?'Stayed away today':'Done today'):often(h),s.run>1?s.run+' in a row':''].filter(Boolean).join(' · ')}),
    el('span',{className:'dots','aria-hidden':'true'},...[0,1,2,3,4,5,6].map(i=>el('i',{className:hDone(h,add(m,i))?'on':'',style:'--hue:'+h.hue})))))}
const G={'Small things':[['Drink water',1,{goal:6,unit:'glasses'}],['Eat a fruit',2],['Stand up from the desk',8,{goal:6,unit:'times'}],['Open the curtain',5,{sec:'Morning'}],['Make the bed',17,{sec:'Morning'}],['Tidy for five minutes',29]],
 'Mind':[['Meditate',0,{sec:'Morning'}],['Read ten pages',3,{sec:'Evening'}],['Write one honest line',18,{sec:'Evening',ask:true}],['Name one good thing',21,{sec:'Evening',ask:true}],['Sit in silence, no phone',26]],
 'Body':[['Stretch my back',8,{sec:'Morning'}],['Train',6,{freq:{t:'week',n:4}}],['Pull-ups',7,{goal:3,unit:'sets',freq:{t:'days',d:[1,4]}}],['Eat greens',12],['Eat protein',13,{goal:3,unit:'meals'}],['Cook a real meal',29,{freq:{t:'week',n:2}}],['Walk outside',35]],
 'People':[['Message a friend',28,{freq:{t:'week',n:3}}],['Call family',29,{freq:{t:'week',n:2}}],['Listen without fixing',27],['Praise someone, and mean it',10]],
 'Work':[['One deep block',19],['Learn one thing and use it',22],['Offer my work to one person',31,{freq:{t:'days',d:[0,1,2,3,4]}}],['Record or edit',32]],
 'Stop':[['No phone in bed',16,{quit:true,sec:'Evening'}],['No energy drinks',15,{quit:true,sec:'Afternoon'}],['No scrolling before work',23,{quit:true,sec:'Morning'}]]};
const newHabit=(t,i,o={})=>({id:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),title:t,icon:i,sec:'Any time',freq:{t:'days',d:[0,1,2,3,4,5,6]},goal:1,unit:'',hue:HUES[0],from:today(),quit:false,ask:false,time:'',...o});
function vHabits(){const d=today(),L=habitsFor(d),n=L.filter(h=>hDone(h,d)).length,out=[hero('habits','Habits',L.length?n+' of '+L.length+' done today':'Small things, done often',L.length?ring(n/L.length,'hab'+d,Math.round(n/L.length*100)+'%','today'):null)];
  if(!S.habits.some(h=>!h.off))out.push(el('p',{textContent:'Pick two or three to start with. A few you really do beat twenty you feel guilty about.'}));
  for(const s of SECS){const k=S.habits.filter(h=>!h.off&&h.sec===s);if(k.length)out.push(el('h2',{textContent:s}),el('div',{className:'card'},...k.map(hRow)))}
  out.push(btn('New habit',()=>{draft=newHabit('',19);show('hform')},'main wide'),el('h2',{textContent:'Ideas to add'}),...Object.entries(G).map(([c,a])=>el('details',{},el('summary',{textContent:c}),el('div',{className:'gal'},...a.map(([t,i,o])=>{const has=S.habits.some(h=>h.title===t&&!h.off);return el('button',{type:'button',disabled:has,on:{click:()=>{S.habits.push(newHabit(t,i,{...o,hue:HUES[S.habits.length%5]}));save();render();say('Added. Tap its name to change it.')}}},icon(i),el('span',{textContent:t+(has?' (added)':'')}))})))));
  const off=S.habits.filter(h=>h.off);if(off.length)out.push(el('h2',{textContent:'Resting'}),el('div',{className:'card'},...off.map(h=>el('p',{},h.title+' ',btn('Bring back',()=>{h.off=false;save();render()})))));
  out.push(el('p',{className:'soft',textContent:'The percentage matters more than the streak. One missed day changes nothing. Two in a row is where a habit dies.'}));return out}
let draft=null;
function vHabit(){const h=S.habits.find(x=>x.id===arg);if(!h)return vHabits();const s=hStats(h),d=today(),W=18,start=add(monday(d),-7*(W-1)),notes=S.hnote[h.id]||{};
  const cells=Array.from({length:W*7},(_,i)=>{const x=add(start,i),g=x>d?0:hGot(h,x)/h.goal;return el('i',{style:'--hue:'+h.hue+';--a:'+(g?Math.max(.35,Math.min(1,g)):0),title:nice(x),className:x>d?'off':''})});
  const out=[btn('Back',()=>history.back(),'back'),el('div',{className:'hbig',style:'--hue:'+h.hue},hButton(h),el('h1',{textContent:h.title}),el('p',{className:'soft',textContent:often(h)+(h.goal>1?' · '+hGot(h,d)+' of '+h.goal+' '+h.unit+' today':'')})),
    el('div',{className:'stats'},...[[s.run,'in a row'],[s.best,'best run'],[s.rate+'%','last month'],[s.total,'days in total']].map(([a,b])=>el('div',{},el('b',{textContent:a}),el('small',{textContent:b})))),
    el('div',{className:'card'},el('div',{className:'heat',role:'img','aria-label':'Your last eighteen weeks. '+s.total+' days done.'},...cells),el('small',{className:'soft',textContent:'Your last 18 weeks. Every full square is a day you did it.'}))];
  if(h.goal>1&&hGot(h,d))out.push(btn('Take one off',()=>{hSet(h,d,hGot(h,d)-1);save();render()}));
  if(!hDone(h,add(d,-1))&&add(d,-1)>=h.from)out.push(btn('I did it yesterday too',()=>{hSet(h,add(d,-1),h.goal);save();render()}));
  const t=el('textarea',{value:notes[d]||'',placeholder:'How did it go? One line is enough.','aria-label':'Note for today',on:{input:()=>{S.hnote[h.id]=S.hnote[h.id]||{};S.hnote[h.id][d]=t.value;save()}}});out.push(el('h2',{textContent:'Notes'}),t,...Object.keys(notes).filter(x=>x<d&&notes[x].trim()).sort().reverse().slice(0,10).map(x=>el('p',{},el('b',{textContent:nice(x)}),el('br'),notes[x])));
  if(editing==='hn'+h.id){editing=null;setTimeout(()=>t.focus(),300)}
  out.push(el('div',{className:'btns'},btn('Change it',()=>{draft={...h,freq:{...h.freq}};show('hform')},'main'),btn('Let it rest',()=>{h.off=true;save();history.back();say('Resting. Nothing is lost.')}),confirmBtn('h'+h.id,'Delete','Tap again to delete',()=>{S.habits=S.habits.filter(x=>x!==h);delete S.hlog[h.id];delete S.hnote[h.id];save();history.back()})));return out}
function vHForm(){const h=draft||(draft=newHabit('',19)),isNew=!S.habits.some(x=>x.id===h.id),f=(l,...i)=>el('label',{className:'field'},l,...i);
  const pick=(v,L)=>{const s=el('select',{},...L.map(([a,b])=>el('option',{value:a,textContent:b})));s.value=v;return s};
  const title=el('input',{value:h.title,maxLength:80,placeholder:'Start with a verb, like: Drink water'}),icons=el('div',{className:'pick',role:'group','aria-label':'Icon'},...ICONS.map((n,i)=>el('button',{type:'button','aria-label':n,'aria-pressed':String(i===h.icon),on:{click:e=>{h.icon=i;for(const b of icons.children)b.setAttribute('aria-pressed',String(b===e.currentTarget))}}},icon(i)))),
   hues=el('div',{className:'hues',role:'group','aria-label':'Colour'},...HUES.map((c,i)=>el('button',{type:'button','aria-label':'Colour '+(i+1),'aria-pressed':String(c===h.hue),style:'background:'+c,on:{click:e=>{h.hue=c;for(const b of hues.children)b.setAttribute('aria-pressed',String(b===e.currentTarget))}}}))),
   sec=pick(h.sec,SECS.map(x=>[x,x])),kind=pick(h.quit?'q':'d',[['d','Something I do'],['q','Something I stop doing']]),fr=pick(h.freq.t,[['days','On chosen days'],['week','A number of times a week'],['every','Every few days']]),
   days=new Set(h.freq.d||[0,1,2,3,4,5,6]),dayB=el('div',{className:'week',role:'group','aria-label':'Days'},...'MTWTFSS'.split('').map((x,i)=>el('button',{type:'button',textContent:x,'aria-label':['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i],className:days.has(i)?'sel':'','aria-pressed':String(days.has(i)),on:{click:e=>{const b=e.currentTarget;days.has(i)?days.delete(i):days.add(i);b.classList.toggle('sel');b.setAttribute('aria-pressed',String(days.has(i)))}}}))),
   num=el('input',{type:'number',min:1,max:30,value:h.freq.n||3}),numF=f('How many',num),goal=el('input',{type:'number',min:1,max:99,value:h.goal}),unit=el('input',{value:h.unit,maxLength:20,placeholder:'glasses, sets, pages'}),time=el('input',{type:'time',value:h.time}),ask=el('input',{type:'checkbox',checked:h.ask});
  const sync=()=>{dayB.hidden=fr.value!=='days';numF.hidden=fr.value==='days'};fr.addEventListener('change',sync);sync();
  const take=()=>{if(!title.value.trim()){title.focus();say('Give it a name first.');return null}if(fr.value==='days'&&!days.size){say('Pick at least one day.');return null}const lim=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v)||a));
    return Object.assign(h,{title:title.value.trim(),sec:sec.value,quit:kind.value==='q',goal:lim(goal.value,1,99),unit:unit.value.trim(),time:time.value,ask:ask.checked,freq:fr.value==='days'?{t:'days',d:[...days].sort()}:{t:fr.value,n:lim(num.value,1,fr.value==='week'?7:30)}})};
  return[btn('Back',()=>{draft=null;history.back()},'back'),el('h1',{textContent:isNew?'New habit':'Change habit'}),el('div',{className:'card'},f('Name',title),el('div',{className:'field'},'Icon',icons),el('div',{className:'field'},'Colour',hues),el('div',{className:'grid2'},f('When',sec),f('Kind',kind)),f('How often',fr),dayB,numF,el('div',{className:'grid2'},f('Goal each day',goal),f('Counted in',unit)),
    f('Reminder time',time),el('p',{className:'soft',textContent:'Your calendar does the reminding, so it works with the app closed.'}),btn('Put the reminder in my calendar',()=>{const x=take();if(!x)return;if(!x.time)return say('Choose a time first.');download('habit.ics','text/calendar',ics(x.title,x.time,x.freq))}),
    el('label',{className:'tick'},ask,'Ask me for a short note when I finish it')),
   btn(isNew?'Add habit':'Save',()=>{const x=take();if(!x)return;const i=S.habits.findIndex(y=>y.id===x.id);if(i<0){S.habits.push(x);POP='h'+x.id}else S.habits[i]=x;draft=null;save();history.back()},'main wide')]}

/* ---------- relationships ---------- */
const FOUR=[['king','Kept my word',24,'King'],['warrior','Protected our time',25,'Warrior'],['magician','Asked, then listened',26,'Magician'],['lover','Was fully present',10,'Lover']];
const WEEKLY=['What felt good between us this week?','Where did I fall short, and did I say so?','What is on their mind that I have not asked about?','What is one thing I will plan for us?'];
function vLove(){const d=today(),wk=monday(d),L=S.love,did=k=>nights(7).filter(x=>L.did[x]&&L.did[x][k]).length,all=FOUR.reduce((a,[k])=>a+Math.min(3,did(k)),0);
  const out=[hero('love','Relationship','Lead yourself. Invite them.',ring(all/12,'love',Math.round(all/12*100)+'%','showing up')),
   el('h2',{textContent:'How I showed up today'}),el('div',{className:'four'},...FOUR.map(([k,t,i,n])=>{const on=!!(L.did[d]&&L.did[d][k]);return el('button',{type:'button',className:on?'on':'','data-id':'l'+k,'aria-pressed':String(on),on:{click:()=>{L.did[d]=L.did[d]||{};if(on)delete L.did[d][k];else{L.did[d][k]=1;POP='l'+k}save();render()}}},icon(i),el('small',{textContent:n}),el('b',{textContent:t}),fill(did(k)/3,'l'+k))})),
   el('p',{className:'soft',textContent:'Each bar fills when you do it on three days of the week. This counts you, never them.'})];
  const g=chapters('love'),m=chapters('man'),filled=(L.week[wk]||[]).filter(x=>x&&x.trim()).length;
  out.push(g.length?fold('lread','Read about love',readOf(g),...g.map(chCard)):el('p',{className:'soft',textContent:'Your guides come with your private file.'}),m.length&&fold('lman','Being a man',readOf(m),...m.map(chCard)),
   deck('ask','Ask them tonight','One question, then listen'),fold('lweek','Check in once a week',filled+' of '+WEEKLY.length+' answered this week',...WEEKLY.map((q,i)=>{const t=el('textarea',{value:(L.week[wk]||[])[i]||'',on:{input:()=>{const a=L.week[wk]=L.week[wk]||['','','',''];a[i]=t.value;save()}}});return el('label',{className:'field'},q,t)})));
  const t=el('textarea',{value:L.know||'',placeholder:'What they said they like. What they worry about. Small things they mentioned once.','aria-label':'Things to remember',on:{input:()=>{L.know=t.value;save()}}});out.push(fold('lknow','Things to remember','What they told you once',t));
  const n=el('input',{placeholder:'Birthday, exam, the day you met',maxLength:80,'aria-label':'What day'}),w=el('input',{type:'date','aria-label':'Date'});
  const next=x=>{const y=+d.slice(0,4);for(const k of[y,y+1]){const c=iso(new Date(k,+x.date.slice(5,7)-1,+x.date.slice(8),12));if(c>=d)return c}};
  const dn=[...L.days].sort((a,b)=>next(a).localeCompare(next(b)))[0];out.push(fold('ldays','Days that matter',dn?dn.title+' is next':'Birthdays, exams, the day you met',L.days.length?el('div',{className:'card'},...[...L.days].sort((a,b)=>next(a).localeCompare(next(b))).map(x=>{const k=diff(next(x),d);return el('div',{className:'sugg'},el('span',{},x.title,el('small',{textContent:k?'in '+k+(k===1?' day':' days'):'today'})),confirmBtn('ld'+x.title+x.date,'Remove','Tap again',()=>{L.days=L.days.filter(y=>y!==x);save();render()}))})):null,
    el('div',{className:'grid2'},n,w),btn('Add this day',()=>{if(!n.value.trim()||!w.value)return say('Give it a name and a date.');L.days.push({title:n.value.trim(),date:w.value});save();render()})));return out.filter(Boolean)}

/* ---------- library ---------- */
const chapters=s=>(S.pack&&S.pack.library||[]).filter(c=>!s||c.shelf===s);
const words=c=>c.parts.reduce((a,p)=>a+p.p.join(' ').split(' ').length,0), mins=c=>Math.max(1,Math.round(words(c)/200));
function chCard(c){const r=S.read[c.id];return el('button',{type:'button',className:'chap'+(r?' read':''),on:{click:()=>show('chapter',c.id)}},icon(c.icon),el('span',{},el('b',{textContent:c.title}),el('small',{textContent:c.by+' · '+mins(c)+' min'+(r?' · read':'')})))}
const SHELF=[['champ','Champions','statue','How the best think, train and lose'],['man','Being a man','suit','Calm, class, respect, direction'],['love','Relationships','stars','Loving well and leading yourself'],['mind','Psychology','statue','Why people say yes, and how you think'],['sleep','Sleep','moon','What works on a night like yours'],['build','Builders','dusk','Failing, deciding, building something of your own'],['sales','Sales and money','chairs','Selling honestly and asking well'],['book','Lessons from books','books','The useful part, tied to your life'],['full','Full books','milky','The complete old texts, word for word']];
// The complete books are big, so they live apart from everything else and are only read when needed.
let BK=null;const books=()=>BK||(BK=(()=>{try{const b=JSON.parse(localStorage.getItem('matrix_books')||'[]');return goodBooks(b)?b:[]}catch(e){return[]}})());
const goodBooks=b=>Array.isArray(b)&&b.every(x=>x&&[x.id,x.title,x.by,x.note].every(str)&&Number.isInteger(x.icon)&&Array.isArray(x.ch)&&x.ch.length>0&&x.ch.every(c=>c&&str(c.t)&&Array.isArray(c.p)&&c.p.every(str)));
function saveBooks(b){try{localStorage.setItem('matrix_books',JSON.stringify(b));BK=b;return true}catch(e){say('Your phone has no room for the full books. Everything else is loaded.',6000);return false}}
const place=id=>{const p=S.place[id];return p&&typeof p==='object'?p:(S.place[id]={c:0,y:0,done:{}})}, bookDone=b=>b.ch.filter((_,i)=>place(b.id).done[i]).length;
const shelfOf=k=>k==='full'?[books().reduce((a,b)=>a+bookDone(b),0),books().reduce((a,b)=>a+b.ch.length,0)]:[chapters(k).filter(c=>S.read[c.id]).length,chapters(k).length];
function lastRead(){const l=ui().last;if(!l)return null;if(l.t==='page'){const b=books().find(x=>x.id===l.a.split('/')[0]);return b&&b.ch[+l.a.split('/')[1]]?[b.icon,b.title,chName(b,+l.a.split('/')[1])]:null}const c=chapters().find(x=>x.id===l.a);return c?[c.icon,c.title,c.by]:null}
const chName=(b,i)=>/^\d+$/.test(b.ch[i].t)?'Chapter '+b.ch[i].t:b.ch[i].t;
function vLibrary(){const L=chapters(),n=L.filter(c=>S.read[c.id]).length;if(!L.length)return[hero('library','Books'),el('p',{textContent:'Your chapters come with your private file.'}),btn('Load my file',()=>$('#file').click(),'main')];
  const l=lastRead(),hours=Math.round((L.reduce((a,c)=>a+words(c),0)+books().reduce((a,b)=>a+b.ch.reduce((x,c)=>x+c.p.join(' ').length/5.6,0),0))/200/60);
  return[hero('library','Books',hours+' hours of reading. No rush.',ring(n/L.length,'lib',Math.round(n/L.length*100)+'%','read')),learnCard(),layBar('library'),l&&el('button',{type:'button',className:'chap',on:{click:()=>show(ui().last.t,ui().last.a)}},icon(l[0]),el('span',{},el('small',{textContent:'Carry on'}),el('b',{textContent:l[1]}),el('small',{textContent:l[2]}))),
   layBox('library',...SHELF.filter(([k])=>shelfOf(k)[1]).map(([k,t,p,w])=>{const[a,b]=shelfOf(k);return el('button',{type:'button',className:'shelf',on:{click:()=>show('shelf',k)}},el('span',{className:'pic',style:'background-image:url("'+picOf('s-'+k)+'")'}),el('span',{className:'in'},el('b',{textContent:t}),el('small',{textContent:w}),el('small',{textContent:a+' of '+b+' read'}),fill(a/b,'sh'+k)))})),keptAll()].filter(Boolean)}
function vShelf(){const x=SHELF.find(y=>y[0]===arg);if(!x)return vLibrary();const[a,b]=shelfOf(arg);
  return[hero('s-'+arg,x[1],x[3],b?ring(a/b,'shf'+arg,a+' of '+b,'read'):null),btn('Back',()=>history.back(),'back'),...(arg==='full'?books().map(k=>el('button',{type:'button',className:'chap'+(bookDone(k)===k.ch.length?' read':''),on:{click:()=>show('book',k.id)}},icon(k.icon),el('span',{},el('b',{textContent:k.title}),el('small',{textContent:k.by+' · '+bookDone(k)+' of '+k.ch.length+' chapters'})))):chapters(arg).map(chCard))]}
function vBook(){const b=books().find(x=>x.id===arg);if(!b)return vLibrary();const p=place(b.id),n=bookDone(b);
  return[btn('Back',()=>history.back(),'back'),el('div',{className:'chead'},icon(b.icon,'big'),el('h1',{textContent:b.title}),el('p',{className:'soft',textContent:b.by+' · '+n+' of '+b.ch.length+' read'})),fill(n/b.ch.length,'bk'+b.id),el('p',{textContent:b.note}),btn((n||p.y||p.c?'Carry on: ':'Start: ')+chName(b,p.c),()=>show('page',b.id+'/'+p.c),'main wide'),
   el('div',{className:b.ch.every(c=>c.t.length<4)?'toc num':'toc'},...b.ch.map((c,i)=>el('button',{type:'button',className:(p.done[i]?'done':'')+(i===p.c?' here':''),'aria-label':chName(b,i)+(p.done[i]?', read':''),textContent:c.t,on:{click:()=>show('page',b.id+'/'+i)}})))]}
function vPage(){const[id,k]=String(arg).split('/'),i=+k,b=books().find(x=>x.id===id),c=b&&b.ch[i];if(!c)return vLibrary();const p=place(id),nt='bk'+id+'/'+i,t=el('textarea',{value:S.notes[nt]||'',placeholder:'One line in your own words',on:{input:()=>{S.notes[nt]=t.value;save()}}});
  if(enter){const y=p.c===i?p.y:0;p.c=i;p.y=y;ui().last={t:'page',a:arg};save();if(y>.01)setTimeout(()=>{if(tab==='page'&&arg===id+'/'+i)scrollTo(0,y*(document.documentElement.scrollHeight-innerHeight))},60)}
  return[el('div',{id:'prog','aria-hidden':'true'},el('i')),btn('Back',()=>history.back(),'back'),el('p',{className:'soft',textContent:b.title+' · '+(i+1)+' of '+b.ch.length}),el('h1',{textContent:chName(b,i)}),el('div',{className:'old'},...c.p.map(x=>el('p',{textContent:x}))),el('label',{className:'field'},'Your own words',t),
   btn(p.done[i]?'Read. Tap to undo':'Mark as read',()=>{if(p.done[i])delete p.done[i];else{p.done[i]=today();buzz(20);if(bookDone(b)===b.ch.length)celebrate()}save();render()},p.done[i]?'wide':'main wide'),i+1<b.ch.length&&btn('Next: '+chName(b,i+1),()=>show('page',id+'/'+(i+1)),'wide')].filter(Boolean)}
function practice(d){const all=chapters().flatMap(c=>c.do.map(x=>[c,x]));if(!all.length)return null;const n=all.length,i=((diff(d,'2027-01-01')*7)%n+n)%n;return all[i]}
function doRow(c,x){return el('details',{className:'dorow'},el('summary',{textContent:x}),el('div',{className:'btns'},btn('Do it today',()=>{S.tasks.push({id:'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:x,date:today(),time:'',note:'From: '+c.title,repeat:'none'});save();say('It is in today\'s tasks.')}),btn('Make it a habit',()=>{draft=newHabit(x.length>60?'':x.replace(/\.$/,''),c.icon);show('hform')})))}
let parts=new Set([0]);
function vChapter(){const c=chapters().find(x=>x.id===arg);if(!c)return vLibrary();if(enter){parts=new Set([0]);ui().last={t:'chapter',a:arg};save()}const N=c.parts.length,t=el('textarea',{value:S.notes['ch'+c.id]||'',placeholder:'What hit you? Where do you disagree?',on:{input:()=>{S.notes['ch'+c.id]=t.value;save()}}}),L=chapters(c.shelf),nx=L[(L.indexOf(c)+1)%L.length];
  return[el('div',{id:'prog','aria-hidden':'true'},el('i')),...(PICS['c-'+c.id]?[heroPic('c-'+c.id,c.title,c.by+' · '+mins(c)+' min'),btn('Back',()=>history.back(),'back')]:[btn('Back',()=>history.back(),'back'),el('div',{className:'chead'},icon(c.icon,'big'),el('h1',{textContent:c.title}),el('p',{className:'soft',textContent:c.by+' · '+mins(c)+' min'}))]),
   ...c.parts.map((p,i)=>{const D=el('details',{className:'part',open:parts.has(i),on:{toggle:()=>{D.open?parts.add(i):parts.delete(i)}}},el('summary',{},p.h||'Part '+(i+1)),...p.p.map(x=>para(c,x)),i+1<N&&btn('Next part',()=>{const n=D.nextElementSibling;n.open=true;n.scrollIntoView({behavior:'smooth',block:'start'})}));return D}),
   N>1&&btn('Open every part',()=>{for(const x of document.querySelectorAll('.part'))x.open=true}),
   c.you.length&&el('div',{className:'card you'},el('h3',{textContent:'For you'}),...c.you.map(x=>el('p',{textContent:x}))),
   c.leave.length&&el('details',{className:'part'},el('summary',{textContent:'Leave this behind'}),...c.leave.map(x=>el('p',{textContent:x}))),
   el('h2',{textContent:'Do this'}),el('div',{className:'card'},...c.do.map(x=>doRow(c,x))),el('label',{className:'field'},'Your own words',t),
   btn(S.read[c.id]?'Read. Tap to undo':'Mark as read',()=>{if(S.read[c.id])delete S.read[c.id];else{S.read[c.id]=today();celebrate();buzz(20)}save();render()},S.read[c.id]?'wide':'main wide'),nx!==c&&btn('Next: '+nx.title,()=>show('chapter',nx.id),'wide'),el('p',{className:'soft',textContent:c.from})].filter(Boolean)}
addEventListener('scroll',()=>{const p=$('#prog i');if(p){const f=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));p.style.width=f*100+'%';if(tab==='page'&&arg){place(arg.split('/')[0]).y=f;clearTimeout(vPage.t);vPage.t=setTimeout(save,700)}}},{passive:true});

/* ---------- make it yours ---------- */
function vDesign(){const u=ui(),c=Array.isArray(u.colors)&&u.colors.every(isHex)?u.colors:THEMES['Teal and sunset'],put=()=>{save();applyLook();render()};
  const colour=(l,i)=>{const x=el('input',{type:'color',value:c[i],on:{change:()=>{const n=[...c];n[i]=x.value;u.colors=n;put()}}});return el('label',{className:'field'},l,x)};
  const nav=u.nav&&u.nav.length===5?u.nav:NAV,name=el('input',{value:u.name||'',maxLength:30,placeholder:'Your name',on:{input:()=>{u.name=name.value;save()}}});
  const tick=(l,k)=>{const x=el('input',{type:'checkbox',checked:!!u[k],on:{change:()=>{u[k]=x.checked;put()}}});return el('label',{className:'tick'},x,l)};
  return[hero('design','Make it yours','It all stays on this phone'),btn('Back',()=>history.back(),'back'),...looksPart(),el('h2',{textContent:'Pictures'}),el('p',{className:'soft',textContent:'Add your own, choose the ones you like, and remove the ones you don\'t.'}),el('div',{className:'card'},tick('A different one I like each day','rotate')),btn('All my pictures',()=>show('mine'),'main wide'),...frontPart(),
   el('h2',{textContent:'Colours'}),el('div',{className:'themes'},...Object.entries(THEMES).map(([n,t])=>el('button',{type:'button','aria-pressed':String(t.join()===c.join()),on:{click:()=>{u.colors=[...t];put()}}},el('span',{style:`background:linear-gradient(135deg,${t[0]} 50%,${t[1]} 50% 75%,${t[2]} 75%)`}),n))),
   el('div',{className:'grid3'},colour('Background',0),colour('Main',1),colour('Second',2)),
   el('h2',{textContent:'Layouts'}),el('div',{className:'card'},...[['today','What matters most, on Today'],['more','More'],['library','Books']].flatMap(([k,t])=>[el('p',{textContent:t}),layChips(k)])),
   el('h2',{textContent:'Writing'}),el('div',{className:'chips when'},...[['','Classic'],['modern','Modern']].map(([v,t])=>el('button',{type:'button',textContent:t,className:(u.font||'')===v?'sel':'','aria-pressed':String((u.font||'')===v),on:{click:()=>{u.font=v;put()}}}))),
   el('h2',{textContent:'Shapes'}),pickOne('Corners','corner',[['','Round'],['square','Square']]),pickOne('Pictures at the top','top',[['small','Small'],['','Normal'],['large','Large']]),
   el('h2',{textContent:'Header pictures'}),el('p',{className:'soft',textContent:'Tap one to change it. The same button sits on every header.'}),el('div',{className:'pics names'},...Object.keys(PICFOR).map(k=>el('button',{type:'button',style:'background-image:url("'+picOf(k)+'")',on:{click:()=>show('pics',k)}},el('span',{textContent:picName(k)})))),
   el('h2',{textContent:'Bottom bar'}),el('div',{className:'card'},...nav.map((k,i)=>{const s=el('select',{on:{change:()=>{const n=[...nav],j=n.indexOf(s.value);if(j>=0)n[j]=n[i];n[i]=s.value;u.nav=n;save();buildNav();render()}}},...Object.keys(TABS).filter(x=>x!=='more').map(x=>el('option',{value:x,textContent:TABS[x][0]})));s.value=k;return el('label',{className:'field'},'Button '+(i+1),s)}),el('p',{className:'soft',textContent:'The last button is always More, so nothing gets lost.'})),
   el('h2',{textContent:'Icons'}),el('p',{className:'soft',textContent:'Tap one to change it. You can use your own photo too.'}),el('div',{className:'icset'},...[...new Set([...nav,'more',...Object.keys(TABS)])].map(k=>el('button',{type:'button',on:{click:()=>show('icons',k)}},icon(tabIc(k)),TABS[k][0]))),el('div',{className:'card'},tick('Only words on the bottom bar','words')),
   el('h2',{textContent:'Small things'}),el('div',{className:'card'},el('label',{className:'field'},'What the app calls you',name),tick('Bigger text','big'),tick('No animations','still')),
   confirmBtn('look','Go back to the first look','Tap again to reset the look',()=>{S.ui={name:u.name,...Object.fromEntries(['looks','likes','gone'].filter(k=>u[k]).map(k=>[k,u[k]]))};PH=PH.faces?{faces:PH.faces}:{};savePhotos();save();applyLook();buildNav();render()})]}
/* ---------- the full-screen timer and workout ---------- */
let runOpen=false, runDone=null, gym=null, from=[50,80];
addEventListener('pointerdown',e=>{from=[e.clientX/innerWidth*100,e.clientY/innerHeight*100]},{passive:true});
function openRun(){runOpen=true;const r=$('#run');r.style.setProperty('--fx',from[0]+'%');r.style.setProperty('--fy',from[1]+'%');r.classList.remove('in');void r.offsetWidth;r.classList.add('in')}
function closeRun(){runOpen=false;runDone=null;gym=null;cook=null;awake(false);render()}
function renderRun(){const r=$('#run'),t=S.timer,on=runOpen&&!!(t||runDone||gym||cook);r.hidden=!on;$('#view').inert=$('nav').inert=on;if(!on){r.replaceChildren();return}
  let k='today',b;
  if(gym){k='workout';b=gymRun()}
  else if(cook){k='food';b=cookRun()}
  else if(runDone){k=runDone.kind==='med'?'health':'focus';b=[ring(1,'rundone','✓',''),el('h2',{textContent:runDone.min+(runDone.kind==='med'?' quiet minutes':' minutes done')}),el('p',{textContent:runDone.kind==='med'?'Notice how your body feels now, before you reach for anything.':'Stand up. Walk, stretch and drink water before the next one.'}),btn('Close',closeRun,'main')]}
  else{const med=t.kind==='med',f=1-left()/(t.min*60e3);k=med?'health':'focus';const g=ring(f,'run','','','huge');g.querySelector('span').replaceChildren(el('b',{className:'clock',textContent:mmss(left())}),el('small',{textContent:t.at?(med?'just breathe':'one thing'):'paused'}));
    b=[med&&el('div',{className:'breath'+(t.at?' on':''),'aria-hidden':'true'}),g,med?el('div',{className:'say'+(t.at?' on':''),'aria-hidden':'true'},el('span',{textContent:'Breathe in'}),el('span',{textContent:'Breathe out'})):el('h2',{textContent:S.one[today()]||'One thing, until the ring is full.'}),
     el('p',{textContent:med?'When your mind wanders, come back. That is the exercise.':'Phone in another room if you can. You get a nudge to stand up every half hour while this is open.'}),
     el('div',{className:'btns'},btn(t.at?'Pause':'Carry on',()=>{S.timer=t.at?{...t,left:left(),at:null}:{...t,at:Date.now()};save();render()},'main'),btn('Reset',()=>{S.timer=null;save();closeRun()}),btn('Make it small',()=>{runOpen=false;render()}))]}
  r.replaceChildren(el('div',{className:'pic',style:cook&&bg(RC().find(x=>x.id===cook.id).pic)||'background-image:url("'+picOf(k)+'")'}),el('div',{className:'runin'},...b.filter(Boolean)))}
