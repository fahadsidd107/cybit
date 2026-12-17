import {owned} from '@/lib/tenant'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {PDFDocument,StandardFonts,rgb} from 'pdf-lib'
import {money,totals,type Item} from '@/lib/quote'
export async function GET(_:Request,{params}:{params:Promise<{kind:string,id:string}>}){
 const {kind,id}=await params
 const missing=()=>new Response(null,{status:404})
 if(!['documents','proposals','quotations'].includes(kind)||!/^\d+$/.test(id))return missing()
 const [r]=await owned(kind,Number(id))
 if(!r)return missing()
 const send=(b:Uint8Array)=>new Response(new Uint8Array(b),{headers:{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="CYBIT-'+kind+'-'+id+'.pdf"','Cache-Control':'private, no-store'}})
 if(kind==='documents'){
 if(!r.filename||path.basename(r.filename)!==r.filename)return missing()
 return send(await readFile(path.join(process.cwd(),'private/client-documents',r.filename)))
 }
 const pdf=await PDFDocument.create()
 const font=await pdf.embedFont(StandardFonts.Helvetica)
 let page=pdf.addPage([595,842]),y=790
 const purple=rgb(.42,.14,.76),black=rgb(.07,.05,.1)
 function heading(){page.drawText('CYBIT    /    '+kind.toUpperCase(),{x:48,y:790,size:16,color:purple});page.drawRectangle({x:48,y:768,width:500,height:3,color:rgb(1,.48,.1)});page.drawText(String(pdf.getPageCount()),{x:520,y:34,size:10});y=735}
 heading()
 function line(text:string,size=11){
 for(const part of text.replace(/[^\x20-\x7e\n]/g,'?').split('\n')){
 let pending=part
 do{if(y<60){page=pdf.addPage([595,842]);heading()}
 let n=Math.min(100,pending.length);while(n>1&&font.widthOfTextAtSize(pending.slice(0,n),size)>495)n--
 page.drawText(pending.slice(0,n),{x:48,y,font,size,color:size>11?purple:black});pending=pending.slice(n);y-=size+7}while(pending)
 }}
 line(r.reference);line(r.title,21)
 for(const key of ['summary','requirements','solution','scope','stack','milestones','maintenance','exclusions','terms','paymentSchedule','validUntil'])if(r[key]){line(key.toUpperCase(),13);line(String(r[key]))}
 const items=r.items as Item[]
 const t=totals(items,r.discountMinor,r.taxBasisPoints)
 line('COSTS / '+r.currency,15)
 for(const i of items)line(i.label+'   '+i.quantity+' x '+money(BigInt(i.unitMinor))+' = '+money(BigInt(i.quantity)*BigInt(i.unitMinor)))
 line('Subtotal '+money(t.subtotal)+'    Discount '+money(BigInt(r.discountMinor))+'    Tax '+money(t.charge))
 line('Total '+r.currency+' '+money(t.total),17)
 return send(await pdf.save())
}
