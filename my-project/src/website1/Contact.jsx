



import React from 'react'

const Contact = () => {
  return (
    <div className='bg-gray-700 pt-28 pb-20 px-4 md:px-8'>

      <h4 className='text-center text-white text-3xl md:text-4xl'>
        Contact Us
      </h4>

      <hr className='w-40 md:w-52 mx-auto mt-2' />

      <div className='grid grid-cols-1 lg:grid-cols-12 w-full max-w-7xl mx-auto pt-10'>

        {/* Left Side */}
        <div className='lg:col-span-5 bg-black px-6 md:px-8 py-10 flex flex-col justify-center'>

          <h1 className='text-yellow-400 text-2xl md:text-3xl font-serif'>
            CONTACT US FORM
          </h1>

          <p className='text-white text-justify pt-4 leading-7'>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Corporis cumque porro dignissimos dolorum, veniam quasi
            obcaecati similique enim, dolor itaque quo molestiae aut,
            beatae perferendis omnis illo possimus consequuntur impedit
            nostrum labore quos quia nisi! Commodi quaerat magnam maxime
            distinctio fugiat, aspernatur recusandae error inventore,
            dolore asperiores atque. Architecto, exercitationem labore
            enim a, laudantium deleniti aliquam fugit deserunt accusamus
            odio rerum ullam magnam temporibus culpa.
          </p>

        </div>

        {/* Right Side Form */}
        <form className='lg:col-span-7 bg-white p-6 md:p-8'>

          {/* Name */}
          <label htmlFor='name' className='italic text-lg md:text-xl'>
            Your Name:
          </label>

          <input
            type='text'
            name='name'
            id='name'
            placeholder='Enter Your Name'
            className='border-2 outline-none w-full mt-2 mb-6 p-2 rounded-md focus:border-blue-500'
          />

          {/* Email */}
          <label htmlFor='email' className='italic text-lg md:text-xl'>
            Your Email:
          </label>

          <input
            type='email'
            name='email'
            id='email'
            placeholder='Enter Your Email'
            className='border-2 outline-none w-full mt-2 mb-6 p-2 rounded-md focus:border-blue-500'
          />

          {/* Message */}
          <label htmlFor='message' className='italic text-lg md:text-xl'>
            Message:
          </label>

          <textarea
            name='message'
            id='message'
            rows='7'
            placeholder='Write Your Message...'
            className='border-2 outline-none w-full mt-2 mb-6 p-2 rounded-md focus:border-blue-500 resize-y'
          ></textarea>

          {/* Submit Button */}
          <input
            type='submit'
            value='Submit'
            className='py-2 px-8 bg-gray-500 hover:bg-blue-600 hover:text-white border-2 border-black rounded-md font-bold text-lg cursor-pointer transition'
          />

        </form>

      </div>

    </div>
  )
}

export default Contact
