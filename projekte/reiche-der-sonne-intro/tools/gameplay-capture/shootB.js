const {boot}=require('./lib');const {clean}=require('./stage');const {install,follow}=require('./helpers');const {record}=require('./recorder');
const only=process.argv[2],seed=+(process.argv[3]||777);
(async()=>{const {b,p}=await boot({setup:async p=>p.evaluate(s=>{chosenMap='coast';chosenOppCivs=['kastilien'];chosenOpp=1;FORCED_SEED=s},seed)});
await clean(p);await install(p);await follow(p);
await p.evaluate(()=>{for(const u of G.units)if(G.P[u.owner].civ==='kastilien'){u.dead=true;G.ents.delete(u.id)}G.units=G.units.filter(u=>!u.dead);for(const bl of G.bldgs)if(bl.owner===1)bl.queue=[];setInterval(()=>{for(const bl of G.bldgs)if(bl.owner===1)bl.queue=[];for(const u of G.units)if(u.owner===1&&u.type==='villager'&&!u.dead){u.dead=true;G.ents.delete(u.id)}G.units=G.units.filter(u=>!u.dead)},50)});
// Küste suchen: freies Landfeld 10x5, an dessen einer Seite ein großes Wasserfeld liegt
const S=await p.evaluate(()=>{const W=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&terrain[y*MW+x]===2;
 const wbox=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(!W(x,y))return false;return true};
 let best=null;for(let y=6;y<MH-11;y++)for(let x=4;x<MW-14;x++){if(!boxFree(x,y,10,5))continue;
  for(const[d,wx,wy]of[['r',x+11,y-2],['l',x-11,y-2],['u',x,y-10],['d',x,y+6]]){if(wbox(wx,wy,9,8)){const sc=Math.hypot(x-32,y-32);if(!best||sc<best.sc)best={x,y,d,wx,wy,sc}}}}
 return {civ:G.P.map(q=>q.civ),best}});
console.log(JSON.stringify(S));
if(only==='probe'){await p.evaluate(()=>cam(MW*16,MH*16,.75));await p.wait(300);await p.screenshot({path:'coast.png'});await b.close();return}
const B=S.best,out=[];
await p.evaluate(()=>{for(const u of G.units.filter(u=>u.owner===0))if(u.type==='villager')orderMove(u,u.x,u.y)});
if(!only||only==='g5'){await p.evaluate(B=>{const xs=[B.wx+1,B.wx+4,B.wx+7],y0=B.wy+1;window.SHIPS=xs.map((x,i)=>spawnUnit(1,'brig',x*32+16,(y0+(i%2))*32+16));
  SHIPS.forEach((u,i)=>orderMove(u,(xs[i])*32+16,(B.y-3)*32+16))},B);
 out.push(await record(p,'g5-schiffe',5,`follow(()=>SHIPS,2.4,0,40)`));await p.evaluate(()=>{__stopF=true});}
if(!only||only==='g6'){await p.evaluate(B=>{const E=army(1,['conq','conq','caballero','arcabuz','arcabuz','conq','ballest','caballero','arcabuz','conq'],B.x+2,B.y,5,1.2);
  const A=army(0,['jaguar','eagle','jaguar','eagle','jaguar','spear','spear','eagle','jaguar','spear'],B.x+2,B.y+4,5,1.2);
  window.LAND=A.concat(E);for(const u of LAND){u.maxhp*=3;u.hp=u.maxhp}
  setTimeout(()=>{for(const u of A){const t=E[u.id%E.length];if(t&&!t.dead)orderAttack(u,t)}for(const u of E){const t=A[u.id%A.length];if(t&&!t.dead)orderAttack(u,t)}},1500)},B);
 out.push(await record(p,'g6-landung',6,`follow(()=>LAND,2.6,0,-20)`));await p.evaluate(()=>{__stopF=true});}
if(!only||only==='g7'){const K=await p.evaluate(()=>{SET.life=false;const c=G.bldgs.find(b=>b.owner===1&&b.type==='center');[['conq',5,0],['conq',5.8,.7],['arcabuz',5,1.5],['caballero',-2.2,.6]].forEach(([t,dx,dy])=>spawnUnit(1,t,(c.tx+dx)*32+16,(c.ty+dy)*32+16));return [c.tx*32+48,c.ty*32+48]});
 out.push(await record(p,'g7-kastilien',4,`glide(${K[0]+120},${K[1]+40},${K[0]},${K[1]},2.4,2.8,4000)`));}
console.log(JSON.stringify(out));console.log(p.errs.slice(0,5).join('\n'));await b.close()})();
