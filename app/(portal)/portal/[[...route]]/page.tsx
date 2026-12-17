import Link from 'next/link'
import {db} from '@/lib/db'
import {identity,owned,sections} from '@/lib/tenant'
import {cookies} from 'next/headers'
import {notFound,redirect} from 'next/navigation'
import {revalidatePath} from 'next/cache'
import {z} from 'zod'
async function login(form:FormData){
 'use server'
 try{const p=await db()
 const result=await p.login({collection:'clients',data:{email:String(form.get('email')),password:String(form.get('password'))}})
 if(!result.token)throw Error()
 ;(await cookies()).set('payload-token',result.token,{httpOnly:true,sameSite:'lax',secure:process.env.SITE_URL?.startsWith('https:'),path:'/',maxAge:7200})}
 catch{redirect('/portal/login?failed=1')}
 redirect('/portal')
}
async function logout(){'use server';(await cookies()).delete('payload-token');redirect('/portal/login')}
async function post(section:string,form:FormData){
 'use server'
 if(!['support','messages','replies'].includes(section))notFound()
 const {p,org}=await identity()
 const title=z.string().trim().min(1).max(150).parse(form.get('title'))
 const description=z.string().trim().min(1).max(5000).parse(form.get('description'))
 const ticket=section==='replies'?Number(form.get('ticket')):undefined
 if(section==='replies'&&(!ticket||!(await owned('support',ticket)).length))notFound()
 await p.create({collection:sections[section],overrideAccess:true,data:{organization:org,title,description,ticket,priority:z.enum(['Normal','High','Low']).parse(form.get('priority')||'Normal')}})
 revalidatePath('/portal','layout')
}
async function respond(section:string,id:number,form:FormData){
 'use server'
 if(!['milestones','proposals','quotations'].includes(section))notFound()
 const [item]=await owned(section,id)
 if(!item)notFound()
 const {p,org}=await identity()
 const response=z.enum(['Approve','Request changes','Accept for discussion','Decline']).parse(form.get('response'))
 await p.create({collection:'client-conversations',overrideAccess:true,data:{organization:org,title:response,description:section+' #'+item.id+' · '+item.title}})
 if(section==='milestones')await p.update({collection:'milestones',where:{and:[{id:{equals:id}},{organization:{equals:org}}]},overrideAccess:true,data:{status:response==='Approve'?'Approved':'Revision requested'}})
 redirect('/portal/messages')
}
export default async function Page({params,searchParams}:{params:Promise<{route?:string[]}>,searchParams:Promise<{failed?:string}>}){
 const route=(await params).route||[],[section,id]=route
 if(section==='login')return <><h1>Sign in</h1><p>Access is by invitation.</p><form action={login}><label>Email<input type="email" name="email" required/></label><label>Password<input type="password" name="password" required/></label><button>Sign in</button>{(await searchParams).failed&&<p role="alert">Sign-in failed. Check your credentials.</p>}</form></>
 const {email}=await identity()
 if(route.length>2||id&&!/^\d+$/.test(id)||section&&!Object.hasOwn(sections,section)&&section!=='settings')notFound()
 const keys=Object.keys(sections)
 const rows=section&&section!=='settings'?await owned(section,id?Number(id):undefined):[]
 if(id&&!rows.length)notFound()
 return <><nav><Link href="/portal">Overview</Link>{[...keys,'settings'].map(k=><Link key={k} href={'/portal/'+k}>{k}</Link>)}<form action={logout}><button>Sign out</button></form></nav>
 <h1>{section||'Overview'}</h1>
 {!section?<div className="tiles">{await Promise.all(keys.map(async k=><Link key={k} href={'/portal/'+k}>{k}<br/><strong>{(await owned(k)).length}</strong></Link>))}</div>:section==='settings'?<p>{email}</p>:!rows.length?<p>No records yet.</p>:rows.map(r=><article key={r.id}><h2><Link href={'/portal/'+section+'/'+r.id}>{r.title||r.filename}</Link></h2><p>{r.status} {r.reference} {r.currency} {r.amount}</p><p>{r.scope||r.description||r.summary}</p>{r.due&&<p>Due {String(r.due).slice(0,10)}</p>}
 {['documents','proposals','quotations'].includes(section)&&<Link href={'/files/'+section+'/'+r.id}>Download PDF</Link>}
 {['proposals','quotations','milestones'].includes(section)&&<form action={respond.bind(null,section,Number(r.id))}><select aria-label="Response" name="response">{(section==='milestones'?['Approve','Request changes']:['Accept for discussion','Decline','Request changes']).map(x=><option key={x}>{x}</option>)}</select><button>Send feedback</button></form>}
 </article>)}
 {(['messages','support'].includes(section))&&<form action={post.bind(null,id&&section==='support'?'replies':section)}><h2>{id?'Reply':'New '+(section==='messages'?'message':'ticket')}</h2><input hidden name="ticket" defaultValue={id}/><label>Subject<input name="title" required maxLength={150}/></label><label>Details<textarea name="description" required maxLength={5000}/></label>{section==='support'&&<label>Priority<select name="priority"><option>Normal</option><option>High</option><option>Low</option></select></label>}<button>Submit</button></form>}</>
}
