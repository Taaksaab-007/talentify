import React from 'react'
import Aboutslider from "@/components/aboutslider";
import Findingjobs from '@/components/findingjobs';
import Link from 'next/link';

const page = () => {
  return (
    <div className='text-white'>
      <div className='text-white bg-gradient-to-br from-black via-blue-900 to-blue-600 shadow-xl  pt-40  shadow-blue-400'>
             <div className='md:mx-20 mx-3 mb-10 pt-20'>
                 <div className='font-semibold md:text-6xl text-3xl md:w-150 w-60'>Cultivating professions,enhancing abilities.</div>
                 <div className='md:flex justify-between items-center m-3'>
                     <div className='md:w-80 text-gray-400'> We Connect tech professionals with remote opportunities, advancing careers and helping businesses grow.</div>
                     <div>
                        <Link href={'/roles'}> <button className='bg-blue-700 p-2 rounded-xl font-medium m-3'>Explore roles</button></Link>
                         <Link href={'hiring'}><button className='bg-gray-900 p-2 rounded-xl font-medium m-3'>Hire talent</button></Link>

                     </div>
                 </div>
     </div>
              <Aboutslider/>   
                 
           </div>
           <Findingjobs/>
    </div>
  )
}

export default page