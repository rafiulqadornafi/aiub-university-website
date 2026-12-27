import {useEffect} from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
export default function PageLayout({title,description,children}){useEffect(()=>{document.title=title+' | AIUB Student Project';let m=document.querySelector('meta[name=description]');if(m)m.content=description},[title,description]);return <><a href='#main' className='sr-only focus:not-sr-only focus:absolute focus:bg-accent focus:p-3'>Skip to content</a><Navbar/><main id='main'>{children}</main><Footer/></>}
