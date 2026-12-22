const {chromium}=require(process.cwd()+'/node_modules/playwright')
const fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 const dir='evidence/motherboard/'
 fs.mkdirSync(dir,{recursive:true})
 const p=await b.newPage({viewport:{width:1366,height:850},hasTouch:false,recordVideo:{dir,size:{width:1092,height:680}}})
 const results={browser:b.version(),issues:[],checks:{}}
 const save=()=>fs.writeFileSync(dir+'checks.json',JSON.stringify(results,null,2))
 const report=(k,v)=>{console.log(k,v);results.checks[k]=v;save()}
 p.on('pageerror',e=>{results.issues.push(e.message);console.log(e.message)})
 p.on('console',e=>{if(['warning','error'].includes(e.type())){results.issues.push(e.text().slice(0,320));console.log(e.text().slice(0,180))}})
 await p.addInitScript(()=>{window.pulses=0;window.radii={};window.addEventListener('cybit-pulse',()=>window.pulses++)
 const fn=CanvasRenderingContext2D.prototype.createRadialGradient;CanvasRenderingContext2D.prototype.createRadialGradient=function(...args){window.radii[args.length+':'+args[5]]=(window.radii[args.length+':'+args[5]]||0)+1;return fn.apply(this,args)}})
 const shot=async n=>{await p.screenshot({path:dir+n+'.png',caret:"initial",timeout:35000});report(n,await p.evaluate(()=>({board:{...document.querySelector("[data-circuit]")?.dataset},pulses:window.pulses,gradientSignatures:window.radii,width:document.documentElement.scrollWidth,ready:document.querySelector('[data-ready]')?.dataset.ready,theme:document.documentElement.dataset.theme})))}
 const wait=ms=>p.waitForTimeout(ms)
 try{
 report('home',(await p.goto(process.env.CYBIT_URL||'http://127.0.0.1:3117/',{timeout:90000,waitUntil:'domcontentloaded'})).status())
 await p.locator('[data-circuit]').waitFor({state:'attached',timeout:30000})
 await p.locator('[data-ready=true]').waitFor({timeout:110000});await wait(650);await shot('rest')
 await p.mouse.move(630,430,{steps:10});await wait(550);await shot('activated')
 await wait(1100);await shot('stationary')
 for(const [x,y] of [[35,203],[641,166],[45,545],[901,410],[150,461]])await p.mouse.move(x,y,{steps:2})
 await wait(450);await shot('text')
 await p.mouse.move(1020,380,{steps:5});await wait(800);await shot('hover-core')
 await p.setViewportSize({width:390,height:844});await wait(600);await shot('mobile-gpu')
 await p.setViewportSize({width:1366,height:850});await wait(300)
 await p.evaluate(()=>document.documentElement.dispatchEvent(new PointerEvent('pointerleave')));await wait(3100);await shot('exit')
 for(const name of ['Create','Repair','Evolve','Blueprint']){
 const btn=p.getByRole('group',{name:'Engineering Core'}).getByRole('button',{name,exact:true})
 await btn.click();await wait(name==='Create'?1450:450);report(name+' pressed',await btn.getAttribute('aria-pressed'));await shot(name)
 }
 await p.getByRole('button',{name:'Toggle theme'}).click();await p.mouse.move(591,317);await wait(520);await shot('light')
 report('loss',await p.evaluate(()=>Array.from(document.querySelectorAll('canvas')).filter(c=>c.hasAttribute('data-reflections')||c.parentElement.hasAttribute('data-ready')).map(c=>{const ext=c.getContext('webgl2')?.getExtension('WEBGL_lose_context');ext?.loseContext();return !!ext})))
 await wait(420);await p.mouse.move(590,530);await wait(380);await shot('fallback')
 await p.getByRole('button',{name:'Toggle theme'}).click()
 await p.setViewportSize({width:390,height:844});await p.mouse.click(277,509);await wait(350);await shot('mobile')
 await p.evaluate(()=>scrollBy(0,335));await wait(450);await shot('scroll')
 await p.emulateMedia({reducedMotion:'reduce'});await wait(420);await shot('reduced')
 await p.emulateMedia({reducedMotion:'no-preference'});await p.setViewportSize({width:1250,height:800})
 await p.locator('[data-circuit]').waitFor({state:'attached'});await p.evaluate(()=>{window.board=document.querySelector('[data-circuit]');document.querySelector('a[href="/services"]').click()})
 await p.waitForURL('**/services',{timeout:45000});await wait(750)
 report('continuity',await p.evaluate(()=>window.board===document.querySelector('[data-circuit]')))
 await p.mouse.move(873,185);await wait(400);await shot('services')
 }catch(e){console.error(e);results.error=e.message;await p.screenshot({path:dir+'error.png'})}finally{save();const v=p.video();await p.context().close();if(v){await v.saveAs(dir+'interaction.webm');await v.delete()}await b.close()}
})()
