import React from 'react'
import Slider from "@/components/slider";
import Link from 'next/link';

const your = () => {
  return (
    <div>
      
      <div className='text-white bg-gradient-to-br w-full from-black via-blue-900 to-blue-600 shadow-xl  shadow-blue-400 '>
        <div className='mx-10 mb-10 pt-20 '>
            <div className='font-bold md:text-6xl text-4xl md:w-150'>Your Gateway to remote tech careers.</div>
            <div className='md:flex justify-between items-center m-3'>
                <div className='w-80 text-gray-400 font-medium'>Connect with top companies and explore roles suited to your skills and career goals.</div>
                <div>
                    <Link href={'/roles'}><button className='bg-blue-700 p-2 rounded-xl font-medium m-3'>Explore roles</button></Link>
                    <Link href={'/hiring'}><button className='bg-gray-900 p-2 rounded-xl font-medium m-3'>Hire talent</button></Link>
                </div>
            </div>
</div>  
            <Slider/>

            
            
      </div>
    </div>
  )
}

export default your
