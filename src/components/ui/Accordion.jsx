import {useState} from 'react'
import {ChevronDown} from 'lucide-react'
export default function Accordion({items}){const[open,setOpen]=useState(0);return <div className='space-y-3'>{items.map((x,i)=><div key={x.q} className='rounded-2xl bg-white shadow ring-1 ring-slate-200'><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)} className='flex w-full items-center justify-between p-5 text-left font-bold text-primary'>{x.q}<ChevronDown className={open===i?'rotate-180':''}/></button>{open===i&&<p className='px-5 pb-5'>{x.a}</p>}</div>)}</div>}
