'use client'
import {useActionState,useState} from 'react'
import {useSearchParams} from 'next/navigation'
import {submit} from '@/lib/submit'
import './intake.css'
export default function Intake({kind,job}:{kind:string,job?:number}){
 const params=useSearchParams(),meeting=kind==='book-meeting',review=kind==='website-review',apply=kind==='careers'
 const [message,action,busy]=useActionState(submit.bind(null,kind,job),'')
 const [ready,set]=useState(false)
 if(message.startsWith('Received'))return <p role="status">{message}</p>
 return <form className="intake" action={action} onSubmit={e=>{if(!ready){e.preventDefault();set(true)}}}>
 <fieldset style={{pointerEvents:ready?'none':'auto'}}>
 <label>Your name<input name="name" required minLength={2} autoComplete="name"/></label><label>Email<input type="email" name="email" required autoComplete="email"/></label>
 <input hidden name="companyFax" defaultValue=""/>
 {!apply&&<label>Business<input name="business" required={meeting||review}/></label>}
 {meeting?<><label>Requested date<input required type="date" name="date" min={new Date().toISOString().slice(0,10)}/></label><label>Local time<input required type="time" name="time"/></label><label>Time zone<input name="timezone" required defaultValue={Intl.DateTimeFormat().resolvedOptions().timeZone}/></label><label>Subject<input required name="service"/></label></>:<>
 <label>{apply?'Portfolio':'Website'}<input type="url" name="website" placeholder="https://" required={review}/></label>
 {apply?<label>CV · PDF up to 3 MB<input required type="file" name="cv" accept="application/pdf"/></label>:<>
 <label>{review?'Platform':'Service'}<input name="service" defaultValue={params.get('service')||''}/></label>
 {kind==='start-project'&&<>{['Phone','WhatsApp','Country','Industry','Timeline','Technology','References','Contact preference'].map(x=><label key={x}>{x}<input name={x}/></label>)}<label>Budget<select name="budget">{['Undecided','Under $500','$500–1k','$1–3k','$3–5k','$5–10k','$10–25k','Above $25k'].map(x=><option key={x}>{x}</option>)}</select></label></>}
 </>}</>}
 <label className="wide">{apply?'What interests you in this role?':review?'Concerns and desired improvements':'What would you like to achieve?'}<textarea required minLength={10} name="description" rows={5}/></label>
 <label className="wide"><input type="checkbox" required name="consent"/> I agree to CYBIT storing these details to handle this request.</label>
 {['utm_source','utm_medium','utm_campaign','utm_content'].map(k=><input hidden key={k} name={k} defaultValue={params.get(k)||''}/>)}
 </fieldset>
 {ready&&<button type="button" onClick={()=>set(false)}>Edit</button>} <button className="btn" disabled={busy}>{busy?'Saving…':ready?'Confirm and submit':'Review details'}</button>
 <p role="status">{message}</p></form>}
