import { chromium } from 'playwright'
import sharp from 'sharp'
import {mkdirSync,writeFileSync} from 'node:fs'
const dir='evidence/products'
mkdirSync(dir,{recursive:true})
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({reducedMotion:'reduce'})
const faults=[], results=[]
p.on('pageerror',e=>faults.push(e.message))
p.on('console',m=>{if(m.type()==='error')faults.push(m.text().slice(0,200))})
const names='Dine Reserve Property ERP Commerce Mobile CRM Desk Logistics Analytics Flow Chain'.split(' ')
try{
for(const width of [1280,375,320]){
 const sheets=[]
 await p.setViewportSize({width,height:900})
 for(const [i,name] of names.entries()){
 const response=await p.goto('http://127.0.0.1:3117/labs/cybit-'+name.toLowerCase(),{waitUntil:'domcontentloaded'})
 await p.locator('[data-product]').waitFor({timeout:8000})
 await p.getByText('Loading simulation…').waitFor({state:'hidden',timeout:12000})
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(100)
 const state=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,heading:document.querySelector('main h1')?.textContent,board:!!document.querySelector('[data-circuit]'),chat:!!document.querySelector('.chat'),controls:[...document.querySelectorAll('main button')].map(e=>e.innerText).slice(1,10),badImages:[...document.images].filter(el=>el.complete&&!el.naturalWidth).length}))
 console.log(width,name,state.overflow,state.heading,state.badImages)
 results.push({name,width,status:response.status(),...state})
 if(width===320)continue
 const file=dir+'/'+name+width+'.png'
 await p.screenshot({path:file})
 if(width===1280){
 const box=await p.locator('main [role=status]').first().evaluate(e=>e.parentElement.getBoundingClientRect().top)
 await sharp(file).extract({left:0,top:Math.round(box),width:1280,height:Math.min(747,900-Math.round(box))}).resize(840,490,{position:'top'}).webp({quality:91}).toFile('public/lab-previews/'+name+'.webp')
 }
 const w=width===1280?405:186,h=Math.round(w*900/width)
 sheets.push({input:await sharp(file).resize(w,h).png().toBuffer(),left:i%3*w,top:Math.floor(i/3)*h})
 }
 if(sheets.length){const w=width===1280?405:186;await sharp({create:{width:w*3,height:Math.round(w*900/width)*4,channels:3,background:'white'}}).composite(sheets).png().toFile(dir+'/sheet'+width+'.png')}
}
}finally{writeFileSync(dir+'/report.json',JSON.stringify({results,faults},null,2));await b.close()}
