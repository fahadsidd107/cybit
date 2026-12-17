import {content} from '@/lib/db'
const escapeXML=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export async function GET(){
 const articles=await content('blog-posts')
 const site=escapeXML(process.env.SITE_URL!)
 const items=articles.map(a=>{const url=site+'/insights/'+encodeURIComponent(a.slug);return '<item><title>'+escapeXML(a.title)+'</title><link>'+url+'</link><guid>'+url+'</guid><description>'+escapeXML(a.description)+'</description></item>'})
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>CYBIT Insights</title><link>'+site+'/insights</link><description>Software engineering and digital solutions</description>'+items.join('')+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})
}
