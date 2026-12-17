import Link from 'next/link'
import Intake from '@/components/Intake'
import {Suspense} from 'react'
export const metadata={title:'Request a meeting'}
export default function Page(){return <section className="request"><h1>Request a meeting</h1><p>We will confirm availability separately.</p><Suspense><Intake kind="book-meeting"/></Suspense><Link href="/book-meeting">Request a meeting →</Link> · <Link href="/start-project">Project brief →</Link></section>}