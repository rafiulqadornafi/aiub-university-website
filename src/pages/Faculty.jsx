import PageLayout from '../components/layout/PageLayout'
import SectionHeading from '../components/ui/SectionHeading'
import FacultyGrid from '../components/sections/FacultyGrid'
import CampusGallery from '../components/sections/CampusGallery'
import {faculty} from '../data/faculty'
import useFilter from '../hooks/useFilter'
export default function Faculty(){const f=useFilter(faculty,{text:x=>x.name+' '+x.dept+' '+x.research,category:x=>x.dept});const cats=['All',...new Set(faculty.map(x=>x.dept))]
return <PageLayout title='Faculty and Campus' description='Meet sample AIUB faculty profiles and explore campus facilities.'><section className='mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24'><h1 className='text-center text-4xl lg:text-5xl'>Faculty and Campus</h1><SectionHeading eyebrow='Our People' title='Faculty Members' text='Sample faculty profiles created for this assignment.'/><div className='mb-8 max-w-md'><label htmlFor='dept' className='font-bold'>Filter by department</label><select id='dept' value={f.category} onChange={e=>f.setCategory(e.target.value)} className='mt-1 w-full rounded-xl border p-3'>{cats.map(c=><option key={c}>{c}</option>)}</select></div><FacultyGrid items={f.filtered}/><div className='mt-16'><SectionHeading eyebrow='Facilities' title='Campus Gallery' text='Library, laboratories, amphitheatre, sports ground and innovation spaces.'/><CampusGallery/></div></section></PageLayout>}
