import React from 'react'
import Navbar from './Navbar'
import Page1content from './Page1content'
const Section1 = (props) => {
  return (
    <div className='bg-white-100 h-screen w-full '>
        <Navbar/>
        <Page1content users ={props.users}/>
    </div>
  )
}

export default Section1