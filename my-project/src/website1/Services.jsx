
import React from 'react'
import { FaCheckCircle } from "react-icons/fa"
import { FaXmark } from "react-icons/fa6"

const Services = () => {

  return (
    <div className='bg-gray-900 pt-28 pb-16 px-4 md:px-8'>

      {/* Heading */}
      <h4 className='text-center text-white text-3xl md:text-4xl'>
        Our Services
      </h4>

      <hr className='w-56 mx-auto mt-2' />

      {/* Pricing Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mt-12'>

        {/* Card One */}
        <div className='w-full bg-black p-6 md:p-8 border-2 border-white shadow-lg shadow-white hover:scale-105 transition duration-500 rounded-lg'>

          <h4 className='text-white bg-slate-600 text-2xl md:text-3xl text-center italic py-2'>
            FREE
          </h4>

          <h1 className='text-white text-3xl md:text-4xl font-serif text-center pt-6'>
            Price
          </h1>

          <h4 className='text-white text-2xl md:text-3xl text-center pt-6'>
            $ 0.00 / Month
          </h4>

          <hr className='w-full mx-auto my-6' />

          <p className='text-white text-justify pb-6 leading-7'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ab necessitatibus provident odit. Modi, consequuntur id
            eius eum impedit ab repudiandae ipsam hic iure earum
            doloremque?
          </p>

          <div className='flex justify-between items-center gap-2'>
            <span className='text-white text-lg md:text-xl'>Get Information</span>
            <FaCheckCircle className='text-green-500 size-6 shrink-0' />
          </div>

          <div className='flex justify-between items-center my-5'>
            <span className='text-white text-lg md:text-xl'>Services</span>
            <FaXmark className='text-red-500 size-6 shrink-0' />
          </div>

          <div className='flex justify-between items-center'>
            <span className='text-white text-lg md:text-xl'>Packages</span>
            <FaXmark className='text-red-500 size-6 shrink-0' />
          </div>

        </div>

        {/* Card Two */}
        <div className='w-full bg-black p-6 md:p-8 border-2 border-white shadow-lg shadow-white hover:scale-105 transition duration-500 rounded-lg'>

          <h4 className='text-white bg-purple-600 text-2xl md:text-3xl text-center italic py-2'>
            PROFESSIONAL
          </h4>

          <h1 className='text-white text-3xl md:text-4xl font-serif text-center pt-6'>
            Price
          </h1>

          <h4 className='text-white text-2xl md:text-3xl text-center pt-6'>
            $ 0.00 / Month
          </h4>

          <hr className='w-full mx-auto my-6' />

          <p className='text-white text-justify pb-6 leading-7'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ab necessitatibus provident odit. Modi, consequuntur id
            eius eum impedit ab repudiandae ipsam hic iure earum
            doloremque?
          </p>

          <div className='flex justify-between items-center gap-2'>
            <span className='text-white text-lg md:text-xl'>Get Information</span>
            <FaCheckCircle className='text-green-500 size-6 shrink-0' />
          </div>

          <div className='flex justify-between items-center my-5'>
            <span className='text-white text-lg md:text-xl'>Services</span>
            <FaCheckCircle className='text-green-500 size-6 shrink-0' />
          </div>

          <div className='flex justify-between items-center'>
            <span className='text-white text-lg md:text-xl'>Packages</span>
            <FaCheckCircle className='text-green-500 size-6 shrink-0' />
          </div>

        </div>

        {/* Card Three */}
        <div className='w-full bg-black p-6 md:p-8 border-2 border-white shadow-lg shadow-white hover:scale-105 transition duration-500 rounded-lg'>

          <h4 className='text-white bg-pink-600 text-2xl md:text-3xl text-center italic py-2'>
            ENTERPRISE
          </h4>

          <h1 className='text-white text-3xl md:text-4xl font-serif text-center pt-6'>
            Price
          </h1>

          <h4 className='text-white text-2xl md:text-3xl text-center pt-6'>
            $ 0.00 / Month
          </h4>

          <hr className='w-full mx-auto my-6' />

          <p className='text-white text-justify pb-6 leading-7'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ab necessitatibus provident odit. Modi, consequuntur id
            eius eum impedit ab repudiandae ipsam hic iure earum
            doloremque?
          </p>

          <div className='flex justify-between items-center gap-2'>
            <span className='text-white text-lg md:text-xl'>Get Information</span>
            <FaCheckCircle className='text-green-500 size-6 shrink-0' />
          </div>

          <div className='flex justify-between items-center my-5'>
            <span className='text-white text-lg md:text-xl'>Services</span>
            <FaCheckCircle className='text-green-500 size-6 shrink-0' />
          </div>

          <div className='flex justify-between items-center'>
            <span className='text-white text-lg md:text-xl'>Packages</span>
            <FaXmark className='text-red-500 size-6 shrink-0' />
          </div>

        </div>

      </div>
    </div>
  )
}

export default Services
