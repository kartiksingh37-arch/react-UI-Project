import React from "react";
import RigthCardContent from "./RigthCardContent";

const RightCard = (props) => {
  return (
    <div className="bg-amber-100 h-full w-60 overflow-hidden relative rounded-3xl shrink-0">
         <img className="h-full w-full object-cover" src={props.img} alt="hlo" />
         <RigthCardContent tag ={props.tag} id={props.id} color ={props.color}/>
    </div>
  );
};

export default RightCard;
