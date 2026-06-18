import React from 'react'
import '../css/components-css/Circle.css'

interface CircleProps{
    color: string;
    icon: string;
}

const Circle = ({color, icon}: CircleProps) => {
  return (
    <div className='circle' style={{backgroundColor: color}}>
        <img src={icon}/>
    </div>
  )
}

export default Circle