"use client"

import { paths } from '@/app/paths'
import { House } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import React from 'react'

const GoHomeSection = () => {
  const t = useTranslations('ViewTeachingPage')
  return (
    <div className='w-full px-10 font-fraunces font-bold mt-4 text-[#333] underline underline-offset-4'>
      <Link href={paths.homePage()} className='flex justify-start items-center gap-2'><span><House /></span> <span className=''>{t('goHome')}</span></Link>
    </div>
  )
}

export default GoHomeSection