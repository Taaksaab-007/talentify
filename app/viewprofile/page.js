import React from 'react'
import Link from 'next/link'
import Featured from '@/components/featured'

const page = () => {
  return (
    <div className='text-white'>
      <div className='flex justify-between  items-center text-white m-20 '>
        <div className=''>
            <div className='  bg-[#0a0a0a] p-8  rounded-2xl    '>
              <div className=' pl-30'>
                <div><img src="./boy.avif" alt="" className='rounded-full w-70 h-70  bg-[#4d4949]' /></div>
                <div className='  mb-7'>

                <div className='border border-white rounded-2xl w-fit py-1 ml-14 px-3   my-3'>Based in Amsterdam</div>
                <div className='font-semibold text-5xl '>Amber Stewart</div>
                </div>
                
              </div>
              
              
             <Link href={'/viewprofile'}><div><button className='w-130 py-2 bg-blue-700 font-semibold text-lg rounded-xl ml-2' >Get in Touch</button></div></Link>
       
            </div>
        </div>

        <div className='w-160'>
            <div className='w-100 text-lg text-gray-400'>Hello, I’m Amber Stewart, and I’m passionate about helping talented tech professionals find rewarding remote opportunities. With extensive of recruitment experience, I’ve developed a knack for identifying the perfect match between candidates and companies.</div>
            <div className='grid grid-cols-2 gap-2 mt-5'>  
                <div className='bg-[#0a0a0a] rounded-2xl p-4 w-70'>
                    <div className='text-2xl font-semibold mb-13'>25</div>
                    <div className='text-gray-400'>Placements made</div>
                </div>
                <div className='bg-[#0a0a0a] rounded-2xl p-4 w-70'>
                    <div className='text-2xl font-semibold mb-13'>25</div>
                    <div className='text-gray-400'>Placements made</div>
                </div>
                <div className='bg-[#0a0a0a] rounded-2xl p-4 w-70'>
                    <div className='text-2xl font-semibold mb-13'>25</div>
                    <div className='text-gray-400'>Placements made</div>
                </div>
                <div className='bg-[#0a0a0a] rounded-2xl p-4 w-70'>
                    <div className='text-2xl font-semibold mb-13'>25</div>
                    <div className='text-gray-400'>Placements made</div>
                </div>
                 </div>
        </div>
      </div>
      <Featured/>
    </div>
  )
}

export default page
