// Телефонна версія: нижнє меню, аркуш «Ще», перетягування пальцем, кнопка «Назад». Логіка й дані спільні з комп'ютером.
document.documentElement.classList.add('mob')
const mBar=document.createElement('div'),mDim=document.createElement('div')
mBar.className='mbar';mDim.className='mdim';document.body.append(mDim,mBar);mBar.setAttribute('role','navigation');mBar.setAttribute('aria-label','Головні вкладки')
const mMenu=on=>{$('nav').classList.toggle('open',on);mDim.classList.toggle('open',on);$('nav').inert=!on;if(on)$('nav').scrollTop=0;mBar.lastChild?.setAttribute('aria-expanded',on)}
mDim.onclick=()=>mMenu(false)
$('nav').addEventListener('click',e=>{if(e.target.closest('button'))mMenu(false)})
// чотири найпотрібніші з увімкнених вкладок, решта в аркуші «Ще»
const mTop=()=>[0,2,6,16,5,7,15,1,11,12,10,13,8].filter(tabOn).slice(0,4)
const mShort={16:'Тренування'}
function mNav(){const top=mTop(),more=!top.includes(tab)
mBar.innerHTML=top.map(i=>`<button class="${i==tab?'on':''}" ${i==tab?'aria-current="page"':''} onclick="mMenu(false);if(tab==${i})$('main').scrollTo({top:0,behavior:'smooth'});else{tab=${i};draw()}">${icon(i)}<span>${esc(mShort[i]||tabs[i])}</span></button>`).join('')+`<button class="${more?'on':''}" aria-expanded="false" onclick="mMenu(!$('nav').classList.contains('open'))"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>${D.upd.state=='new'?'<i class="mnew"></i>':''}<span>${more?esc(tabs[tab]):'Ще'}</span></button>`
if(aiOn()&&!$('nav .navai')){const b=document.createElement('button');b.className='navai';b.textContent='Покликати Claude';b.onclick=()=>$('.callfab')?.onclick();$('nav').append(b)}}
{const d0=draw;draw=function(){if(mDrag){mLate=1;return}d0();mFix();mNav();const d=$('dialog.mprops[open]');if(d&&!d.contains(document.activeElement?.closest?.('input')))mFill(d);const w=$('dialog.mnewt[open]');if(w)mNewFill(w)}}

// перетягування пальцем: затиснути картку на третину секунди і вести. Далі працює та сама логіка, що й для мишки
let mDrag=null,mLate=0,mHold=0
let mFix0=()=>{};const mFix=()=>{mFix0();document.querySelectorAll('[draggable=true]').forEach(e=>{e.removeAttribute('draggable');e.dataset.drag=1});mActs();mCal();mWords()}

