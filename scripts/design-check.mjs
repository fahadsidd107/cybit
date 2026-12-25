import {chromium,webkit,devices} from 'playwright'
import {readFile,mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {AxeBuilder} from '@axe-core/playwright'
const site='http://127.0.0.1:3117'
const dir='evidence/design'
await mkdir(dir,{recursive:true})
const paths=svg=>Array.from(svg.matchAll(/ d="([^"]+)"/g),m=>m[1])
const original=paths(await readFile('app/icon.svg','utf8'))
assert.equal(original.length,2)
for(const name of ['symbol','mono','dark','light','horizontal','animated']){
 const r=await fetch(site+'/brand/'+name+'.svg')
 assert(r.ok)
 assert.deepEqual(paths(await r.text()),original)
}
for(const [file,w,h] of [['app/apple-icon.png',180,180],['app/(public)/opengraph-image.png',1200,630]]){
 const meta=await sharp(file).metadata()
 assert.deepEqual([meta.width,meta.height],[w,h])
}
console.log("SVG paths, touch and OG dimensions passed")
for(const width of [1440,390]){
 const mobile=width===390
 const browser=mobile?await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage(mobile?devices['iPhone 13']:{viewport:{width,height:900}})
 p.setDefaultTimeout(12000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 for(const theme of ['dark','light']){
 await p.goto(site)
 await p.evaluate(()=>document.fonts.ready)
 const brand=p.locator('header .brand')
 await p.locator('.chat').waitFor()
 if(theme==='light')await p.getByLabel("Toggle theme").click()
 await p.waitForSelector('html[data-theme='+theme+']')
 assert.deepEqual(await brand.locator('path').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('d'))),original)
 const primary=p.locator('.hero .btn').first(),secondary=p.locator('.hero .ghost')
 for(const button of [primary,secondary]){
 const box=await button.boundingBox()
 assert(box.height>=44 && box.x>=0 && box.x+box.width<=width+1)
 }
 await p.waitForTimeout(500)
 const scan=await new AxeBuilder({page:p}).include('.hero .btn').include('.brand').include('.tiles a').withRules(['color-contrast','link-name']).analyze()
 for(const violation of scan.violations)console.log(violation.id,violation.nodes[0].failureSummary)
 assert.equal(scan.violations.length,0)
 if(!mobile){
 await brand.hover()
 assert.equal(await brand.locator("path").first().evaluate(n=>getComputedStyle(n).animationName),"mark-charge")
 await p.mouse.move(0,0)
 await p.keyboard.press('Tab')
 await primary.focus()
 assert(await primary.evaluate(n=>n.matches(':focus-visible')&&getComputedStyle(n).outlineStyle==='solid'))
 }
 await secondary.click()
 await p.waitForURL('**/#capabilities')
 const card=p.locator('#capabilities .tiles > a').first()
 await card.scrollIntoViewIfNeeded()
 const target=await card.getAttribute('href')
 if(!mobile){
 await p.keyboard.press('Tab')
 await card.focus()
 assert(await card.evaluate(n=>n.matches(':focus-visible')&&getComputedStyle(n).outlineStyle==='solid'))
 }
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.screenshot({path:dir+'/'+theme+'-'+width+'.png',scale:'css'})
 if(mobile)await card.tap()
 else await card.press('Enter')
 await p.waitForURL(site+target)
 await p.locator('main h1').waitFor()
 console.log(width,theme,'cards, CTA sizing, accessible names and navigation passed')
 }
 await p.goto(site)
 await p.emulateMedia({reducedMotion:'reduce'})
 const logo=p.locator('header .brand')
 await logo.hover()
 assert.equal(await logo.locator('path').first().evaluate(n=>getComputedStyle(n).animationName),'none')
 await p.locator('.hero .btn').first().click()
 await p.waitForURL('**/start-project')
 await p.locator('form').first().waitFor({state:'attached'})
 assert.deepEqual(errors,[])
 console.log(width,"reduced motion and project link passed")
 }finally{await browser.close()}
}
