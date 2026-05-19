import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const  App = () => {
  const users = [
    {
      img : 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D',
      intro : '',
      color:'blue',
      tag : 'Satisfied'
    },
    {
      img : 'https://static.vecteezy.com/system/resources/thumbnails/051/448/432/small_2x/business-man-working-on-laptop-standing-in-modern-office-late-at-night-empty-space-for-text-photo.jpg',
      intro : '',
       color:'green',
      tag : 'Underserved'
    },
    {
      img : 'https://images.unsplash.com/photo-1579389083395-4507e98b5e67?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzfGVufDB8fDB8fHww',
      intro : '',
       color:'grey',
      tag : 'Underbanked'
    },
    {
      img : 'https://media.istockphoto.com/id/2225031969/photo/portrait-smile-and-confident-business-woman-in-corporate-office-for-ambition-finance-or.webp?a=1&b=1&s=612x612&w=0&k=20&c=6cx7OTGdgu_Uz8Qx27E-_IsqV1htETr4zg8Do2A4TI0=',
      intro : '',
       color:'black',
      tag : 'Satisfied'
    }

  ]
  return (
    <div className='parent'>
         <Section1 users ={users}/>
         <Section2/>
    </div>
  )
}

export default  App