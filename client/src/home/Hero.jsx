import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Hero() {

  const navigate=useNavigate()
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 text-white py-4">
        <div className='w-3/5 m-3' >
        <div className='font-bold text-4xl bg-clip-text text-transparent bg-linear-to-r from-gray-700 via-white to-gray-700 ' >
        Get Connect <br /> Select And Enjoy <br /> Your blog
        </div>
        <p className='mt-4 text'>
  Unlock Your Potential: Explore, Learn, and Thrive with Our Vibrant Community of Music, Dance, Career Development, Study Guidance, Counseling, and More. Discover the latest blogs that meets your wants!
</p>
    <div
      className='font-bold cursor-pointer mx-1 w-48 py-3 px-5 my-3 bg-linear-to-r from-gray-500 to-gray-800 text-white hover:bg-white hover:text-gray-500 ounded-lg border-2 border-gray-500' onClick={()=>navigate('/blogs')}>Discover IT</div >
        </div>
        <img width={490}  src="https://cdn.pixabay.com/photo/2016/11/23/15/48/audience-1853662_1280.jpg" alt="" />
      </div>
    </>
  )
}
