import PageLayout from '../components/layout/PageLayout'
import Button from '../components/ui/Button'
export default function NotFound(){return <PageLayout title='Page Not Found' description='The requested page could not be found.'><section className='mx-auto max-w-3xl px-4 py-24 text-center'><p className='text-7xl font-extrabold text-secondary'>404</p><h1 className='mt-4 text-4xl'>Page Not Found</h1><p className='mt-4'>The page you are looking for does not exist or has moved.</p><div className='mt-8'><Button to='/'>Return Home</Button></div></section></PageLayout>}
