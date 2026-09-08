import { House } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const GoHomeSection = () => {
  return (
    <div className='w-full px-10 font-fraunces font-bold mt-4 text-[#333] underline underline-offset-4'>
      <Link href="/" className='flex justify-start items-center gap-2'><span><House /></span> <span className=''>Go Home</span></Link>
    </div>
  )
}

export default GoHomeSection