export type Item={quantity:number,unitMinor:number,label:string}
export function totals(items:Item[],discount=0,tax=0){
 const whole=(v:number)=>{if(!Number.isSafeInteger(v)||v<0)throw RangeError('Invalid amount');return BigInt(v)}
 const subtotal=items.reduce((n,i)=>n+whole(i.quantity)*whole(i.unitMinor),0n)
 const net=subtotal-whole(discount)
 if(net<0n||tax>10000)throw RangeError('Invalid discount or tax')
 const charge=(net*whole(tax)+5000n)/10000n
 return {subtotal,charge,total:net+charge}
}
export const money=(n:bigint)=>String(n/100n)+'.'+String(n%100n).padStart(2,'0')
