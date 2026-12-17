import config from '@payload-config'
import {getPayload} from 'payload'
import {connection} from 'next/server'
export const db=()=>getPayload({config})
export async function settings(){
 await connection()
 const g=await (await db()).findGlobal({slug:'experience',overrideAccess:false})
 return {headline:String(g.headline||''),intro:String(g.intro||''),speed:Number(g.speed||48),radius:Number(g.radius||210),greeting:String(g.greeting||''),founderURL:String(g.founderURL||''),sound:g.sound!==false,reverse:!!g.reverse}
}
export async function content(collection:string){
 await connection()
 const r=await (await db()).find({collection,overrideAccess:false,depth:collection==="technologies"?1:0,limit:200,sort:'order',where:{_status:{equals:'published'}}})
 return r.docs.map(d=>({hidden:!!d.hidden,logoURL:String(d.image?.url||""),title:String(d.title),slug:String(d.slug),description:String(d.description||'')}))
}
