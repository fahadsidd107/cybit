import {db} from './db'
import {headers} from 'next/headers'
import {redirect} from 'next/navigation'
import type {Where} from 'payload'
export const sections:Record<string,string>={projects:'client-projects',milestones:'milestones',updates:'project-updates',proposals:'proposals',quotations:'quotations',documents:'client-documents',invoices:'invoice-records',support:'support-tickets',messages:'client-conversations',replies:'support-messages'}
export async function identity(){
 const p=await db()
 const {user}=await p.auth({headers:await headers()})
 if(user?.collection!=='clients')redirect('/portal/login')
 const client=await p.findByID({collection:'clients',id:user.id,depth:0,overrideAccess:true})
 if(!client.organization)redirect('/portal/login')
 return {p,org:Number(client.organization),email:client.email}
}
export function scope(section:string,org:number,id?:number):Where{
 if(!Object.hasOwn(sections,section)||!Number.isSafeInteger(org)||!org)throw Error('Invalid scope')
 const and:Where[]=[{organization:{equals:org}}]
 if(id!==undefined)and.push({id:{equals:id}})
 if(section==='documents')and.push({shared:{equals:true}})
 if(['proposals','quotations'].includes(section))and.push({status:{in:['Shared','Accepted','Declined']}})
 if(section==='invoices')and.push({status:{not_equals:'Draft'}})
 return {and}
}
export async function owned(section:string,id?:number){
 const {p,org}=await identity()
 const where=scope(section,org,id)
 return (await p.find({collection:sections[section],where,depth:0,limit:100,overrideAccess:true})).docs
}
