"use client"

import { paths } from '@/app/paths'
import { House } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import React from 'react'

const GoHomeSection = () => {
  const t = useTranslations('ViewTeachingPage')
  return (
    <div className='w-full max-w-3xl mx-auto px-5 sm:px-6 font-fraunces font-bold mt-6 text-[#333] underline underline-offset-4'>
      <Link href={paths.homePage()} className='w-fit flex justify-start items-center gap-2 hover:text-[#666] transition-colors'><span><House /></span> <span className=''>{t('goHome')}</span></Link>
    </div>
  )
}

export default GoHomeSection