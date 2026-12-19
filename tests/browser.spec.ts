import {test,expect} from '@playwright/test'
import {loadEnvFile} from 'node:process'
import {randomUUID} from 'node:crypto'
import {PDFDocument} from 'pdf-lib'
import {getPayload} from 'payload'
loadEnvFile('.env')
test('Staff, client scope, downloads, public intake and recruitment',async({page})=>{
 if(!/@127\.0\.0\.1:5543[78]\/cybit$/.test(process.env.DATABASE_URL||''))throw Error('Requires local database')
 const p=await getPayload({config:(await import('../payload.config')).default})
 const cleanup:Array<()=>Promise<unknown>>=[]
 async function create(collection:string,data:Record<string,unknown>){
 const doc=await p.create({collection,data,context:{trustedBootstrap:true},overrideAccess:true})
 cleanup.unshift(()=>p.delete({collection,id:doc.id,overrideAccess:true}));return doc}
 const key=randomUUID(),email=key+'@example.invalid',password=randomUUID()
 try{
 const a=await create('organizations',{title:'Alpha '+key}),b=await create('organizations',{title:'Beta '+key})
 await create('clients',{name:'QA',email,password,organization:a.id})
 await create('client-projects',{title:'Visible project',organization:a.id,internalNotes:'Confidential'})
 const other=await create('client-projects',{title:'Hidden project',organization:b.id})
 await page.goto('/portal/login')
 await page.getByLabel('Email').fill(email);await page.getByLabel('Password').fill(password)
 await page.getByRole('button',{name:'Sign in'}).click()
 await expect(page.getByRole('heading',{name:'Overview'})).toBeVisible({timeout:20000})
 await page.goto('/portal/projects')
 await expect(page.getByText('Visible project')).toBeVisible()
 expect(await page.content()).not.toContain('Confidential')
 expect(await page.content()).not.toContain('Hidden project')
 await page.goto('/portal/projects/'+other.id)
 expect(await page.content()).not.toContain('Hidden project')
 console.log('Client login and project isolation passed')
 for(const org of [a,b]){
 const q=await create('quotations',{organization:org.id,reference:randomUUID(),title:'QA quote',items:[{label:'Tests',quantity:1,unitMinor:12345}]})
 const staff=await create('admins',{email:randomUUID()+'@example.invalid',password,role:'Super Admin'})
 for(const status of ['Approved','Shared'])await p.update({collection:'quotations',id:q.id,user:{...staff,collection:'admins'},overrideAccess:false,data:{status}})
 const res=await page.request.get('/files/quotations/'+q.id,{headers:{origin:process.env.SITE_URL!},maxRedirects:0})
 console.log('Download',res.url(),res.status(),res.headers()['content-type']);expect(res.status()).toBe(org===a?200:404)
 if(org===a)expect((await PDFDocument.load(await res.body())).getPageCount()).toBe(1)
 }
 console.log('Shared quotation and tenant PDF checks passed')
 const job=await create('job-openings',{title:'QA vacancy',status:'Published'})
 for(const [url,collection] of [['/contact','leads'],['/book-meeting','meeting-requests'],['/careers/'+job.id,'job-applications']]){
 await page.goto(url)
 await page.locator('[name=name]').fill('QA Applicant')
 await page.locator('[name=email]').fill(email)
 if(collection==='meeting-requests'){
 await page.locator('[name=business]').fill('QA')
 await page.locator('[name=service]').fill('Discovery')
 await page.locator('[name=date]').fill('2031-02-01')
 await page.locator('[name=time]').fill('12:00')
 }
 if(collection==='job-applications'){
 const pdf=await PDFDocument.create();pdf.addPage()
 await page.locator('[name=cv]').setInputFiles({name:'cv.pdf',mimeType:'application/pdf',buffer:Buffer.from(await pdf.save())})
 }
 await page.locator('textarea[name=description]').fill('Fictional quality check')
 await page.locator('[name=consent]').check()
 await page.getByText('Review details').click()
 await page.getByText('Confirm and submit').click()
 await expect(page.getByText(/Received · CY-/)).toBeVisible({timeout:15000})
 const [row]=(await p.find({collection,depth:0,overrideAccess:true,where:{email:{equals:email}}})).docs
 expect(row).toBeTruthy()
 await p.delete({collection,id:row.id,overrideAccess:true})
 if(row.cv)await p.delete({collection:'applicant-documents',id:row.cv,overrideAccess:true})
 console.log(collection,'persisted and removed')
 }
 }finally{for(const remove of cleanup)await remove();await p.destroy()}
})
