const {chromium}=require('playwright');
// Uhr der Seite ist von Anfang an simuliert; wait() spult sie vor und gibt echten Abläufen (fetch) Zeit
exports.boot=async function(opts={}){const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1920,height:1080},locale:'de-DE'});
 const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
 await p.clock.install();p.__clock=true;
 p.wait=async ms=>{for(let t=0;t<ms;t+=100){await p.clock.runFor(100);await new Promise(r=>setTimeout(r,15))}};
 await p.goto('http://localhost:8765/index.html'+(opts.q||''));
 for(let i=0;i<80;i++){await p.wait(100);if(await p.getByText('Ich kenne mich aus').isVisible().catch(()=>false))break}
 await p.getByText('Ich kenne mich aus').click();await p.wait(1200);
 await p.getByText('Endlosspiel',{exact:false}).first().click();await p.wait(1200);
 if(opts.setup)await opts.setup(p);
 await p.click('#startBtn');await p.wait(4000);
 await p.mouse.click(960,600);await p.wait(2500);
 return {b,ctx,p};}
