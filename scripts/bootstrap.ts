import {getPayload} from 'payload'
import config from '../payload.config'
const p=await getPayload({config})
try{
 if((await p.count({collection:'admins',overrideAccess:true})).totalDocs)throw Error('Studio already initialized')
 const {ADMIN_EMAIL:email,ADMIN_PASSWORD:password}=process.env
 if(!email||!password||password.length<16)throw Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (16+ characters) for this process')
 await p.create({collection:'admins',overrideAccess:true,context:{trustedBootstrap:true},data:{email,password,role:'Super Admin'}})
 console.log('Studio initialized')
}finally{await p.destroy()}
