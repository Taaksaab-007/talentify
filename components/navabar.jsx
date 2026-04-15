import React from 'react'
import Link from 'next/link'

const navabar = () => {
  return (
    <div className='fixed md:top-0 top-3 left-0 w-full z-50  text-white  '>
     <div className='flex justify-between items-center m-5 text-white  '>
        <Link href={"/"}><div className='font-medium text-xl'>talentify</div></Link>
        <div> 
            <ul className='md:flex justify-center items-center gap-5 hidden '>
                <Link href={"/about"}><li className='hover:text-gray-300 font-semibold'>About</li></Link>
                <Link href={"/roles"}><li className='hover:text-gray-300 font-semibold'>Roles</li></Link>
                <Link href={"/hiring"}><li className='hover:text-gray-300 font-semibold'>Hiring</li></Link>
                <Link href={"/blog"}><li className='hover:text-gray-300 font-semibold'>Blog</li></Link>
                <Link href={"/contact"}><li className='hover:text-gray-300 font-semibold'>Contact</li></Link>
                
                
                
                
            </ul>
        </div>
        <div><button className='bg-gray-700 p-3 rounded-xl'>Grab template</button></div>

     </div>
    </div>
  )
}

export default navabar
