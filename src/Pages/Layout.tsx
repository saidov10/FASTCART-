import { Outlet } from 'react-router-dom'
import Footer from '../components/ui/Footer'
import Header from '../components/ui/Header'

export default function Layout() {
  return (
    <>

    
    <Header />
    <main  className='pt-20'>
    <Outlet/> 
    </main>
    
    <Footer/>
     

    </>
  )
}
