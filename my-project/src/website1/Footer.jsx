
import React from 'react'

import building from '../assets/img1.jpeg'
import building1 from '../assets/img2.jpeg'
import building2 from '../assets/img3.jpeg'
import building6 from '../assets/img7.jpeg'

const Footer = () => {

  return (
    <div className='bg-gray-900 px-5 md:px-8 pt-12'>

      {/* Footer Main Section */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto pb-12'>

        {/* Company Information */}
        <div className='w-full'>

          <h1 className='text-blue-400 italic text-3xl md:text-4xl lg:text-5xl font-bold'>
            IMAN SHAHID TECHNICAL
          </h1>

          <p className='text-white text-justify pt-4 leading-7'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Deserunt provident vel perspiciatis aut assumenda nisi eaque
            fuga enim blanditiis illum optio beatae expedita laboriosam,
            porro nesciunt natus corporis cum asperiores hic magnam ad
            consequuntur. Sed, distinctio magnam! Quas quibusdam enim
            earum eius porro quo? Cum, officia! Aspernatur possimus
            itaque deleniti?
          </p>

        </div>

        {/* Projects */}
        <div>

          <h1 className='text-blue-400 italic text-3xl md:text-4xl font-bold'>
            PROJECTS
          </h1>

          <ul className='list-disc text-white text-lg md:text-xl italic ml-8 mt-5 space-y-3'>

            <li>Software Development</li>
            <li>Web Development</li>
            <li>Software Company</li>
            <li>Shopping Mall</li>
            <li>7 Star Hotels</li>

          </ul>

        </div>

        {/* Gallery Images */}
        <div>

          <h1 className='text-blue-400 italic text-3xl md:text-4xl font-bold mb-5'>
            GALLERY
          </h1>

          <div className='grid grid-cols-2 gap-3'>

            <img
              src={building}
              alt='Building 1'
              className='w-full h-32 sm:h-40 object-cover border-2 border-white rounded-md hover:scale-105 transition duration-500'
            />

            <img
              src={building1}
              alt='Building 2'
              className='w-full h-32 sm:h-40 object-cover border-2 border-white rounded-md hover:scale-105 transition duration-500'
            />

            <img
              src={building2}
              alt='Building 3'
              className='w-full h-32 sm:h-40 object-cover border-2 border-white rounded-md hover:scale-105 transition duration-500'
            />

            <img
              src={building6}
              alt='Building 4'
              className='w-full h-32 sm:h-40 object-cover border-2 border-white rounded-md hover:scale-105 transition duration-500'
            />

          </div>

        </div>

      </div>

      {/* Copyright */}
      <div className='border-t border-gray-600 pt-5 pb-6'>

        <p className='text-white italic text-center text-sm md:text-lg tracking-wider'>

          Copyright 2026 All Rights Reserved.
          Design By {' '}

          <span className='text-blue-400 italic underline font-bold'>
            Iman Shahid
          </span>

        </p>

      </div>

    </div>
  )
}

export default Footer
