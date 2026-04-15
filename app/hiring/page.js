import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div>
      <div className='text-white   pt-24  '>
                   <div className='mx-20 mb-10 pt-20'>
                       <div className='font-semibold text-7xl w-160'>Start to work from anywhere now.</div>
                       <div className='flex justify-between items-center m-3'>
                           <div className='w-100 text-gray-400'> Work from your ideal environment while connecting with top tech companies—no compromises.</div>
                           <div>
                               <button className='bg-blue-700 p-2 rounded-xl font-medium m-3'>View open roles</button>
                               <button className='bg-gray-900 p-2 rounded-xl font-medium m-3'>join platform</button>
      
                           </div>
                       </div>
           </div>
                     
                       
                 </div>
                  <div>
                 <div className='  pt-25 text-white'>
                         <div className='text-blue-800 font-medium text-lg px-25'>TALENT</div>
                         <div className='flex justify-between items-center px-25 my-7'>
                         <div className='text-5xl font-semibold w-100  '> Search for your next employee.</div>
                             <div><input type="text" className='text-white text-start py-3 px-30 rounded-4xl bg-gray-800' placeholder='Search for roles, e.g. Framer Developer...' /></div>
                            
                         </div>
                         </div>
                         <div className='grid grid-cols-3 gap-5  mx-25 mt-10 mb-3 text-white'>
                           
                          
                           
                             
                             
                             <div className='  bg-[#0e0d0d] p-8 border-1 border-gray-700 rounded-2xl text-center  '>
                              
                                 <div><img src="./boy.avif" alt="" className='rounded-full w-20 h-20 p-1 m-auto ' /></div>
                                 
                                 
                             <div className='font-semibold text-2xl mt-4'>Jon Bell</div>
                             <div className='text-gray-400 '>Product Designer</div>
                               
                               
                              <div><button className='px-20 py-2 bg-blue-700 font-semibold text-lg rounded-xl ml-2 mt-4' >View Profile</button></div>
                        
                             </div>
                             <div className='  bg-[#0e0d0d] p-8 border-1 border-gray-700 rounded-2xl text-center  '>
                              
                                 <div><img src="./boy.avif" alt="" className='rounded-full w-20 h-20 p-1 m-auto ' /></div>
                                 
                                 
                             <div className='font-semibold text-2xl mt-4'>Jon Bell</div>
                             <div className='text-gray-400 '>Product Designer</div>
                               
                               
                              <div><button className='px-20 py-2 bg-blue-700 font-semibold text-lg rounded-xl ml-2 mt-4' >View Profile</button></div>
                        
                             </div>
                             <div className='  bg-[#0e0d0d] p-8 border-1 border-gray-700 rounded-2xl text-center  '>
                              
                                 <div><img src="./boy.avif" alt="" className='rounded-full w-20 h-20 p-1 m-auto ' /></div>
                                 
                                 
                             <div className='font-semibold text-2xl mt-4'>Jon Bell</div>
                             <div className='text-gray-400 '>Product Designer</div>
                               
                               
                              <div><button className='px-20 py-2 bg-blue-700 font-semibold text-lg rounded-xl ml-2 mt-4' >View Profile</button></div>
                        
                             </div>


                             
                            
                          
                           
                         </div>
                       </div>
                       <div>
        <div className='text-white flex justify-between items-center mx-20 mt-20 '>
            <div className='w-140 '>
                <div className='text-blue-700 my-2 text-lg'>JOIN TALENTIFY</div>
                <div className='font-semibold text-6xl my-2'>Get discovered by top tech employers.</div>
                <div className='text-xm text-gray-400'>Join our network and let companies find you for remote tech roles. Share your profile to get noticed.</div>
            </div>
            <div className='overflow-y-auto h-150 scroll-auto py-10' >
                


                <div className=' gap-4 '>
                    <div className='font-semibold text-4xl'>Company details</div>
                  <div className='flex flex-col gap-2 my-3 ' >

                  <label htmlFor="name" className='text-gray-400'>Company Name</label>
                  <input type="text" className='p-3 border-1 border-white rounded-xl w-110' placeholder="Jane Smith" name="name" id="name" />
                  </div>
                  <div className='flex flex-col gap-2 my-3  '>
                    <label htmlFor="email" className='text-gray-400'>Website</label>
                    <input type="email" className='p-3 border-1 border-white rounded-xl w-110' placeholder='https://' name="email" id="email" />
                  </div>
                  <div className='flex flex-col gap-2'>
                    <label htmlFor="email" className='text-gray-400'>Email</label>
                    <input type="email" className='p-3 border-1 border-white rounded-xl w-110' placeholder='jane@framer.com' name="email" id="email" />
                  </div>
                </div>


                <div className=' my-3'>
                    <div className='font-semibold text-4xl'>Role Models</div>
                  <div className='flex flex-col gap-2 my-3'>

                  <label htmlFor="profession" className='text-gray-400'>Job Title</label>
                  <input type="text" className='p-3 border-1 border-white rounded-xl w-110' placeholder="Framer Developer" name="profession" id="profession" />
                  </div>
                  <div className='flex flex-col gap-2 my-3' >
                    <label htmlFor="employmenttype" className='text-gray-400'>Employment Type</label>
                    <select name="employmenttype" className='p-3 border-1 border-white rounded-xl w-110 ' id="employmenttype">
                      <option className='text-black' value="select">Select...</option>
                      <option className='text-black' value="fulltime">Full-time</option>
                      <option className='text-black' value="parttime">Part-time</option>
                      <option className='text-black' value="freelancer">Freelancer</option>
                      <option className='text-black' value="Contractor">Contractor</option>
                    </select>
                  </div>
                  <div className='flex flex-col gap-2 my-3'>
                     <label htmlFor="profession" className='text-gray-400'>Job Title</label>
                  <textarea className='bg-[#0e0d0d] border text-white border-gray-800 rounded-xl p-3 w-110' name="" id="" rows={3} cols={3} placeholder='Write out the role,s details...'></textarea>
                  </div>
                </div>


                
                <div className='my-3'>
                  <input type="checkbox" name="check" id="check" />
                  <label htmlFor="check" className='mx-2 text-gray-400'>By submitting, you agree to share your email for jobs and marketing</label>

                </div>
                <div ><input className='bg-blue-700  w-full rounded-3xl  font-semibold text-lg m-auto py-2' type="submit" value="submit" /></div>
            </div>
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
