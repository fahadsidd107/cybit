import Link from 'next/link'
import Intake from '@/components/Intake'
import {Suspense} from 'react'
export const metadata={title:'Start a project'}
export default function Page(){return <section className="request"><h1>Start a project</h1><p>Tell us about your goals and constraints.</p><Suspense><Intake kind="start-project"/></Suspense><Link href="/book-meeting">Request a meeting →</Link> · <Link href="/start-project">Project brief →</Link></section>}