import {ArrowUpRight,ArrowRight} from 'lucide-react'
import Link from 'next/link'
import {content,settings} from '@/lib/db'
import {faq,stages,type Entry} from './catalogue'
export function Cards({list,base}:{list:Entry[],base:string}){return <div className="tiles">{list.map((x,i)=><Link key={x.slug} href={'/'+base+'/'+x.slug}><small>{String(i+1).padStart(2,'0')} <ArrowUpRight size={20}/></small><h3>{x.name}</h3><p>{x.summary}</p></Link>)}</div>}
export async function Questions(){const list=await content('faqs');return <div className="questions">{(list.length?list.map(x=>[x.title,x.description]):faq).map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>}
export function Process(){return <ol className="process">{stages.map(([title,desc],i)=><li key={title}><small>0{i+1}</small><strong>{title}</strong><span>{desc}</span></li>)}</ol>}
export async function Founder(){const {founderURL}=await settings();return <div><h2>Muhammad Fahad Siddiqui</h2><p>Founder &amp; Technical Lead</p><p>From the first architecture decision through testing and release, the founder works directly with you on the software behind your business.</p><div className="actions"><a href={/^https:\/\//.test(founderURL)?founderURL:'https://fahad-porfolio-seven.vercel.app/'}>Portfolio ↗</a><a href="https://www.linkedin.com/in/muhammad-fahad-siddiqui-595484176/">LinkedIn ↗</a><a href="https://github.com/fahadsidd107">GitHub ↗</a></div></div>}
export function Final(){return <section className="band"><h2>Let’s build something that matters.</h2><Link className="btn" href="/start-project">Start your project <ArrowRight size={18}/></Link></section>}
