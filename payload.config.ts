import {siteGlobal,operationsGlobal} from './lib/site-globals'
import {Forbidden,buildConfig,type Access,type CollectionConfig,type Field} from 'payload'
import {postgresAdapter} from '@payloadcms/db-postgres'
import {lexicalEditor} from '@payloadcms/richtext-lexical'
const superuser='Super Admin', sales='Business Development', hr='Recruitment Manager',pm='Project Manager',editor='Content Manager'
const allow=(...roles:string[]):Access=>({req:{user:u}})=>u?.collection==='admins'&&[superuser,...roles].includes(u.role)
const permissions=(...roles:string[])=>({read:allow(...roles),create:allow(...roles),update:allow(...roles),delete:allow()})
const txt=(name:string,required=false):Field=>({type:'text',name,required})
const memo=(name:string):Field=>({type:'textarea',name})
const ref=(name:string,relationTo:string,required=false):Field=>({name,type:'relationship',relationTo,required,index:true})
const select=(name:string,list:string):Field=>({type:'select',name,options:list.split('|'),defaultValue:list.split('|')[0],required:true,index:true})
const date=(name:string):Field=>({type:'date',name,admin:{date:{pickerAppearance:'dayAndTime'}}})
const num=(name:string,min=0,max=100000000,defaultValue=0):Field=>({type:'number',name,min,max,defaultValue,required:true})
const flag=(name:string,defaultValue=false):Field=>({type:'checkbox',name,defaultValue})
const org=()=>ref('organization','organizations',true)
const internal:Field={name:'internalNotes',type:'textarea',access:{read:({req:{user}})=>user?.collection==='admins'}}
const auth={maxLoginAttempts:5,lockTime:900000,tokenExpiration:7200,cookies:{sameSite:'Lax' as const,secure:process.env.SITE_URL?.startsWith('https:')}}
const collections:CollectionConfig[]=[
{slug:'admins',auth,admin:{useAsTitle:'email'},access:{...permissions(),admin:({req:{user}})=>user?.collection==='admins'},fields:[select('role','Viewer|Super Admin|Content Manager|Developer|Business Development|Project Manager|Recruitment Manager|Editor')]},
{slug:'clients',auth,admin:{useAsTitle:'email'},access:{...permissions(),admin:()=>false},fields:[org(),txt('name',true)]}]
for(const c of collections)c.hooks={beforeChange:[({operation,req,context,data})=>{
if(operation==='create'&&!(req.user?.collection==='admins'&&req.user.role===superuser)&&context.trustedBootstrap!==true)throw new Forbidden()
return data}]}
for(const slug of 'pages services service-categories industries solutions technologies projects labs team-members blog-posts authors categories tags faqs pricing-plans estimator-rules navigation-items redirects legal-documents assistant-rules'.split(' ')){
collections.push({slug,admin:{group:'Publishing',useAsTitle:'title'},versions:{drafts:true,maxPerDoc:20},access:{...permissions(editor,'Editor'),read:({req:{user}})=>user?.collection==='admins'&&[superuser,editor,'Editor'].includes(user.role)?true:{_status:{equals:'published'}}},fields:[txt('title',true),{type:'text',name:'slug',unique:true,required:true},memo('description'),{type:'richText',name:'body'},ref('image','media'),...(slug==='technologies'?[flag('hidden')]:[]),num('order'),flag('featured'),txt('seoTitle'),memo('seoDescription'),{type:'blocks',name:'sections',blocks:['hero','callout','faq','process','cta'].map(slug=>({slug,fields:[txt('heading'),memo('copy'),txt('link')]}))}]})}
function add(slug:string,roles:string[],fields:Field[],group='Operations'){
collections.push({slug,admin:{group,useAsTitle:'title',defaultColumns:['title',...fields.some(field=>'name' in field && field.name==='status')?['status']:[],'updatedAt']},access:permissions(...roles),fields:[txt('title',true),...fields,internal]})}
add('organizations',[sales,pm],[txt('website'),txt('country')])
add('business-contacts',[sales],[org(),txt('email'),txt('phone')])
const pipeline='New|Under Review|Qualified|Contacted|Meeting Requested|Meeting Scheduled|Proposal Preparation|Proposal Sent|Negotiation|Won|Lost|Archived'
for(const slug of ['leads','opportunities','enquiries','meeting-requests'])add(slug,[sales],[{type:'text',name:'reference',unique:true},txt('email',true),txt('business'),txt('source'),txt('service'),memo('description'),{name:'details',type:'json'},ref('organization','organizations'),ref('assignee','admins'),select('priority','Normal|High|Low'),select('status',slug==='meeting-requests'?'Requested|Confirmed|Declined|Alternative proposed':pipeline),date('followUp'),txt('meetingLink'),num('value'),txt('currency')])
add('client-projects',[pm],[org(),memo('scope'),select('status','Planned|Discovery|Design|Development|Testing|Awaiting Client|Deployment|Maintenance|Completed|On Hold'),date('start'),date('due'),ref('manager','admins')],'Delivery')
for(const slug of ['milestones','project-updates','support-tickets','support-messages','client-conversations','invoice-records'])add(slug,[pm],[org(),ref('project','client-projects'),memo('description'),txt('category'),select('priority','Normal|High|Low'),date('due'),select('status',slug==='support-tickets'?'Open|Under Review|In Progress|Waiting for Client|Resolved|Closed':slug==='invoice-records'?'Draft|Approved|Paid|Overdue':'Pending|Approved|Revision requested|Completed'),ref('ticket','support-tickets'),ref('document','client-documents'),txt('amount'),txt('currency'),ref('assignee','admins')],'Delivery')
for(const slug of ['proposals','quotations','proposal-templates']) {
add(slug,[sales],[...(slug==='proposal-templates'?[]:[org()]),ref('lead','leads'),{name:'reference',type:'text',required:true,unique:true},select('status','Draft|Approved|Shared|Accepted|Declined|Expired|Revised'),date('validUntil'),select('currency','USD|EUR|GBP|PKR|AED|SAR|QAR'),...['summary','requirements','solution','scope','stack','milestones','maintenance','exclusions','terms','paymentSchedule'].map(memo),{name:'items',type:'array',minRows:1,required:true,fields:[txt('label',true),num('quantity',1,10000,1),num('unitMinor')]},num('discountMinor'),num('taxBasisPoints',0,10000)],'Commercial')
const c=collections.at(-1)!
c.versions=true
c.access!.delete=()=>false
c.hooks={beforeChange:[({data,originalDoc,req})=>{
if(['Shared','Accepted','Declined','Expired'].includes(originalDoc?.status))throw Error('Shared document is immutable')
if(data.status!=='Draft'&&req.user?.role!==superuser)throw Error('Founder approval required')
if(data.status==='Shared'&&originalDoc?.status!=='Approved')throw Error('Approve first')
for(const row of data.items??[])if(!Number.isSafeInteger(row.quantity)||!Number.isSafeInteger(row.unitMinor))throw Error('Use whole minor units')
return data}]}}
add('job-openings',[hr],[select('status','Draft|Published|Paused|Closed|Archived'),txt('department'),txt('location'),txt('employmentType'),flag('remote'),memo('description'),memo('responsibilities'),memo('requirements'),memo('preferred'),txt('stack'),date('publishAt'),date('closeAt')],'Recruitment')
add('job-applications',[hr],[ref('job','job-openings',true),txt('email',true),txt('portfolio'),memo('coverLetter'),ref('cv','applicant-documents',true),select('status','Applied|Under Review|Shortlisted|Interview|Technical Assessment|Offer|Rejected|Withdrawn|Hired')],'Recruitment')
for(const slug of ['interview-records','recruitment-notes'])add(slug,[hr],[ref('application','job-applications',true),date('scheduled'),memo('description')],'Recruitment')
for(const slug of ['media','private-uploads','applicant-documents','client-documents']){
const media=slug==='media'
collections.push({slug,upload:{staticDir:(media?'media/':'private/')+slug,mimeTypes:media?['image/jpeg','image/webp','image/png']:['application/pdf']},access:{...permissions(media?editor:slug==='applicant-documents'?hr:slug==='client-documents'?pm:sales),...(media?{read:()=>true}:{})},fields:media?[txt('alt',true),txt('license')]:slug==='client-documents'?[org(),flag('shared'),txt('category')]:[]})}
for(const slug of ['notifications','email-delivery-records','activity-records','audit-events','testimonials'])add(slug,[],[memo('description'),txt('reference')])
// Studio navigation only. Collection slugs and access policies stay stable.
const studioGroups: Record<string, string> = {
  admins: 'Accounts', clients: 'Accounts',
  media: 'Publishing', testimonials: 'Publishing',
  'client-documents': 'Delivery', 'applicant-documents': 'Recruitment',
  'private-uploads': 'Commercial',
  organizations: 'CRM', 'business-contacts': 'CRM', leads: 'CRM',
  enquiries: 'CRM', opportunities: 'CRM', 'meeting-requests': 'CRM',
}
for (const collection of collections) {
  const group = studioGroups[collection.slug]
  if (group) collection.admin = { ...collection.admin, group }
}
export default buildConfig({secret:process.env.PAYLOAD_SECRET!,serverURL:process.env.SITE_URL,admin:{user:'admins',meta:{titleSuffix:' · CYBIT Studio'}},typescript:{declare:false},db:postgresAdapter({pool:{connectionString:process.env.DATABASE_URL,max:10},push:false}),editor:lexicalEditor(),collections,globals:[siteGlobal,operationsGlobal,{slug:'experience',access:{read:()=>true,update:allow(editor)},fields:[txt('headline'),memo('intro'),txt('greeting'),txt('founderURL'),num('speed',12,180,48),num('radius',160,240,210),flag('sound',true),flag('reverse')]}]})