// «⋯»: олівець, хрестик і рідші кнопки рядка відкриваються аркушем. Натискаються ті самі кнопки, що й на комп'ютері
const mDots='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>'
const mSay=b=>{if(b.dataset.say)return b.dataset.say;const s=(b.title||b.getAttribute('aria-label')||b.textContent).split(':')[0].trim();return s[0].toUpperCase()+s.slice(1)}
function mGroup(list,name,put){const b=document.createElement('button');b.type='button';b.className='mdots';b.title='Інші дії';b.setAttribute('aria-label','Інші дії: '+name);b.innerHTML=mDots
b.onclick=e=>{e.stopPropagation();mSheet(name,list)};put(b);list.forEach(x=>x.classList.add('mhid'))}
function mSheet(name,list){const d=document.createElement('dialog');d.className='dayform msheet';d.innerHTML='<h3></h3><div></div><p class="btns"><button type="button">Закрити</button></p>';d.querySelector('h3').textContent=name
list.forEach(x=>{const b=document.createElement('button');b.type='button';b.textContent=mSay(x);if(x.matches('.sdel,.kx,.kx2'))b.className='bad';b.onclick=()=>{d.close();x.click()};d.querySelector('div').append(b)})
d.querySelector('.btns button').onclick=()=>d.close();d.onclick=e=>{if(e.target==d)d.close()};d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
// задача в списку: назва і дрібні мітки, усі дії в «⋯», властивості й нове підзавдання в окремих віконцях
const mItem=(text,fn,bad)=>{const b=document.createElement('button');b.type='button';b.title=b.dataset.say=text;if(bad)b.className='sdel';b.onclick=fn;return b}
function mTasks(m){m.querySelectorAll('.trow:not(.arch)').forEach(r=>{if(r.querySelector('.mdots'))return;const id=+/\d+/.exec(r.getAttribute('onclick')||'')?.[0],t=D.tasks.find(x=>x.id==id),n=r.querySelector('.tname'),q=s=>[...r.querySelectorAll(s)];if(!t||!n)return
const tags=tsec=='today'?'':q('button.tbtn.top,button.tbtn.in').map(b=>`<span class="mtag ${b.matches('.top')?'top':''}">${b.matches('.top')?starI+'Головне':'Сьогодні'}</span>`).join('')
if(tags)n.insertAdjacentHTML('beforeend',`<div class="mtags">${tags}</div>`)
const s=n.querySelector('.ttl small');if(s&&/^[▸▾]$/.test(s.textContent.trim()))s.remove()
const list=[...q('button.tplay'),...q('button.tbtn:not(.ask):not(.top):not(.waiton)'),...q('button.tbtn.top,button.tstar,button.tbtn.waiton'),mItem('Дата, час, проєкт',()=>mProps(id)),...q('button.pen'),...(aiOn()?q('button.ask'):[])]
q('button.ask').forEach(b=>b.classList.add('mhid'));if(t.status!='done')list.push(mItem('В архів',()=>api('archive_task',{id})))
list.push(mItem('Видалити',()=>sure(t.gid?'Видалити задачу разом з подією в Google Календарі?':'Видалити?').then(y=>y&&api('delete_task',{id})),1));mGroup(list,t.title,b=>n.after(b))})
// стрілочка без підзавдань лише забирає рядок; з ними вона стоїть разом із лічильником
m.querySelectorAll('.dtask button.dchev').forEach(b=>{const n=b.nextElementSibling;if(!n?.matches('small'))return b.remove();const s=document.createElement('span');s.className='dmeta';b.before(s);s.append(b,n)})
m.querySelectorAll('input.tnew[data-sub]').forEach(x=>{const b=document.createElement('button');b.type='button';b.className='msubadd';b.textContent='+ Нове підзавдання';b.onclick=()=>mSub(+x.dataset.sub);x.replaceWith(b)})
const w=m.querySelector('.tnewrow');if(w){const b=document.createElement('button');b.type='button';b.className='msubadd mnewadd';b.textContent='+ Нова задача';b.onclick=mNew;w.replaceWith(b)}}
function mNew(){const d=mBox('Нова задача','');d.classList.add('mnewt');d.querySelector('.btns button').textContent='Закрити';d.oninput=()=>d.had=!!newT.title;mNewFill(d);d.showModal();d.querySelector('#nt').focus()}
function mNewFill(d){if(d.had&&!newT.title)return d.close();d.had=!!newT.title;const b=d.querySelector('.mbody');b.innerHTML=newRow();b.querySelector('#nt').placeholder='Що зробити'}
function mProjects(m){m.querySelectorAll('.pbox').forEach(p=>{const top=p.querySelector('.ptop'),pen=top?.querySelector('button.pen'),del=top?.querySelector('button.sdel'),g=D.goals.find(x=>x.id==+p.dataset.goal);if(!pen||!del||!g||top.querySelector('.mdots'))return
const goals=D.goals.filter(x=>x.kind!='project'&&(!x.done||x.id==g.goal)),to=goals.find(x=>x.id==g.goal),set=v=>api('edit_goal',{id:g.id,goal:v})
mGroup([pen,...(goals.length?[mItem('Веде до цілі: '+(to?to.title:'немає'),()=>mSheet('До якої цілі веде проєкт?',[mItem('Немає',()=>set(0)),...goals.map(x=>mItem(x.title,()=>set(x.id)))]))]:[]),mItem(g.done?'Повернути в активні':'Завершити проєкт',()=>finishGoal(g.id)),del],g.title,b=>del.after(b))})}
function mBox(title,html){const d=document.createElement('dialog');d.className='dayform msheet mform';d.innerHTML='<h3></h3><div class="mbody">'+html+'</div><p class="btns"><button type="button">Готово</button></p>';d.querySelector('h3').textContent=title
d.querySelector('.btns button').onclick=()=>d.close();d.onclick=e=>{if(e.target==d)d.close()};d.onclose=()=>d.remove();document.body.append(d);return d}
// ті самі поля, що на комп'ютері видно в розгорнутій задачі
function mFill(d){const t=D.tasks.find(x=>x.id==d.task);if(!t)return d.close();const was=openT.has(t.id),x=document.createElement('div');openT.add(t.id);x.innerHTML=taskCard(t);if(!was)openT.delete(t.id)
const p=x.querySelector('.tprops');p.querySelector('.tlinks')?.remove();p.querySelector('select')?.insertAdjacentHTML('beforebegin','<small>Проєкт</small>');d.querySelector('.mbody').replaceChildren(p)}
function mProps(id){const d=mBox(D.tasks.find(t=>t.id==id).title,'');d.task=id;d.classList.add('mprops');mFill(d);d.showModal()}
function mSub(id){const t=D.tasks.find(t=>t.id==id),d=mBox('Нове підзавдання','<small></small><p class="msubs"></p><input maxlength="300" placeholder="Що зробити" aria-label="Нове підзавдання" autocomplete="off" enterkeyhint="done"><button type="button" class="main">Додати</button>'),i=d.querySelector('input'),b=d.querySelector('.main');d.querySelector('small').textContent=t.title
b.onclick=async()=>{const v=i.value.trim();i.focus();if(!v||b.disabled)return;b.disabled=true;const ok=await api('add_subtasks',{id,subtasks:[v]});b.disabled=false;if(!ok)return;i.value='';d.querySelector('.msubs').insertAdjacentHTML('beforeend',`<span>✓ ${esc(v)}</span>`)}
i.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();b.click()}};d.showModal();i.focus()}
function mActs(){const m=$('main')
mTasks(m);mProjects(m)
m.querySelectorAll('button.pen:not(.mhid)').forEach(p=>{let r=p.parentElement;for(let n=0;n<4&&r&&r!=m&&!r.querySelector('button.sdel:not(.mhid)');n++)r=r.parentElement;if(!r||r==m||r.querySelector('.mdots'))return
const del=r.querySelectorAll('button.sdel:not(.mhid)'),pen=r.querySelectorAll('button.pen:not(.mhid)');if(del.length!=1||pen.length!=1)return
const sub=r.matches('.dsub'),name=(r.querySelector('.tt,.dhead,h1,h2,h3')||r.querySelector('span,b')||r).textContent.replace(/[▸▾▼×]|\d+\/\d+/g,'').trim().slice(0,120)
mGroup([p,del[0]],name,b=>sub?r.append(b):del[0].after(b))})
// подвійний клік мишкою на телефоні замінює олівець
m.querySelectorAll('[ondblclick]').forEach(e=>{if(e.nextElementSibling?.matches('.mren')||e.querySelector('.mren'))return;const b=document.createElement('button');b.type='button';b.className='pen mren';b.title='Перейменувати';b.setAttribute('aria-label','Перейменувати: '+e.textContent);b.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>';b.onclick=v=>{v.stopPropagation();e.ondblclick()};e.append(b)})}

// календар: крапки в клітинках і список подій під місяцем
function mCal(){const c=$('main .cal');if(!c||c.dataset.m)return;c.dataset.m=1;const list=[]
c.querySelectorAll('.day').forEach(x=>{const n=x.querySelector('b').textContent,t=[...x.childNodes].filter(k=>k.nodeType==3&&k.textContent.trim()).map(k=>k.textContent.trim());x.insertAdjacentHTML('beforeend','<br>'+'<i class="mdot"></i>'.repeat(Math.min(3,t.length)));if(t.length)list.push([x,n,t])})
const h=c.previousElementSibling;h.className='mcalh';const b=h.querySelector('b');b.textContent=new Date(month+'-15').toLocaleDateString('uk',{month:'long',year:'numeric'}).replace(' р.','')
const a=document.createElement('div');a.className='magenda';a.innerHTML=`<h3>${list.length?'Події місяця':'Цього місяця подій немає'}</h3>`
list.forEach(([x,n,t])=>{const d=new Date(month+'-'+n.padStart(2,0)+'T12:00'),q=document.createElement('button');q.className=x.classList.contains('now')?'now':'';q.innerHTML=`<b>${n} ${d.toLocaleDateString('uk',{weekday:'short'})}</b><span>${t.map(s=>`<i>${esc(s)}</i>`).join('')}</span>`;q.onclick=()=>x.onclick();a.append(q)});c.after(a)}

// підказки про мишку мають звучати по-телефонному
const mWord=[[/Подвійний клік по назві ((колонки|гілки) перейменовує її)/g,'Олівець біля назви $2 перейменовує її'],[/клік по/g,'тап по'],[/Клік по/g,'Тап по'],[/Перетягуйте картки/g,'Затисніть картку й перетягуйте'],[/Перетягніть значок/g,'Затисніть значок і перетягніть'],[/Вправи можна перетягувати/g,'Вправи можна затиснути й перетягнути']]
function mWords(){document.querySelectorAll('main small,main .glead,main .branch .card p').forEach(e=>{for(const k of e.childNodes)if(k.nodeType==3){let t=k.textContent;mWord.forEach(([a,b])=>t=t.replace(a,b));if(t!=k.textContent)k.textContent=t}})}
const mFire=(type,el,p)=>{const e=new DragEvent(type,{bubbles:true,cancelable:true,clientX:p.x,clientY:p.y,dataTransfer:mDrag.dt});el.dispatchEvent(e);return e.defaultPrevented}
function mStart(el,p){mDrag={el,dt:new DataTransfer(),p,ok:false};navigator.vibrate?.(12)
const r=el.getBoundingClientRect(),g=el.cloneNode(true);g.removeAttribute('id');Object.assign(g.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,zIndex:90,pointerEvents:'none',opacity:.9,boxShadow:'0 14px 40px #0008',transition:'none'});g.classList.add('mghost')
mDrag.g=g;mDrag.from=p;mFire('dragstart',el,p);document.body.append(g);document.body.classList.add('mdragging');mRoll()}
function mMove(p){mDrag.p=p;mDrag.g.style.transform=`translate(${p.x-mDrag.from.x}px,${p.y-mDrag.from.y}px)`
let t=document.elementFromPoint(p.x,p.y)
// між колонками або під короткою колонкою рахується найближча
const k=mDrag.el.closest('.kanban');if(k&&t&&(t==k||!k.contains(t)))t=[...k.querySelectorAll('.box')].map(b=>{const r=b.getBoundingClientRect();return [Math.max(r.left-p.x,p.x-r.right,0),b]}).sort((a,b)=>a[0]-b[0])[0][1]
if(mDrag.t&&mDrag.t!=t)mDrag.t.dispatchEvent(new DragEvent('dragleave',{bubbles:true,relatedTarget:t,dataTransfer:mDrag.dt}));mDrag.t=t;mDrag.ok=!!t&&mFire('dragover',t,p)}
// біля краю екрана сторінка сама прокручується
function mRoll(){if(!mDrag)return;const {p}=mDrag,m=$('main'),h=innerHeight,top=110,bot=h-150,v=p.y<top?(p.y-top)/7:p.y>bot?(p.y-bot)/7:0;let x=0
if(v)m.scrollTop+=v;const k=mDrag.el.closest('.kanban,.chains,.branch,.mscroll');if(k){x=p.x<46?-9:p.x>innerWidth-46?9:0;k.scrollLeft+=x}
if(v||x)mMove(p);requestAnimationFrame(mRoll)}
function mEnd(drop){const d=mDrag;if(!d)return;if(drop&&d.ok&&d.t)mFire('drop',d.t,d.p);mFire('dragend',d.el,d.p);d.g.remove();document.body.classList.remove('mdragging');mDrag=null;mSkip=Date.now();if(mLate){mLate=0;draw()}}
let mSkip=0,mAt=null
document.addEventListener('touchstart',e=>{clearTimeout(mHold);if(e.touches.length>1)return mEnd(false);const t=e.touches[0],el=e.target.closest?.('[data-drag]');mAt={x:t.clientX,y:t.clientY};if(!el||e.target.closest('input,select,textarea'))return;mHold=setTimeout(()=>mStart(el,mAt),330)},{passive:true})
document.addEventListener('touchmove',e=>{const t=e.touches[0],p={x:t.clientX,y:t.clientY};if(mDrag){e.preventDefault();return mMove(p)}if(mAt&&Math.hypot(p.x-mAt.x,p.y-mAt.y)>9)clearTimeout(mHold)},{passive:false})
document.addEventListener('touchend',e=>{clearTimeout(mHold);if(mDrag){e.preventDefault();mEnd(true)}},{passive:false})
document.addEventListener('touchcancel',()=>{clearTimeout(mHold);mEnd(false)})
document.addEventListener('click',e=>{if(Date.now()-mSkip<350){e.preventDefault();e.stopPropagation()}},true)
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()})

