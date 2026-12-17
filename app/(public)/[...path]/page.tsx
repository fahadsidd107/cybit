import Link from 'next/link'
import {notFound} from 'next/navigation'
import {cache} from 'react'
import {content} from '@/lib/db'
import {sections,catalogues,services,solutions,industries,labUrl,pricing,type Entry} from '../catalogue'
import {Cards,Process,Founder,Questions,Final} from '../shared'
import {SearchBox} from '../shell'
import {Assessment,Estimator,Explorer,Diagram} from '../tools'
type Props={params:Promise<{path:string[]}>}
const get=cache(content)
const copy:Record<string,string>={
about:'CYBIT is a founder-led software engineering and digital solutions practice. We start by understanding the people doing the work, design around their constraints and build systems that can be maintained long after launch.',
work:'Interactive concept projects built around fictional data. These are demonstrations of product workflows, not client commissions.',
status:'No public monitoring feed is configured. For help with an existing project, use the client portal.',
'privacy-policy':'Enquiries are stored for review and follow-up. Supply only the information needed for your request. Keep credentials and unrelated personal data out of forms. Contact CYBIT to request access or deletion.',
'cookie-policy':'Your browser stores theme and sound preferences locally. Estimates and concept simulations use session storage. Signed-in areas use session cookies.',
'terms-of-service':'Lab interactions are simulations. Published prices and estimates are indicative. Project scope and commercial terms require a separate agreement.',
legal:'Business disclosures and legal terms are pending founder review. These pages are preliminary and do not constitute a contract.',
pricing:'Preliminary starting prices in USD for initial scoping. Hosting, domains, paid plugins and provider charges are separate. A final written quote requires founder approval.',
services:'Choose the part of your product that needs attention, from a first prototype to an existing system in production.',
solutions:'Find the workflow you want to improve. Each solution includes an example you can try.',
industries:'Explore common operational challenges and the software workflows that address them.',
technologies:'Choose tools for their trade-offs, from how a screen renders to how a transaction is stored.'}
async function resolve(path:string[]){
const [key,slug]=path
if(path.length>2)return notFound()
const isList=Object.hasOwn(catalogues,key)
const originals=isList?catalogues[key as keyof typeof catalogues]:[]
const list=new Map<string,Entry>(originals.map(x=>[x.slug,x]))
if(isList||key==='insights'){
const records=await get(key==='insights'?'blog-posts':key==='work'?'projects':key)
for(const row of records)if(row.hidden)list.delete(row.slug);else list.set(row.slug,{lab:'',steps:[],...list.get(row.slug),slug:row.slug,name:row.title,summary:row.description})
}
const record=slug?list.get(slug):undefined
const page=!slug?(await get('pages')).find(x=>x.slug===key):undefined
if(slug&&!record||!Object.hasOwn(sections,key)&&!page)return notFound()
return {key,record,list:[...list.values()],title:record?.name||page?.title||sections[key],description:record?.summary||page?.description||copy[key]}
}
export async function generateMetadata({params}:Props){const {path}=await params;const {title,description}=await resolve(path);return {title,description:description||title+' at CYBIT',alternates:{canonical:new URL('/'+path.join('/'),process.env.SITE_URL||'http://127.0.0.1:3117').href}}}
export default async function Page({params}:Props){
const {path}=await params,{key,record:x,list,title,description}=await resolve(path)
const related=(items:Entry[])=>items.find(y=>y.lab===x?.lab)
const service=related(services),industry=related(industries),solution=related(solutions)
return <main className="wrap inner"><div className="eyebrow"><Link href="/">CYBIT</Link> / {x?<Link href={'/'+key}>{sections[key]}</Link>:'Explore'}</div><h1>{title}</h1>{description&&<p style={{whiteSpace:'pre-line'}}>{description}</p>}
{x?<>{key==='work'&&x.lab&&<small>Concept project · Fictional data</small>}{x.steps.length>0&&<><h2>{key==='services'?'What we deliver':'How it works'}</h2><Diagram x={x}/></>}
{key!=='insights'&&<div className="actions"><Link className="btn" href={'/start-project?service='+encodeURIComponent(title)}>Discuss this project ↗</Link>{x.lab&&<Link href={labUrl(x.lab)}>Try CYBIT {x.lab} ↗</Link>}</div>}
{key!=='insights'&&<section className="band"><h2>Connected workflows</h2>{([['services',service],['solutions',solution],['industries',industry]] as const).map(([base,a])=>a&&a.slug!==x.slug?<Link key={base} className="more" href={'/'+base+'/'+a.slug}>{sections[base]} · {a.name} ↗</Link>:null)}<Link className="more" href="/technologies">Technology catalogue ↗</Link><Link className="more" href="/process">Our delivery process ↗</Link><Link className="more" href="/pricing">Pricing ↗</Link><Questions/></section>}</>:<>
{list.length>0&&<Cards list={list} base={key}/>}
{key==='technologies'&&<Explorer/>}
{key==='faq'&&<Questions/>}
{key==='search'&&<SearchBox extras={(await get('blog-posts')).map(a=>[a.title,'/insights/'+a.slug])}/>}
{key==='process'&&<Process/>}
{key==='project-estimator'&&<Estimator/>}
{(key==='solution-finder'||key==='digital-assessment')&&<Assessment audit={key==='digital-assessment'}/>}
{key==='insights'&&!list.length&&<p>No articles have been published yet. Explore our <Link href="/process">engineering process ↗</Link></p>}
{key==='team'&&<><Founder/>{(await get('team-members')).map(member=><section key={member.slug}><h3>{member.title}</h3><p>{member.description}</p></section>)}</>}
{key==='about'&&<><h2>Our principles</h2><p>Understand the problem before building. Make decisions visible, test assumptions with users, take ownership of defects and keep improving the product.</p><Founder/></>}
{key==='engagement-models'&&[['Fixed scope','A defined deliverable with acceptance criteria and an agreed price.'],['Hourly','Investigation and repairs where the cause is still unknown.'],['Dedicated support','Reserved engineering capacity for a changing backlog.'],['Monthly maintenance','Regular updates, checks and fixes for an existing product.'],['Long-term partnership','Ongoing planning, development and operation across releases.'],['White-label','Engineering delivery for agencies under an agreed brand and confidentiality arrangement.'],['Consulting','An independent architecture review, feasibility study or migration plan.']].map(([n,d])=><div key={n}><h3>{n}</h3><p>{d}</p></div>)}
{key==='pricing'&&<><div className="lookup">{pricing.map(([name,price])=><Link key={name} href={'/start-project?service='+encodeURIComponent(name)}>{name}<strong>${price.toLocaleString('en-US')}</strong></Link>)}</div><p>Bug fixes €50–500 depending on scope. Basic maintenance €50–60 per month. Advanced maintenance, ERP, CRM, mobile, SaaS, AI, blockchain and custom solutions require a quote.</p><Link className="btn" href="/project-estimator">Estimate a project ↗</Link></>}
{['privacy-policy','cookie-policy','terms-of-service','legal'].includes(key)&&<small>Preliminary copy · Pending review</small>}</>}
<Final/></main>}
