import { getTranslations } from 'next-intl/server'
import React from 'react'

const NoContentText = async () => {
  const t = await getTranslations("ViewTeachingPage")
  return (
    <div className='w-full py-7 my-3 text-[#444] font-bold flex justify-center items-center h-full'>{t("itemDoesNotExist")}</div>
  )
}

export default NoContentText