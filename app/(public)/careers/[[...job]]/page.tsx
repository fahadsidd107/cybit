import {db} from '@/lib/db'
import {active} from '@/lib/intake'
import Intake from '@/components/Intake'
import {notFound} from 'next/navigation'
import {Suspense} from 'react'
export const dynamic='force-dynamic'
export const metadata={title:'Careers at CYBIT'}
export default async function Careers({params}:{params:Promise<{job?:string[]}>}){
 const {job}=await params
 const jobs=(await (await db()).find({collection:'job-openings',overrideAccess:true,where:{status:{equals:'Published'}},depth:0,limit:100})).docs.filter(j=>active(j))
 const j=jobs.find(x=>String(x.id)===job?.join('/'))
 if(job&&!j)notFound()
 return <section className="request">{j?<><h1>{j.title}</h1><p>{j.location} · {j.employmentType}</p><p>{j.description}</p><h2>Responsibilities</h2><p>{j.responsibilities}</p><h2>Requirements</h2><p>{j.requirements}</p><Suspense><Intake kind="careers" job={Number(j.id)}/></Suspense></>:<><h1>Careers at CYBIT</h1><p>We value clear communication, accessible design and code that other people can maintain.</p><h2>How we hire</h2><p>Application review, a conversation about your work, then a role-specific technical discussion.</p><h2>Open roles</h2>{jobs.length?jobs.map(j=><p key={j.id}><a href={'/careers/'+j.id}>{j.title} →</a></p>):<p>There are no open positions right now.</p>}</>}</section>}
