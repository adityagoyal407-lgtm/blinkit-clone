import React from 'react'
import Header from '../Component/Header'
import { Outlet } from 'react-router'
import Footer from '../Component/Footer'
import MobileFooterBanner from '../Component/MobileFooterBanner'

export default function Mainlayout() {
  return (
  <>
  <Header/>
  <Outlet/>
  <MobileFooterBanner/>
  <Footer/>
  </>
  )
}
