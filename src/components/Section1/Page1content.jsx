import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className=' h-[80vh] flex justify-between gap-10 items-center px-18 py-5 '>
        <Leftcontent/>
        <Rightcontent users = {props.users}/>
    </div>
  )
}

export default Page1content