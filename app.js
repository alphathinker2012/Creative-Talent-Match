const ROLES=['Graphic designer','Video editor','Copywriter','UI designer','Photographer'];
const STYLES=['Minimal','Bold','Playful','Premium'];
// Demo data: name, role, style, language, min rate (INR), delivery days, sample work
const C=[
['Asha',0,'Minimal','Hindi',2000,4,'Cafe logo and menu'],
['Ravi',0,'Bold','English',5000,7,'Gym poster series'],
['Meera',1,'Playful','Hindi',3000,5,'Snack brand reels'],
['Kabir',1,'Premium','English',8000,10,'Hotel launch film'],
['Zoya',2,'Playful','English',1500,3,'Toy shop website copy'],
['Dev',2,'Premium','Hindi',4000,6,'Jewellery catalogue text'],
['Nila',3,'Minimal','Tamil',7000,12,'Clinic booking app screens'],
['Arjun',3,'Bold','English',10000,14,'Delivery app redesign'],
['Sara',4,'Premium','English',6000,5,'Skincare product photos'],
['Imran',4,'Bold','Hindi',2500,4,'Street food photo set']
].map((a,id)=>({id,name:a[0],role:ROLES[a[1]],style:a[2],lang:a[3],rate:a[4],days:a[5],work:a[6]}));
const view=document.getElementById('view');
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let brief=load('brief');
const opts=(list,sel)=>list.map(x=>`<option ${x===sel?'selected':''}>${x}</option>`).join('');
const field=(n,t,type='text')=>`<label for="${n}">${t}</label><input id="${n}" name="${n}" type="${type}" required value="${esc(brief?.[n]||'')}">`;
const select=(n,t,list)=>`<label for="${n}">${t}</label><select id="${n}" name="${n}">${opts(list,brief?.[n])}</select>`;
// Rule-based scoring, not AI
function score(c){
 let s=0,why=[];
 const add=(ok,p,t)=>{if(ok){s+=p;why.push(t)}};
 add(c.role===brief.role,50,'role fits');
 add(c.style===brief.style,15,'style fits');
 add(c.rate<=+brief.budget,15,'within budget');
 add(c.days<=+brief.days,10,'meets deadline');
 add(c.lang===brief.lang,10,'speaks '+c.lang);
 return {s,why};
}
const card=(c,extra='')=>`<div class="card ${extra?'match':''}"><h3>${c.name} (demo)</h3><p class="soft">${c.role}, from ₹${c.rate}, ${c.days} days</p>${extra}<a class="btn" href="#creator-${c.id}">View profile</a></div>`;
const pages={
home:()=>`<h1>Find the right creative person for your project</h1><p>Write a clear brief and see creators matched on their work, not their follower count.</p><a class="btn" href="#brief">Post a brief</a><a class="btn" href="#join">Join waitlist</a>`,
brief:()=>`<h2>Post a brief</h2><form id="bf">${field('goal','What is the goal?')}${field('audience','Who is it for?')}${field('deliver','What should be delivered?')}
${select('role','Role needed',ROLES)}<p class="soft">Not sure? Designer for logos and posters, editor for reels, copywriter for text, UI designer for app screens, photographer for product photos.</p>
${select('style','Style',STYLES)}${select('lang','Language',['English','Hindi','Tamil'])}${field('budget','Budget (₹)','number')}${field('days','Deadline (days)','number')}${field('refs','Style references')}${select('rights','Usage rights',['Full ownership','Limited licence'])}<button class="btn">Show matches</button></form>`,
matches:()=>{if(!brief)return pages.brief();
 const m=C.map(c=>({c,...score(c)})).filter(x=>x.c.role===brief.role).sort((a,b)=>b.s-a.s);
 return `<h2>Your matches</h2><p class="soft">Rule-based scoring for: ${esc(brief.goal)}</p>`+m.map(x=>card(x.c,`<p><b>${x.s}/100</b>: ${x.why.join(', ')}</p>`)).join('')},
creators:()=>`<h2>Demo creators</h2>`+C.map(c=>card(c)).join(''),
challenges:()=>`<h2>Starter challenges</h2><p>No portfolio yet? Make one of these and use it as your first sample.</p>`+['Design a poster for a local tea stall','Edit a 20-second reel about your street','Write 3 product descriptions for a notebook','Sketch a 3-screen library app','Photograph one object in 3 lighting setups'].map(t=>`<div class="card">${t}</div>`).join(''),
join:()=>`<h2>Join the waitlist</h2><p class="soft">Demo: your entry is saved only on this device and is not sent anywhere.</p><form id="wl"><label for="n">Name</label><input id="n" name="name" required><label for="e">Email</label><input id="e" name="email" type="email" required><label for="t">I am a</label><select id="t" name="type">${opts(['Business','Creator'])}</select><button class="btn">Save my entry</button></form><p id="msg" role="status"></p>`,
more:()=>`<h2>Safety and about</h2><div class="card">Do not share phone numbers, home addresses or government ID. Submit only original work and say where AI helped. Paid work is not open to minors.</div><div class="card"><b>Coming soon</b><p class="soft">Accounts, project room, chat, reviews, reporting and payments.</p></div><a class="btn" href="#join">Join waitlist</a>`
};
function render(){
 const h=location.hash.slice(1)||'home';
 if(h.startsWith('creator-')){const c=C[h.split('-')[1]]||C[0];
  view.innerHTML=`<h2>${c.name} (demo profile)</h2><div class="card"><b>${c.role}</b><p>Sample work: ${c.work}</p><p>Style: ${c.style}. Language: ${c.lang}.</p><p>From ₹${c.rate}, about ${c.days} days.</p><p class="soft">AI use on this sample: none declared (demo).</p></div><a class="btn" href="#creators">All creators</a>`;
 }else view.innerHTML=(pages[h]||pages.home)();
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+h));
 scrollTo(0,0);
}
view.addEventListener('submit',e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(e.target));
 if(e.target.id==='bf'){brief=d;save('brief',d);location.hash='matches'}
 else{const ok=save('waitlist',[...(load('waitlist')||[]),d]);document.getElementById('msg').textContent=ok?'Entry saved on this device.':'This device blocked saving.';if(ok)e.target.reset()}
});
addEventListener('hashchange',render);
render();
