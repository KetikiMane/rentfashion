import React from 'react'
import './Home.css';

function Home() {
  return (
    <div className='headline'>
     <h1>Casual Wear</h1>
       
       <div className='dressImg'>

       <div className='card'>

      <img src='https://images.unsplash.com/photo-1687825496176-1f881ebb6697?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTF8fGNhc3VhbCUyMHdlYXIlMjBzbWFsbCUyMGluJTIwc2l6ZSUyMGZvciUyMGdpcmxzfGVufDB8fDB8fHww'/>
      <p className="imgText">Everyday Wear</p>
      </div>

      <div className='card'>
      <img src='https://images.unsplash.com/photo-1552738352-a077028e482c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIyfHxjYXN1YWwlMjB3ZWFyJTIwc21hbGwlMjBpbiUyMHNpemUlMjBmb3IlMjBnaXJsc3xlbnwwfHwwfHx8MA%3D%3D'/>
       <p className="imgText">Winter Wear</p>
       </div>

       <div className='card'>
      <img src='https://images.unsplash.com/photo-1667829705955-279308e7fc12?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fGNhc3VhbCUyMHdlYXIlMjBzbWFsbCUyMGluJTIwc2l6ZSUyMGZvciUyMGdpcmxzfGVufDB8fDB8fHww'/>
       <p className="imgText">Daily Wear</p>
       </div>
       
      <div className='card'>
      <img src='https://images.unsplash.com/photo-1564839056816-1166a56891a0?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNhc3VhbCUyMHdlYXIlMjBzbWFsbCUyMGluJTIwc2l6ZSUyMGZvciUyMGdpcmxzfGVufDB8fDB8fHww'/>
      <p className="imgText">Vacation Wear</p>
      </div> 

       </div>
      </div>

  )
};

export default Home

