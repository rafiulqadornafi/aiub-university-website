import {useState} from 'react'
import PageLayout from '../components/layout/PageLayout'
import SectionHeading from '../components/ui/SectionHeading'
import NoticeList from '../components/sections/NoticeList'
import {notices} from '../data/notices'
export default function Notices(){const[cat,setCat]=useState('All');const cats=['All',...new Set(notices.map(n=>n.category))];const items=[...notices].sort((a,b)=>b.date.localeCompare(a.date)).filter(n=>cat==='All'||n.category===cat)
return <PageLayout title='Notices' description='Latest AIUB sample notices by category.'><section className='mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24'><h1 className='text-center text-4xl lg:text-5xl'>Notices</h1><SectionHeading eyebrow='Announcements' title='Latest Notices' text='Sample notices, newest first.'/><div role='tablist' aria-label='Notice categories' className='mb-8 flex flex-wrap justify-center gap-2'>{cats.map(c=><button key={c} role='tab' aria-selected={cat===c} onClick={()=>setCat(c)} className={`rounded-full px-5 py-2 font-bold ${cat===c?'bg-secondary text-white':'bg-surface text-primary'}`}>{c}</button>)}</div><NoticeList items={items}/></section></PageLayout>}
