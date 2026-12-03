




import React from 'react'
import company from '../assets/img1.jpeg'

const About = () => {
  return (
    <div className='bg-gray-900 p-4 md:p-8 pt-28 pb-16'>

      {/* Heading */}
      <h4 className='text-center text-white text-3xl md:text-4xl'>
        About Us
      </h4>

      <hr className='w-44 mx-auto mt-2' />

      {/* Content */}
      <div className='flex flex-col lg:flex-row gap-8 items-center max-w-7xl mx-auto mt-10'>

        {/* Image */}
        <div className='w-full lg:w-1/2'>
          <img
            src={company}
            alt="Our Company"
            className='border-2 border-dotted border-white w-full h-64 sm:h-80 lg:h-[400px] object-cover rounded-md'
          />
        </div>

        {/* Paragraph */}
        <div className='w-full lg:w-1/2'>
          <p className='text-white font-serif text-sm sm:text-base md:text-lg text-justify leading-7'>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Ad, iure dolore odio ducimus beatae repellat optio esse enim,
            et repudiandae ex at nihil sunt a labore reprehenderit quia
            quo consectetur, molestias accusantium veniam voluptatibus
            temporibus neque! Natus cupiditate quidem voluptatibus magnam
            consectetur. Doloribus totam earum magnam officiis aut dicta,
            aspernatur voluptatibus temporibus eveniet? Debitis non
            reprehenderit exercitationem quidem qui velit praesentium
            libero asperiores nulla enim repudiandae ut animi, consequatur
            quaerat expedita sequi blanditiis nisi natus minus ipsa cumque.
            Nam, mollitia tempora eum officiis corrupti reiciendis
            exercitationem fugit quos perspiciatis amet harum, quae omnis
            laudantium consectetur rem tempore nihil, ex consequuntur.
          </p>
        </div>

      </div>
    </div>
  )
}

export default About
