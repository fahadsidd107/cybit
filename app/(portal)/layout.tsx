import Link from 'next/link'
import './portal.css'
export const metadata={title:'CYBIT · Client workspace',robots:{index:false,follow:false}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><main><Link href="/"><svg width="30" height="30" viewBox="0 0 56 56" style={{verticalAlign:'middle'}} aria-hidden="true"><path fill="#A855F7" d="M37 5H15L3 28l12 23h22l-9-12h-7l-6-11 6-11h7Z"/><path fill="#FF7A18" d="M39 13l14 15-14 15-10-10 5-5-5-5Z"/></svg> C Y B I T</Link> / Client workspace{children}</main></body></html>}
