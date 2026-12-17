import {z} from 'zod'
export const intake=z.object({name:z.string().trim().min(2).max(120),email:z.email().max(254),business:z.string().max(150).optional(),description:z.string().trim().min(10).max(6000),consent:z.literal('on'),service:z.string().max(180).optional(),website:z.url({protocol:/^https?$/}).or(z.literal('')).optional(),companyFax:z.literal('')}).catchall(z.string().max(500))
export function active(job:Record<string,unknown>,now=Date.now()){return job.status==='Published'&&(!job.publishAt||Date.parse(String(job.publishAt))<=now)&&(!job.closeAt||Date.parse(String(job.closeAt))>now)}
