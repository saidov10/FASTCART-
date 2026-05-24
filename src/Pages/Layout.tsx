import React from 'react'
import Footer from '../components/ui/Footer'
import Header from '../components/ui/Header'
import { Outlet } from 'react-router-dom'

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
