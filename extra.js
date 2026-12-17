/* Team size, avatars, Prof. Pivot the owl. Load before script.js */
const COMBO={'bi,fin':'Business Strategy & Finance Analyst','risk,strat':'AI Solutions & Risk Analyst','fin,risk':'Finance & Risk Strategist','bi,fin,risk,strat':'AI Business Strategist'};
const LAYOUT={1:[['bi','strat','risk','fin']],2:[['bi','fin'],['strat','risk']],3:[['bi'],['strat'],['fin','risk']],4:[['bi'],['strat'],['fin'],['risk']]};
const titleOf=ids=>COMBO[[...ids].sort()]||roleOf(ids[0]).name;
const face=(i,s)=>`<img class="face" src="${AVATAR_IMGS[i]}" width="${s}" height="${s}" alt="Avatar ${i+1}">`;
function team(){const m={};ROLES.forEach(r=>(m[pname(r.id)]=m[pname(r.id)]||[]).push(r.id));return Object.entries(m)}
function teamFaces(){return S.avs?[...new Set(Object.values(S.avs))].map(i=>face(i,28)).join(''):'🧑‍💼'}
function teamStrip(){
  if(!S||!S.roles) return '';
  return `<div class="cf-team">${team().map(([n,ids])=>{const on=ids.some(i=>roleOf(i).step===S.stage);
    return `<span class="ct ${on?'on':''}" style="--rc:${roleOf(ids[0]).color}">${roleAvatar(ids[0],24)} ${esc(n)}${on?' ⭐':''}</span>`}).join('')}</div>`;
}
function teamCardHTML(){
  if(!S.roles) return '';
  return `<section class="card"><h3>👥 Meet your strategy team</h3><p class="muted">One AI Business Strategist team: everyone can discuss and challenge every decision.</p>
  <div class="team-grid">${team().map(([n,ids])=>`<div class="tmate" style="--rc:${roleOf(ids[0]).color}">${roleAvatar(ids[0],104)}
    <div class="tn">${esc(n)}</div><h4>${titleOf(ids)}</h4>${ids.map(i=>`<span class="when">${roleOf(i).when}</span>`).join('')}</div>`).join('')}</div></section>`;
}
function setupTeam(){
  const players=[0,6,1,7].map(av=>({name:'',av}));let n=4,order=[0,1,2,3];
  const draw=()=>{
    $('#roster').innerHTML=order.map((slot,i)=>{const p=players[i],ids=LAYOUT[n][slot];
      return `<div class="rrow"><button type="button" class="avbtn" data-i="${i}">${face(p.av,64)}<small>Change</small></button>
      <input type="text" class="mn" data-i="${i}" maxlength="18" value="${esc(p.name)}" placeholder="Player ${i+1} name" aria-label="Player ${i+1} name">
      <div class="rbadge flip" style="--rc:${roleOf(ids[0]).color}"><b>${titleOf(ids)}</b></div></div>`}).join('');
    $$('.mn').forEach(e=>e.oninput=()=>players[e.dataset.i].name=e.value);
    $$('.avbtn').forEach(b=>b.onclick=()=>pickAvatar(players,+b.dataset.i,n,draw));
  };
  draw();
  $('#ts').onchange=e=>{n=+e.target.value;order=[...Array(n).keys()];draw()};
  $('#shuf').onclick=()=>{order.sort(()=>Math.random()-.5);draw();sfx('ok')};
  $('#go').onclick=()=>{
    const name=$('#tn').value.trim(),key=$('#ck').value.trim().toUpperCase(),err=$('#err');
    const cid=Object.keys(COMP).find(id=>COMP[id].key===key||COMP[id].alt===key||id.toUpperCase()===key);
    const fail=m=>{err.textContent=m;err.style.display='block'};
    if(!name) return fail('Please enter a team name.');
    if(!cid) return fail('That company key was not recognised. Ask a volunteer.');
    const roles={},avs={},used=new Set();
    order.forEach((slot,i)=>{let nm=players[i].name.trim()||'Player '+(i+1);if(used.has(nm))nm+=' ('+(i+1)+')';used.add(nm);
      LAYOUT[n][slot].forEach(r=>{roles[r]=nm;avs[r]=players[i].av})});
    S={team:name,roles,avs,companyId:cid,stage:0,startedAt:Date.now(),finishedAt:null,diag:null,opt:null,sab:null,alloc:{tech:0,ret:0,train:0,sec:0},reasons:{why:[],adapt:[],risk:[]}};
    save();render();
  };
}
function overlay(html){const o=document.createElement('div');o.className='ov';o.innerHTML=html;document.body.appendChild(o);return o}
function pickAvatar(players,i,n,done){
  const taken=players.slice(0,n).filter((_,k)=>k!==i).map(p=>p.av);
  const o=overlay(`<div class="panel" role="dialog" aria-modal="true"><h3>Select your strategist avatar</h3><div class="avgrid">${AVATAR_IMGS.map((_,a)=>
    `<button type="button" data-a="${a}" ${taken.includes(a)?'disabled':''}>${face(a,96)}</button>`).join('')}</div><button type="button" class="btn small ghost">Cancel</button></div>`);
  o.onclick=e=>{const b=e.target.closest('button');if(!b&&e.target!==o)return;
    if(b&&b.dataset.a){players[i].av=+b.dataset.a;sfx('ok');done()}o.remove()};
}
const OWL='<span class="owl" aria-hidden="true">🦉</span>';
function owlAsk(msg){
  return new Promise(res=>{
    const o=overlay(`<div class="owlbox" role="alertdialog" aria-modal="true"><div class="panel"><b>Hoo-hoo! Are you sure?</b><p>${esc(msg)}</p>
      <button type="button" class="btn small" data-y="1">Yes, I’m sure</button> <button type="button" class="btn small ghost">Not yet</button></div>${OWL}</div>`);
    o.querySelector('[data-y]').focus();
    o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.onclick=null;o.classList.add('leave');setTimeout(()=>o.remove(),700);res(!!b.dataset.y)};
  });
}
/* a visitor strolls along the bottom every so often */
setInterval(()=>{
  if(document.hidden||document.querySelector('.ov,.critter'))return;
  const c=document.createElement('div');c.className='critter';c.setAttribute('aria-hidden','true');
  c.innerHTML=`<span>${['🦉','🐢','🦆','🐧','🦊'][Math.random()*5|0]}</span>`;
  c.onanimationend=e=>{if(e.target===c)c.remove()};document.body.appendChild(c);
},15000);
