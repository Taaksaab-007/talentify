import React from 'react'
import Link from 'next/link'

const page = () => {
    return (
        <div>
            <div>
                <div className='text-white flex justify-between items-center mx-30 mt-20  '>
                    <div className='w-140 '>

                        <div className='font-semibold text-6xl my-2'>Reach out now.</div>
                        <div className='text-xm text-gray-400'>We’re here to help, reach out and we'll get back to you.</div>
                        <div className='mt-8'>
                            <div>Or connect with us:</div>
                            <div className='hover:text-gray-500 font-semibold my-2'>X(Twitter)</div>
                            <div className='hover:text-gray-500 font-semibold my-2'>Instragram</div>
                            <div className='hover:text-gray-500 font-semibold my-2'>LinkedIn</div>
                        </div>
                    </div>
                    <div className='overflow-y-auto h-150 scroll-auto  py-10 px-20' >



                        <div className=' gap-4 '>

                            <div className='flex flex-col gap-2 my-3 ' >

                                <label htmlFor="name" className='text-gray-400'> Name</label>
                                <input type="text" className='p-3 border-1 border-white rounded-xl w-110' placeholder="Jane Smith" name="name" id="name" />
                            </div>

                            <div className='flex flex-col gap-2'>
                                <label htmlFor="email" className='text-gray-400'>Email</label>
                                <input type="email" className='p-3 border-1 border-white rounded-xl w-110' placeholder='jane@framer.com' name="email" id="email" />
                            </div>
                        </div>


                        <div className=' my-3'>


                            <div className='flex flex-col gap-2 my-3' >
                                <label htmlFor="employmenttype" className='text-gray-400'>Subject</label>
                                <select name="employmenttype" className='p-3 border-1 border-white rounded-xl w-110 ' id="employmenttype">
                                    <option className='text-black' value="select">Select...</option>
                                    <option className='text-black' value="fulltime">General inquiry</option>
                                    <option className='text-black' value="parttime">Job posting</option>
                                    <option className='text-black' value="freelancer">Candidate inquiry</option>
                                    <option className='text-black' value="Contractor">Support</option>
                                    <option className='text-black' value="other">Other</option>
                                </select>
                            </div>
                            <div className='flex flex-col gap-2 my-3'>
                                <label htmlFor="profession" className='text-gray-400'>Message</label>
                                <textarea className='bg-[#0e0d0d] border text-white border-gray-800 rounded-xl p-3 w-110' name="" id="" rows={3} cols={3} placeholder='Provide details to your inquiry...'></textarea>
                            </div>
                            <div className='flex flex-col gap-2 my-3' >
                                <label htmlFor="about" className='text-gray-400'>How did you hear about us?</label>
                                <select name="about" className='p-3 border-1 border-white rounded-xl w-110 ' id="about">
                                    <option className='text-black' value="select">Select...</option>
                                    <option className='text-black' value="fulltime">Google</option>
                                    <option className='text-black' value="parttime">Social media</option>
                                    <option className='text-black' value="freelancer">Referral</option>
                                    <option className='text-black' value="Contractor">Link</option>
                                    <option className='text-black' value="other">Other</option>
                                </select>
                            </div>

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
