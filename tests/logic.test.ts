import {it,expect} from 'vitest'
import {totals,money} from '../lib/quote'
import {active,intake} from '../lib/intake'
it('rounds tax once on discounted minor units',()=>expect(totals([{quantity:3,unitMinor:101,label:'QA'}],3,1950)).toEqual({subtotal:303n,charge:59n,total:359n}))
it('keeps large totals exact',()=>expect(money(9876543210987654321n)).toBe('98765432109876543.21'))
it('rejects fractional quantities and excess discounts',()=>{expect(()=>totals([{quantity:1.1,unitMinor:4,label:'x'}])).toThrow();expect(()=>totals([],1)).toThrow()})
it('closes at deadline',()=>{expect(active({status:'Published',closeAt:'2026-01-01'},Date.UTC(2026,0,1))).toBe(false);expect(active({status:'Draft'})).toBe(false)})
it('requires consent, valid email and an empty honeypot',()=>{const v={name:'QA',email:'qa@example.invalid',description:'Test request',companyFax:'',consent:'on'};expect(intake.safeParse(v).success).toBe(true);for(const x of [{email:'test'},{consent:''},{companyFax:'spam'}])expect(intake.safeParse({...v,...x}).success).toBe(false)})
