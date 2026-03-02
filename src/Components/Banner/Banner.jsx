import React from 'react'
import './Banner.css'
import poster from  '../../assets/services-1.png'

const Banner = () => {
  return (
    <div className='banner'>
  
    <img src={poster} alt='' className='image'/>
    </div>
  )
}

export default Banner