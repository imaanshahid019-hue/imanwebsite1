
import React from 'react'

import CEO from '../assets/Elon Musk Twitter CEO.jpeg'
import VCEO from '../assets/VCEO.jpeg'
import Manager from '../assets/Managing Director.jpeg'

const Team = () => {

  return (
    <div className='bg-gray-900 pt-28 pb-16 px-4 md:px-8'>

      {/* Heading */}
      <h4 className='text-center text-white text-3xl md:text-4xl'>
        Our Team
      </h4>

      <hr className='w-44 mx-auto mt-2' />

      {/* Team Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mt-12'>

        {/* CEO */}
        <div className='border-4 border-double border-white hover:border-dotted w-full transition duration-500 hover:scale-105 rounded-lg overflow-hidden shadow-lg shadow-white'>

          <img
            src={CEO}
            alt='CEO'
            className='w-full h-72 md:h-80 object-cover'
          />

          <div className='text-center my-6 px-3'>

            <p className='text-purple-500 font-serif font-bold text-2xl md:text-3xl'>
              Elon Musk
            </p>

            <p className='text-white py-3 font-medium'>
              CEO & Founder
            </p>

            <p className='text-red-500 font-medium'>
              Web Developer & Programmer
            </p>

          </div>
        </div>

        {/* VCEO */}
        <div className='border-4 border-double border-white hover:border-dotted w-full transition duration-500 hover:scale-105 rounded-lg overflow-hidden shadow-lg shadow-white'>

          <img
            src={VCEO}
            alt='VCEO'
            className='w-full h-72 md:h-80 object-cover'
          />

          <div className='text-center my-6 px-3'>

            <p className='text-purple-500 font-serif font-bold text-2xl md:text-3xl'>
              Hira Virk
            </p>

            <p className='text-white py-3 font-medium'>
              VCEO & Planner
            </p>

            <p className='text-red-500 font-medium'>
              IT Expert
            </p>

          </div>
        </div>

        {/* Managing Director */}
        <div className='border-4 border-double border-white hover:border-dotted w-full transition duration-500 hover:scale-105 rounded-lg overflow-hidden shadow-lg shadow-white'>

          <img
            src={Manager}
            alt='Managing Director'
            className='w-full h-72 md:h-80 object-cover'
          />

          <div className='text-center my-6 px-3'>

            <p className='text-purple-500 font-serif font-bold text-2xl md:text-3xl'>
              Marukh Jutt
            </p>

            <p className='text-white py-3 font-medium'>
              Managing Director
            </p>

            <p className='text-red-500 font-medium'>
              Web Designer
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Team
