import {chromium} from 'playwright'
import sharp from 'sharp'
import {writeFile,mkdir} from 'node:fs/promises'
import {AxeBuilder} from '@axe-core/playwright'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const context=await browser.newContext({viewport:{width:1440,height:900}});const p=await context.newPage()
const out='evidence/audit/'
await mkdir(out,{recursive:true})
const data={version:browser.version(),errors:[],contrast:[],sizes:[],routes:[]}
const save=()=>writeFile(out+'results.json',JSON.stringify(data,null,2))
p.on('pageerror',e=>data.errors.push(e.message))
p.on('console',e=>{if(e.type()==='error')data.errors.push(e.text().slice(0,200))})
const lum=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)
const site='http://127.0.0.1:3117'
try{
 await p.goto(site,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('[data-ready=true]',{timeout:45000})
 data.logo=await p.locator('a.brand svg path').evaluateAll(nodes=>nodes.map(el=>[el.getAttribute('d'),getComputedStyle(el).fill]))
 for(const theme of ['dark','light']){
 if(theme==='light')await p.getByRole('button',{name:'Toggle theme'}).click()
 for(const selector of ['.copy .eyebrow','.copy h1','.copy h1 em','.copy p']){
 const el=p.locator(selector).first()
 const {x,y,width,height}=await el.boundingBox()
 const fg=await el.evaluate(e=>getComputedStyle(e).color.match(/\d+/g).map(Number))
 const palette=selector.endsWith('em')?(theme==='dark'?[[168,85,247],[209,106,208],[255,122,24]]:[[118,35,189],[180,58,142],[180,68,5]]):[fg]
 const rects=await el.evaluate(e=>Array.from(e.childNodes).filter(n=>n.nodeType===3&&n.textContent.trim()).flatMap(n=>{const r=document.createRange();r.selectNodeContents(n);return [...r.getClientRects()].map(x=>x.toJSON())}))
 const style=await p.addStyleTag({content:'.copy,.copy *{ -webkit-text-fill-color:transparent!important;text-shadow:none!important } .copy h1 em{background:none!important}'})
 let min=100
 for(const ratio of [.2,.5,.75]){
 await p.mouse.move(x+width*ratio,y+height/2,{steps:4})
 await p.waitForTimeout(330)
 const buf=await p.screenshot()
 const pixels=await sharp(buf).removeAlpha().raw().toBuffer()
 for(const r of rects)for(let yp=Math.ceil(r.top+2);yp<r.bottom-2;yp++)for(let xp=Math.ceil(r.left+1);xp<r.right-1;xp++){
 const i=(yp*1440+xp)*3
 const l=lum([pixels[i],pixels[i+1],pixels[i+2]])+.05
 for(const c of palette){const t=lum(c)+.05;min=Math.min(min,Math.max(l/t,t/l))}}
 }
 if(!rects.length)throw Error(selector)
 await style.evaluate(e=>e.remove())
 data.contrast.push({theme,selector,minimum:+min.toFixed(2)})
 console.log(data.contrast.at(-1));await save()
 }}
 await p.getByRole('button',{name:'Toggle theme'}).click()
 await p.waitForTimeout(500) // Allow the existing 220 ms theme transitions to settle.
 const axe=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
 data.axe=axe.violations.map(v=>[v.id,v.nodes.slice(0,6).map(n=>n.target)])
 console.log('axe',data.axe)
 for(const width of [320,375,390,768,1024,1280,1440,1920,2560]){
 await p.setViewportSize({width,height:width<600?844:960});await p.waitForTimeout(270)
 data.sizes.push([width,await p.evaluate(()=>document.documentElement.scrollWidth)])
 if([320,390,768,1440].includes(width))await p.screenshot({path:out+width+'.png'})
 }
 await p.setViewportSize({width:1280,height:840})
 for(const route of ['services','industries','solutions','technologies','work','labs','about','team','careers','insights','pricing','contact','project-estimator','website-review','start-project','book-meeting']){
 const res=await p.goto(site+'/'+route,{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>document.querySelector('[data-circuit]')?.dataset.zones)
 await p.mouse.move(910,170);await p.mouse.move(1100,345,{steps:5});await p.waitForTimeout(440)
 const board=await p.locator('[data-circuit]').evaluate(e=>({...e.dataset}))
 data.routes.push([route,res.status(),board]);console.log(route,res.status(),board.currents)
 if(['services','contact','labs','careers'].includes(route))await p.screenshot({path:out+route+'.png'})
 await save()
 }
}finally{await save();await browser.close()}
