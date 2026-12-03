
import React from 'react'

import building from '../assets/img1.jpeg'
import building1 from '../assets/img2.jpeg'
import building2 from '../assets/img3.jpeg'
import building3 from '../assets/img4.jpeg'
import building4 from '../assets/img5.jpeg'
import building5 from '../assets/img6.jpeg'
import building6 from '../assets/img7.jpeg'
import building7 from '../assets/img8.jpeg'
import building8 from '../assets/img9.jpeg'

const Gallery = () => {

  return (
    <div className='bg-gray-900 pt-28 pb-16 px-4 md:px-8'>

      {/* Heading */}
      <h4 className='text-center text-white text-3xl md:text-4xl'>
        Image Gallery
      </h4>

      <hr className='w-60 mx-auto mt-2' />

      {/* Image Gallery */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 max-w-7xl mx-auto'>

        <img
          src={building}
          alt="Building 1"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building1}
          alt="Building 2"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building2}
          alt="Building 3"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building3}
          alt="Building 4"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building4}
          alt="Building 5"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building5}
          alt="Building 6"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building6}
          alt="Building 7"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building7}
          alt="Building 8"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

        <img
          src={building8}
          alt="Building 9"
          className='w-full h-64 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 transition duration-500'
        />

      </div>

    </div>
  )
}

export default Gallery
