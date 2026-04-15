import React from 'react'
import Slider2 from "@/components/slider2";
import Featured from './featured';
import Link from 'next/link';

const process = () => {
  return (
    <div>
      <div className='text-white mt-40 md:p-10'>
        <div className='mx-16'>
        <div className='text-blue-600'>PROCESS</div>
        <div className='font-semibold md:text-6xl text-3xl md:w-170 '>Your path to the perfect remote tech job. </div>
        <div className='md:flex justify-between items-center'>
            <div className='text-gray-400 md:w-100 text-sm'>Discover top remote tech opportunities and land your next role with ease,through out streamlined process.</div>
            <Link href={'/roles'}><button className='bg-blue-700 p-3 rounded-xl font-semibold text-lg'>View open roles</button></Link>
        </div>
        </div>
        <Slider2/>
        <div className='text-white m-15'>
              <div className='text-blue-600 text-lg font-semibold'>Recruiting</div>
              <div className='text-5xl font-semibold mt-3'>Select from the best.</div>
              <div className='md:flex justify-between items-center mt-4'>
                <div className='text-gray-400 md:w-125 font-semibold '>We know finding the right hire is challenging, which is why we approve only highly skilled professionals on our platform.</div>
                <Link href={'/hiring'}><button className='bg-blue-700 p-2 rounded-xl text-lg font-semibold'>Hire now</button></Link>
              </div>
              <div className='md:flex justify-between items-center mt-10 '>
                <div>
                  <div className='font-bold text-3xl md:p-7 py-7'>Role posting.</div>
                  
                  <div className='bg-gray-500 p-[1px]'></div>
                  <div className='font-bold text-3xl md:p-7 py-7'>pre-screening interviews.</div>
                  <div className='bg-gray-500 p-[1px]'></div>
                  <div className='font-bold text-3xl md:p-7 py-7'>Onboardingsupport.</div>
                  <div className='bg-gray-500 p-[1px]'></div>
                  <div className='font-bold text-3xl md:p-7 py-7'>Diversity recruitment.</div>
                  
                </div>
                <div><img src="./laptop.avif" alt="njbh" className='md:w-150 w-150 h-170 rounded-xl' /></div>
              </div>
            </div>
            <Featured/>
      </div>
    </div>
  )
}

export default process
