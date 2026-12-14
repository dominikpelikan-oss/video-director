// Werkzeuge in der Seite: freie Flächen finden, Armeen aufstellen
exports.install=p=>p.evaluate(()=>{
 window.open_=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&terrain[y*MW+x]!==2&&!res[y*MW+x]&&!(occ&&occ[y*MW+x]);
 window.boxFree=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(!open_(x,y))return false;return true};
 window.findField=(w,h,cx,cy,maxR)=>{let best=null,bd=1e9;for(let y=7;y<MH-h-5;y++)for(let x=3;x<MW-w-3;x++){const d=Math.hypot(x+w/2-cx,y+h/2-cy);if(d>maxR||d>=bd)continue;if(boxFree(x,y,w,h)){best=[x,y];bd=d}}return best};
 window.army=(o,types,x0,y0,cols,gap)=>{const us=[];types.forEach((t,i)=>{const c=i%cols,r=Math.floor(i/cols);us.push(spawnUnit(o,t,(x0+c*gap)*32+16,(y0+r*gap)*32+16))});return us};
 window.marchTo=(us,x,y,cols,gap)=>us.forEach((u,i)=>orderMove(u,(x+(i%cols)*gap)*32+16,(y+Math.floor(i/cols)*gap)*32+16));
});
exports.follow=p=>p.evaluate(()=>{
 // Kamera folgt weich dem Schwerpunkt einer Einheitengruppe
 window.follow=(getUs,z,dx,dy)=>{let fx=null,fy=null;const f=()=>{const us=getUs().filter(u=>!u.dead);if(us.length){let x=0,y=0;for(const u of us){x+=u.x;y+=u.y}x/=us.length;y/=us.length;if(fx==null){fx=x;fy=y}fx+=(x-fx)*.06;fy+=(y-fy)*.06;cam(fx+(dx||0),fy+(dy||0),z)}if(!window.__stopF)requestAnimationFrame(f)};window.__stopF=false;f()};
});
