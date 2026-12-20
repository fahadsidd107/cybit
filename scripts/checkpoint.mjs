import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const site = 'http://127.0.0.1:3117'
const dir = 'evidence/checkpoint'
await mkdir(dir,{recursive:true})
const browser = await chromium.launch({channel:'chrome', args:['--enable-unsafe-swiftshader']})
try {
 const p=await browser.newPage({viewport:{width:1366,height:850}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
 const shot=async n=>p.screenshot({path:dir+'/'+n+'.png'})
 await p.goto(site,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('[data-ready=true]')
 await p.waitForTimeout(700)
 await shot('desktop')
 const track=p.locator('.rail>div')
 const state=()=>track.evaluate(e=>getComputedStyle(e).animationPlayState)
 const btn=name=>p.getByRole('button',{name,exact:true})
 for(const width of [1366,390]){
 await p.setViewportSize({width,height:850})
 await btn('Pause marquee').scrollIntoViewIfNeeded()
 const box=await btn('Pause marquee').boundingBox()
 const chat=await btn('Open assistant').boundingBox()
 assert.ok(box.x+box.width<=chat.x)
 await btn('Pause marquee').click()
 assert.equal(await state(),'paused')
 await btn('Play marquee').click()
 assert.equal(await state(),'running')
 console.log(width,'pause/play and assistant clearance passed')
 }
 await p.setViewportSize({width:1366,height:850})
 await p.evaluate(()=>scrollTo(0,0))
 await p.waitForTimeout(500)
 const core=p.getByRole('group',{name:'Engineering Core'})
 for(const mode of ['Evolve','Blueprint']){
 await core.getByRole('button',{name:mode,exact:true}).click()
 await p.waitForTimeout(1400)
 await shot(mode)
 }
 await core.getByRole('button',{name:'Blueprint'}).click()
 await p.setViewportSize({width:390,height:844})
 await p.waitForTimeout(800)
 await shot('mobile')
 for(const route of ['/services','/labs','/contact','/careers','/portal/login','/admin/login']){
 const r=await p.goto(site+route,{waitUntil:'domcontentloaded'})
 assert.ok(r.ok(),route+' '+r.status())
 console.log(route,r.status(),new URL(p.url()).pathname)
 }
 console.log('Console and page errors',errors)
 assert.deepEqual(errors,[])
} finally { await browser.close() }
