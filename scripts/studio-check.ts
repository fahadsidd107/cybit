import {randomUUID} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {getPayload} from 'payload'
import config from '../payload.config'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const site='http://127.0.0.1:3117'
assert.ok(process.env.DATABASE_URL?.endsWith('@127.0.0.1:55438/cybit') && process.env.SITE_URL===site)
const db=await getPayload({config})
const email=randomUUID()+'@example.invalid', password=randomUUID()
const provision=()=>spawnSync('bash',['scripts/studio-setup.sh'],{input:[email,password,password,''].join('\n'),encoding:'utf8',timeout:45000})
try{
 assert.equal((await db.count({collection:'admins'})).totalDocs,0,'Existing Studio accounts. Skip bootstrap test.')
 const first=provision()
 assert.equal(first.status,0,first.stderr)
 const retry=provision()
 assert.ok(retry.status!==0&&retry.stderr.includes('already initialized'))
 console.log('Initial setup and duplicate refusal passed')
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const page=await browser.newPage()
 await page.goto(site+'/admin/login')
 await page.locator('input[name=email]').fill(email)
 await page.locator('input[name=password]').fill(password)
 await page.locator('button[type=submit]').first().click()
 await page.waitForURL(/\/admin\/?$/,{timeout:15000})
 await page.goto(site+'/admin/collections/pages')
 await page.getByText('Create New',{exact:false}).first().waitFor({timeout:10000}).catch(async()=>assert.ok(await page.locator('a[href*="/admin/collections/pages/create"]').count()))
 console.log('Studio browser login and Pages creation access passed')
 }finally{await browser.close()}
}finally{
 const fixtures=await db.find({collection:'admins',where:{email:{equals:email}},overrideAccess:true})
 for(const a of fixtures.docs)await db.delete({collection:'admins',id:a.id,overrideAccess:true})
 await db.destroy()
}
