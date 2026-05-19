import React from 'react'
import RightCard from './RightCard'

const Rightcontent = (props) => {
  return (
    <div  id ="right" className='h-full w-2/3 p-6 flex flex-nowrap gap-3 overflow-x-auto'>
      {props.users.map(function(elem,idx){
        return <RightCard key = {idx} id = {idx} img={elem.img}  color ={elem.color} tag ={elem.tag} />
      })}
    </div>
  )
}

export default Rightcontent