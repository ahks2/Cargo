import React from 'react'
import heroSectionImage from "./Cargo Hero Section.webp"
import "./hero section.css"


const Hero_section = () => {
  return (
    <div className='hero-section'>
        <img src={heroSectionImage}/>
    </div>
  )
}

export default Hero_section