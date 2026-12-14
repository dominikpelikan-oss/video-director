const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
// Deterministisch: Uhr der Seite anhalten, je Bild 1/30 s vorspulen, Screenshot → exakt 30 fps
exports.record=async function(p,name,sec,start){const dir=path.join(__dirname,'frames',name);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 if(!p.__clock){await p.clock.install();p.__clock=true}
 if(start)await p.evaluate(start);
 const N=Math.round(sec*30);const t0=Date.now();
 for(let i=0;i<N;i++){await p.clock.runFor(1000/30);await p.screenshot({path:path.join(dir,String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:93})}
 const out=path.join(__dirname,'clips',name+'.mp4');fs.mkdirSync(path.dirname(out),{recursive:true});
 execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${dir}/%05d.jpg -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p ${out}`);
 return {frames:N,wall:((Date.now()-t0)/1000).toFixed(1),out};}
