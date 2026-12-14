const {boot}=require('./lib');const {clean}=require('./stage');const {install,follow}=require('./helpers');const {record}=require('./recorder');
const only=process.argv[2];
(async()=>{const {b,p}=await boot({setup:async p=>p.evaluate(()=>{chosenMap='lakes';chosenOppCivs=['purepecha'];chosenOpp=1;FORCED_SEED=424242})});
await clean(p);await install(p);await follow(p);
const C=await p.evaluate(()=>{const c=G.bldgs.find(b=>b.owner===0&&b.type==='center');window.C0=[c.tx,c.ty];const cx=c.tx,cy=c.ty;
 const B=[['house',-5,-3],['house',-5,0],['house',4,-4],['house',7,-1],['milpa',-6,4],['milpa',-3,6],['milpa',-9,3],['market',5,2],['barracks',1,-7],['house',2,5],['storage',-8,-2],['house',-2,-6]];
 for(const[t,dx,dy]of B){if(validPlace(t,cx+dx,cy+dy))addBuilding(0,t,cx+dx,cy+dy,true)}
 for(let i=0;i<10;i++)spawnUnit(0,'villager',(cx+5+(i%3))*32+16,(cy-2+Math.floor(i/3))*32+16);
 const g=[];for(const u of G.units.filter(u=>u.owner===0&&u.type==='villager')){const ty=['food','wood','gold','stone'][u.id%4];const sx=u.id%2?cx+7:cx-6,sy=cy-3;const r=findRes(ty,sx,sy,10);g.push(r);if(r)orderGather(u,r[0],r[1]);else orderMove(u,(cx+9)*32,(cy-4)*32)}
 return {cx,cy,g:JSON.stringify(g.slice(0,2))}});
console.log(JSON.stringify(C));
await p.wait(6000); // Dorfbewohner sind unterwegs
const cx=C.cx*32+48,cy=C.cy*32+48;const out=[];
if(!only||only==='g1')out.push(await record(p,'g1-stadt',7,`glide(${cx-60},${cy-30},${cx+90},${cy-60},2.6,2.85,7000)`));
// Marsch durch einen freien Korridor nahe der Stadt
if(!only||only==='g2'){const K=await p.evaluate(()=>{const f=findField(14,3,C0[0]+16,C0[1]-10,60);if(!f)return null;const[x,y]=f;
  const T=['jaguar','eagle','jaguar','eagle','spear','spear','spear','spear','atlatl','atlatl','atlatl','atlatl','jaguar','eagle','spear','atlatl'];
  window.ARMY=army(0,T,x,y,4,1.0);marchTo(ARMY,x+12,y,4,1.0);SET.speed=.32;return f});
 console.log('korridor',K);if(K){await p.wait(600);out.push(await record(p,'g2-marsch',5,`glide(${(K[0]+2)*32},${(K[1]+1)*32},${(K[0]+12)*32},${(K[1]+1)*32},2.3,2.4,5000)`));await p.evaluate(()=>{SET.speed=1});await p.evaluate(()=>{__stopF=true});}}
// Schlacht auf offenem Feld gegen Purépecha
if(!only||only==='g3'){const F=await p.evaluate(()=>{const f=findField(16,6,40,30,60);if(!f)return null;const[x,y]=f;
  const A=army(0,['jaguar','eagle','jaguar','eagle','spear','spear','spear','spear','atlatl','atlatl','atlatl','atlatl'],x,y,3,1.2);
  const E=army(1,['uacusecha','uacusecha','uacusecha','spear','spear','spear','spear','atlatl','atlatl','atlatl','spear','uacusecha'],x+13,y,3,1.2);
  window.BATTLE=A.concat(E);for(const u of BATTLE){u.maxhp*=3;u.hp=u.maxhp}for(const u of A)orderMove(u,(x+8)*32,(y+2)*32);for(const u of E)orderMove(u,(x+8)*32,(y+2)*32);
  setTimeout(()=>{for(const u of A){const t=E[u.id%E.length];if(t&&!t.dead)orderAttack(u,t)}for(const u of E){const t=A[u.id%A.length];if(t&&!t.dead)orderAttack(u,t)}},1400);return f});
 console.log('feld',F);if(F)out.push(await record(p,'g3-schlacht',6,`follow(()=>BATTLE,2.7,0,0)`));await p.evaluate(()=>{__stopF=true});}
// Nacht bricht herein über der Stadt
if(!only||only==='g4'){await p.evaluate(([cx,cy])=>{cam(cx,cy,2.6);FOTO_TOD=.7},[cx,cy]);
 out.push(await record(p,'g4-nacht',4,`(()=>{glide(${cx-60},${cy},${cx+40},${cy-20},2.6,2.75,4000);const t0=performance.now();const f=()=>{const k=Math.min(1,(performance.now()-t0)/3200);FOTO_TOD=.7+.25*k*k;if(k<1)requestAnimationFrame(f)};f()})()`));}
console.log(JSON.stringify(out));console.log(p.errs.slice(0,5).join('\n'));await b.close()})();
