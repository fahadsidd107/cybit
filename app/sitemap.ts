import type {MetadataRoute} from 'next'
import {sections,catalogues,labs,labUrl} from './(public)/catalogue'
import {db,content} from '@/lib/db'
import {active} from '@/lib/intake'
export const dynamic='force-dynamic'
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const paths=new Set(['/',...Object.keys(sections).filter(k=>k!=='search').map(k=>'/'+k),'/labs',...labs.map(labUrl),'/careers','/contact','/start-project','/website-review','/book-meeting'])
 for(const [key,list] of Object.entries(catalogues))for(const item of list)paths.add('/'+key+'/'+item.slug)
 for(const key of [...Object.keys(catalogues),'insights','pages']){
 const records=await content(key==='insights'?'blog-posts':key==='work'?'projects':key)
 for(const row of records){
 if(!/^[a-z0-9-]+$/.test(row.slug)||['admin','portal','api','files','preview','search'].includes(row.slug))continue
 const url=(key==='pages'?'':'/'+key)+'/'+row.slug
 if(row.hidden)paths.delete(url);else paths.add(url)
 }}
 const jobs=await (await db()).find({collection:'job-openings',where:{status:{equals:'Published'}},depth:0,limit:100,overrideAccess:true})
 for(const j of jobs.docs)if(active(j))paths.add('/careers/'+j.id)
 return [...paths].map(path=>({url:new URL(path,process.env.SITE_URL).href}))
}
