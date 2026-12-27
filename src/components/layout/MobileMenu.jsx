import {NavLink} from 'react-router-dom'
export default function MobileMenu({links,close}){return <nav aria-label='Mobile' className='border-t bg-primary px-4 py-4 lg:hidden'>{links.map(l=><NavLink key={l.to} to={l.to} onClick={close} className='block rounded-xl px-4 py-3 font-bold text-white hover:bg-white/10'>{l.label}</NavLink>)}</nav>}
