import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

function Layout() {
  return (
    <div style={{height:"100%"}}>
      
      <Navbar />
      <main style={{ marginTop: 20 }}>
        <Outlet />
      </main>
     {/* <div style={{
          // position:"absolute",
          // bottom:0,
          // left:0,
          width:"100%"

        }}> */}
          {/* <Footer/> */}
          {/* </div>  */}

    </div>
  )
}

export default Layout
