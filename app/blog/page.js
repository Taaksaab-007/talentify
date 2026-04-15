import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div>
      <div className='text-white   pt-24  '>
                   <div className='mx-20 mb-10 pt-20'>
                       <div className='font-semibold text-7xl w-170'>Insights, trends, and career tips in tech.</div>
                       <div className='flex justify-between items-center m-3'>
                           <div className='w-110 text-gray-400'> Stay updated with the latest news, industry trends, and expert advice to help you navigate the world of remote tech careers.</div>
                           <div>
                               <button className='bg-blue-700 p-2 rounded-xl font-medium m-3'>View blog</button>
                               
      
                           </div>
                       </div>
           </div>
                     
                       
                 </div>

                 <div className='grid grid-cols-3  text-white  ml-20  mt-30  '>
                    <div className='hover:invert-25 my-4'>
                        <div><img className='w-100 h-70 rounded-2xl' src="./blogimage.avif" alt="" /></div>
                        <div className='font-semibold text-3xl w-100 my-4'>Top 10 remote tech skills employeers are looking for in 2025.</div>
                        <div className='text-gray-400'>JAN 13,2025</div>
                    </div>
                    <div className='hover:invert-25 my-4'>
                        <div><img className='w-100 h-70 rounded-2xl' src="./blogimage.avif" alt="" /></div>
                        <div className='font-semibold text-3xl w-100 my-4'>Top 10 remote tech skills employeers are looking for in 2025.</div>
                        <div className='text-gray-400'>JAN 13,2025</div>
                    </div>
                    <div className='hover:invert-25 my-4'>
                        <div><img className='w-100 h-70 rounded-2xl' src="./blogimage.avif" alt="" /></div>
                        <div className='font-semibold text-3xl w-100 my-4'>Top 10 remote tech skills employeers are looking for in 2025.</div>
                        <div className='text-gray-400'>JAN 13,2025</div>
                    </div>
                    <div className='hover:invert-25 my-4'>
                        <div><img className='w-100 h-70 rounded-2xl' src="./blogimage.avif" alt="" /></div>
                        <div className='font-semibold text-3xl w-100 my-4'>Top 10 remote tech skills employeers are looking for in 2025.</div>
                        <div className='text-gray-400'>JAN 13,2025</div>
                    </div>
                    <div className='hover:invert-25 my-4'>
                        <div><img className='w-100 h-70 rounded-2xl' src="./blogimage.avif" alt="" /></div>
                        <div className='font-semibold text-3xl w-100 my-4'>Top 10 remote tech skills employeers are looking for in 2025.</div>
                        <div className='text-gray-400'>JAN 13,2025</div>
                    </div>
                    <div className='hover:invert-25 my-4'>
                        <div><img className='w-100 h-70 rounded-2xl' src="./blogimage.avif" alt="" /></div>
                        <div className='font-semibold text-3xl w-100 my-4'>Top 10 remote tech skills employeers are looking for in 2025.</div>
                        <div className='text-gray-400'>JAN 13,2025</div>
                    </div>
                   
                   
                    
                 </div>
                  <div className='bg-gradient-to-br from-black via-blue-900 to-blue-600 mt-40 text-white '>
        <div className='flex justify-between items-center p-7 '>
          <div>
            <div className='text-gray-400 text-lg p-6'>Recruitment agency's Framer website template.</div>
            <div className='font-semibold text-9xl p-4 '>talentify</div>
          </div>
          <div className='grid grid-cols-3 gap-2 '>
            <Link href={"/"} className='font-semibold text-[15px] hover:text-gray-600'>about</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Contact</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>X(Twitter)</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Roles</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Blog</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Instagram</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Hiring</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Terms</Link>
            <Link href={'/about'} className='font-semibold text-[15px] hover:text-gray-600'>Linkedin</Link>
             </div>
        </div>
        <div className='text-gray-400 text-center p-6'>A template by <span className='text-white'>browser.supply.</span> Built in <span className='text-white'>Framer.</span></div>
      </div>
    </div>
  )
}

export default page
