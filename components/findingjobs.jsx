import Link from 'next/link'
import React from 'react'
import Featured from './featured'

const findingjobs = () => {
  return (
    <div>
      <div className='text-white md:flex justify-center items-center gap-15 mt-25 m-4'>
        <div>
          <div className='font-medium text-lg text-blue-600 p-3'>FINDING JOBS</div>
          <div className='font-bold md:text-5xl text-3xl md:w-130 p-2'>Collaborate with Leading Companies</div>
          <div className='font-medium text-[15px] text-gray-500 md:w-80 p-2'>You don't need connections to work with top brands - just the right paltform.</div>
          <Link href={'/roles'}><button className='p-3 bg-blue-800 font-medium text-[15px] rounded-xl m-2'>View open roles</button></Link>
        </div>
        <div><img src="./computerboy.avif" className='w-120 rounded-lg' alt="" /></div>
      </div>


      <div className='text-white md:flex justify-center items-center  m-auto gap-15 mt-30 md:m-4'>
        <div>
          <div className='font-medium text-lg text-blue-600 p-3'>HIRING TALENT</div>
          <div className='font-bold md:text-5xl text-3xl md:w-130 p-2'>Select from the Best of the Pool.</div>
          <div className='font-medium text-[15px] text-gray-500 md:w-88 p-2'>We know finding the right hire is tough. That’s why we only approve top talent on our platform.</div>
          <Link href={'/hiring'}><button className='p-3 bg-blue-800 font-medium text-[15px] rounded-xl m-2'>Start hiring</button></Link>
        </div>
        <div><img src="./computergirl.avif" className='w-120 rounded-lg' alt="" /></div>
      </div>
      <div>
<div className='m-auto  text-center mt-10'>
        <div className='text-blue-800 font-medium text-lg'>Testimonials</div>
        <div className='md:text-5xl text-3xl font-semibold md:w-100 m-auto'> Securing talent's dream roles.</div>
        <div className='md:w-100 m-auto text-gray-500'>Hear from professionals who’ve found their perfect role through us. Their success is our motivation.</div>
        </div>
        <div className='grid md:grid-cols-2 grid-rows-1 gap-5  md:mx-40 mr-5 mt-20'>
          <div className='  bg-[#0a0a0a] p-5 border-2 border-gray-700 rounded-2xl   '>
            <div className='md:flex justify-start items-center gap-5 m-auto w-full'>
              <div><img src="./boy.avif" className='w-10 h-10 rounded-[100%]' alt="" /></div>
              <div>
                <div className='font-semibold text-lg'>Jon Bell</div>
                <div>Data Scientist</div>
              </div>
            </div>
            <div className='w-80 my-5 text-[16px]'> The team at Talentify understood my career goals and helped me secure a fantastic role.</div>
            <div className='flex justify-between items-center'>
              <div className='font-semibold text-2xl'>Code Solutions</div>
              <div>
                <div className='text-4xl font-bold'>9/10</div>
                <div className='text-gray-500'>Job Satisfaction</div>
              </div>
            </div>
          </div>
          <div className='  bg-[#0a0a0a] p-5 border-2 border-gray-700 rounded-2xl   '>
            <div className='flex justify-start items-center gap-5'>
              <div><img src="./boy.avif" className='w-10 h-10 rounded-[100%]' alt="" /></div>
              <div>
                <div className='font-semibold text-lg'>Jon Bell</div>
                <div>Data Scientist</div>
              </div>
            </div>
            <div className='w-80 my-5 text-[16px]'> The team at Talentify understood my career goals and helped me secure a fantastic role.</div>
            <div className='flex justify-between items-center'>
              <div className='font-semibold text-2xl'>Code Solutions</div>
              <div>
                <div className='text-4xl font-bold'>9/10</div>
                <div className='text-gray-500'>Job Satisfaction</div>
              </div>
            </div>
          </div>
          <div className='  bg-[#0a0a0a] p-5 border-2 border-gray-700 rounded-2xl   '>
            <div className='flex justify-start items-center gap-5'>
              <div><img src="./boy.avif" className='w-10 h-10 rounded-[100%]' alt="" /></div>
              <div>
                <div className='font-semibold text-lg'>Jon Bell</div>
                <div>Data Scientist</div>
              </div>
            </div>
            <div className='w-80 my-5 text-[16px]'> The team at Talentify understood my career goals and helped me secure a fantastic role.</div>
            <div className='flex justify-between items-center'>
              <div className='font-semibold text-2xl'>Code Solutions</div>
              <div>
                <div className='text-4xl font-bold'>9/10</div>
                <div className='text-gray-500'>Job Satisfaction</div>
              </div>
            </div>
          </div>
            <div className='  bg-[#0a0a0a] p-5 border-2 border-gray-700 rounded-2xl   '>
              <div className='flex justify-start items-center gap-5'>
                <div><img src="./boy.avif" className='w-10 h-10 rounded-[100%]' alt="" /></div>
                <div>
                  <div className='font-semibold text-lg'>Jon Bell</div>
                  <div>Data Scientist</div>
                </div>
              </div>
              <div className='w-80 my-5 text-[16px]'> The team at Talentify understood my career goals and helped me secure a fantastic role.</div>
              <div className='flex justify-between items-center'>
                <div className='font-semibold text-2xl'>Code Solutions</div>
                <div>
                  <div className='text-4xl font-bold'>9/10</div>
                  <div className='text-gray-500'>Job Satisfaction</div>
                </div>
              </div>
            </div>
         
          
        </div>
      </div>


{/* sv */}
      <Featured/>
    </div>
  )
}

export default findingjobs
