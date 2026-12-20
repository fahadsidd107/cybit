import assert from 'node:assert/strict'
import {getPayload} from 'payload'
import config from '../payload.config'
import {randomUUID} from 'node:crypto'
if(!/@127\.0\.0\.1:5543[78]\/cybit$/.test(process.env.DATABASE_URL||''))throw Error('Local test database required')
const p=await getPayload({config})
const cleanup:Array<()=>Promise<unknown>>=[]
async function create(collection:string,data:Record<string,unknown>){
const doc=await p.create({collection,data,context:{trustedBootstrap:true},overrideAccess:true})
cleanup.unshift(()=>p.delete({collection,id:doc.id,overrideAccess:true}))
return doc}
try{
const key=randomUUID(),email=key+'@example.invalid',password=randomUUID()
const admin=await create('admins',{email,password,role:'Super Admin'})
const {user}=await p.login({collection:'admins',data:{email,password}})
assert.ok(user);assert.equal(user.id,admin.id)
console.log('Staff login OK')
const org=await create('organizations',{title:'QA '+key})
const client=await create('clients',{email,password,organization:org.id,name:'QA'})
const project=await create('client-projects',{title:key,organization:org.id,internalNotes:'secret'})
await assert.rejects(p.findByID({collection:'client-projects',id:project.id,user:{...client,collection:'clients'},overrideAccess:false}))
await assert.rejects(p.find({collection:'leads',overrideAccess:false}))
console.log('Anonymous lead and direct client collection denial OK')
const page=await create('pages',{title:'QA',slug:key,_status:'draft'})
const visible=async()=> (await p.find({collection:'pages',overrideAccess:false,where:{slug:{equals:key}}})).totalDocs
const preview = async () => {
 const response = await fetch('http://127.0.0.1:3117/'+key)
 return (await response.text()).includes('<h1>QA</h1>')
}
assert.equal(await visible(),0)
if(process.env.VERIFY_PREVIEW==='1') assert.equal(await preview(),false)
await p.update({collection:'pages',id:page.id,data:{_status:'published'},overrideAccess:false,user:{...user,collection:'admins'}})
assert.equal(await visible(),1)
if(process.env.VERIFY_PREVIEW==='1'){
 assert.equal(await preview(),true)
 console.log('Published page visible on the running site without rebuilding')
}
console.log('Draft denial and published read OK')
}finally{for(const remove of cleanup)await remove();await p.destroy()}
