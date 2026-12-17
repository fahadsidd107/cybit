import Link from 'next/link'
import Intake from '@/components/Intake'
import {Suspense} from 'react'
export const metadata={title:'Request a website review'}
export default function Page(){return <section className="request"><h1>Request a website review</h1><p>A human review of your site and priorities.</p><Suspense><Intake kind="website-review"/></Suspense><Link href="/book-meeting">Request a meeting →</Link> · <Link href="/start-project">Project brief →</Link></section>}