// «Назад» на телефоні: закрити вікно, меню, потім повернутися на дашборд і лише тоді вийти. true: оброблено
function mBack(){if($('.mpop')){const w=$('.mpop').contentWindow;w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}));return true}const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){d.close();return true}
if(document.querySelector('.gmenu')){gShut();return true}if($('nav').classList.contains('open')){mMenu(false);return true}if(tab){tab=0;draw();return true}return false}
history.replaceState({m:0},'');history.pushState({m:1},'');addEventListener('popstate',()=>{if(mBack())history.pushState({m:1},'');else history.back()})
mMenu(false)

// кнопка «+ Думка» ховається, поки гортають униз, щоб нічого не затуляти
{let y0=0;$('main').addEventListener('scroll',e=>{const y=e.target.scrollTop,f=$('.jotfab:not(.callfab)');if(!f||Math.abs(y-y0)<8)return;f.classList.toggle('mup',y>y0&&y>40);y0=y},{passive:true})}

// усередині додатка Android: вікна «Привіт», «Покликати» і будильник поверх сторінки, свої слова замість Windows
const mApp=()=>!!D?.phone
function mPop(path){let f=$('.mpop');if(f&&f.dataset.p==path)return;f?.remove();if(!path)return;f=document.createElement('iframe');f.className='mpop';f.dataset.p=path;f.title='Планер';f.src=path;document.body.append(f)}
{const u0=useTimer;useTimer=function({pop='',...t}){if(mApp())mPop(pop);return u0(t)};const m0=mFix0;mFix0=function(){m0();if(!mApp())return
document.querySelectorAll('main .box').forEach(b=>{if(b.querySelector(':scope>h3')?.textContent=='Запуск')b.hidden=true})
document.querySelectorAll('main .remr small').forEach(e=>{const k=e.firstChild;if(k?.nodeType==3)k.textContent=k.textContent.replace('Після ввімкнення комп’ютера або не пізніше','Щоранку о').replace('Через пів години після запуску планера і після кожного помодоро','Через пів години після кожного помодоро')})
document.querySelectorAll('main p button').forEach(b=>{if(b.textContent=='Міні-таймер')b.onclick=()=>toast('Поки таймер іде, він видний у шторці сповіщень')})}}
new MutationObserver(()=>window.PlannerPhone?.theme(document.documentElement.dataset.theme!='light')).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
// перший екран намальовано: додаток прибирає напис «Відкриваю планер…»
{const d1=draw;let n=0;draw=function(){d1();if(n++)return;requestAnimationFrame(()=>requestAnimationFrame(()=>window.PlannerPhone?.ready()))}}
// фігура з м'язами готується за кілька секунд після відкриття, коли екрана ніхто не торкається: не під час гортання
{const h0=hMount;let on=0,io=null,last=0;for(const e of['touchstart','touchmove','scroll'])document.addEventListener(e,()=>last=Date.now(),{capture:true,passive:true});
const go=()=>{if(on)return;on=1;io?.disconnect();h0()};const calm=()=>on||(Date.now()-last>700?go():setTimeout(calm,400));setTimeout(calm,2500);
hMount=function(){const p=$('.hslot');if(!p||on)return h0();io?.disconnect();io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting))go()},{root:$('main')});io.observe(p)}}
// міні-таймер: на ПК це окреме віконце, на телефоні — відлік унизу будь-якої вкладки, дотик відкриває помодоро
{const mt=()=>{let b=$('.mtime');const on=D&&end&&tab!=7;if(!on)return b?.remove();if(!b){b=document.createElement('button');b.className='mtime';b.setAttribute('aria-label','Відкрити помодоро');b.onclick=()=>{tab=7;draw()};document.body.append(b)}const c=clock();if(b.textContent!=c)b.textContent=c}
const d2=draw;draw=function(){d2();mt()};setInterval(mt,500)}
