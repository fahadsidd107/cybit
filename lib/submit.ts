'use server'
import {headers} from 'next/headers'
import {db} from './db'
import {active,intake} from './intake'
import {randomUUID} from 'node:crypto'
const attempts=new Map<string,number[]>()
export async function submit(kind:string,jobId:number|undefined,_prev:string,form:FormData){
 const h=await headers()
 if(h.get('origin')!==process.env.SITE_URL)return 'Check the site address and retry.'
 const ip=h.get('x-real-ip')||'local'
 const recent=(attempts.get(ip)||[]).filter(t=>t>Date.now()-60000)
 if(recent.length>=8)return 'Please wait one minute before trying again.'
 attempts.set(ip,[...recent,Date.now()])
 if((await (await db()).findGlobal({slug:'site-settings',overrideAccess:false})).maintenance)return 'Submissions are paused for maintenance.'
 const file=form.get('cv')
 form.delete('cv')
 const parsed=intake.safeParse(Object.fromEntries(form))
 if(!parsed.success)return 'Check your name, email, web address and description.'
 const {name,email,business,description,service,...details}=parsed.data
 if(kind==='website-review'&&!details.website)return 'Enter a website URL.'
 if(kind==='book-meeting'&&(!details.timezone||!details.date||!details.time))return 'Choose a date, time and time zone.'
 const reference='CY-'+randomUUID().slice(0,12).toUpperCase()
 try{
 const p=await db()
 if(kind==='careers'){
 if(!jobId||!active(await p.findByID({collection:'job-openings',id:jobId,depth:0,overrideAccess:true})))return 'Applications are closed.'
 if(!(file instanceof File)||file.type!=='application/pdf'||file.size>3000000)return 'Attach a PDF up to 3 MB.'
 const data=Buffer.from(await file.arrayBuffer())
 if(data.subarray(0,5).toString()!=='%PDF-')return 'Invalid PDF.'
 const cv=await p.create({collection:'applicant-documents',overrideAccess:true,data:{},file:{name:reference+'.pdf',mimetype:'application/pdf',size:data.length,data}})
 try{await p.create({collection:'job-applications',overrideAccess:true,data:{title:name,email,job:jobId,cv:cv.id,portfolio:details.website,coverLetter:description}})}catch(e){await p.delete({collection:'applicant-documents',id:cv.id,overrideAccess:true});throw e}
 }else{
 await p.create({collection:kind==='book-meeting'?'meeting-requests':'leads',overrideAccess:true,data:{title:name,email,business,description,service,source:kind,details,reference}})
 }
 return 'Received · '+reference+(kind==='book-meeting'?' · Awaiting confirmation':'')
 }catch{return 'We could not save your request. Please try again.'}
}
