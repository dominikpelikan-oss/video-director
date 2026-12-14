exports.clean=async p=>p.evaluate(()=>{fotoStart();G.paused=false;const fb=document.getElementById('fotoBar');if(fb)fb.style.display='none';
 const st=document.createElement('style');st.textContent='body.foto .overlay:not(#start),body.foto #tutBox,body.foto #toast,body.foto [id*=hint],body.foto [id*=Hint],body.foto [class*=hint]{display:none!important}';document.head.appendChild(st);
 for(const q of G.P)if(q.ai)q.aiOff=true;window.REC_SPEED=.5;SET.speed=REC_SPEED;G.rz=(G.rz||[]).concat([{o:0,all:true,end:1e9}]);try{updFog()}catch(e){}
 const _u=update;update=function(){const r=_u.apply(this,arguments);try{__KNF.IDLE.clear();__KNF.POPS.length=0}catch(e){}try{for(const v of G.ext.vil){v.cp=0;v.capBy=-1}}catch(e){}return r};
 setInterval(()=>{for(const bt of document.querySelectorAll('button')){if(!bt.offsetParent)continue;let e=bt,fx=null;while(e&&e!==document.body){if(getComputedStyle(e).position==='fixed')fx=e;e=e.parentElement}if(fx&&fx.id!=='fotoBar'&&!fx.contains(cv))fx.style.display='none'}},100);
 window.noAnimals=()=>{for(const u of G.units)if(G.P[u.owner]&&G.P[u.owner].nature){u.dead=true;G.ents.delete(u.id)}G.units=G.units.filter(u=>!u.dead)};noAnimals();
 window.cam=(x,y,z)=>{if(z)zoom=z;const vw=cssW/zoom,vh=cssH/zoom/P25K();camX=Math.max(0,Math.min(MW*32-vw,x-vw/2));camY=Math.max(0,Math.min(MH*32-vh,y-vh/2))};
 window.glide=(x0,y0,x1,y1,z0,z1,ms)=>{const t0=performance.now();return new Promise(r=>{const f=()=>{let k=Math.min(1,(performance.now()-t0)/ms);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;cam(x0+(x1-x0)*e,y0+(y1-y0)*e,z0+(z1-z0)*e);if(k<1)requestAnimationFrame(f);else r()};f()})};
 window.tile=(x,y)=>({t:terrain[y*MW+x],s:solid?solid[y*MW+x]:null,r:res[y*MW+x]?res[y*MW+x].type:null,o:occ?occ[y*MW+x]:null});
});
