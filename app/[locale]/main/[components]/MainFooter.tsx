import Link from 'next/link'
import LogoutLink from './LogoutLink'
import { paths } from '@/app/paths'
import { getTranslations } from 'next-intl/server'

const MainFooter = async () => {
  const t = await getTranslations("FooterComp")
  return (
    <footer className='bg-zinc-950 text-white px-5 py-3 w-full mt-10'>
      <div className='mx-auto flex flex-col justify-between items-center gap-5 py-3 max-w-200 mb-5'>
        <p className='text-2xl font-bold font-fraunces'>TheWisdomRoom</p>

        <div className='w-full font-manrope flex justify-around items-start gap-5 px-3'>
          <div className='flex flex-col gap-3'>
            <p className='font-bold text-lg'>{t('about')}</p>
            <div className='flex flex-col justify-between items-center gap-1'>
              <Link href={paths.main.aboutUsPage()}>{t('aboutUs')}</Link>
              <Link href={paths.homePage()}>{t('ourapi')}</Link>
              <Link href={paths.main.aboutUsPage()}>{t('mission')}</Link>
            </div>
          </div>
          <div className='flex flex-col gap-3'>
            <p className='font-bold text-lg'>{t('reachOut')}</p>
            <div className='flex flex-col justify-between items-start gap-1'>
              <Link href={paths.main.aboutUsPage()}>{t('reachUs')}</Link>
              <Link href={paths.main.askAQuestion()}>{t('askAquestion')}</Link>
              <Link href={paths.main.videos()}>{t('ourVideos')}</Link>
            </div>
          </div>
          <div className='flex flex-col gap-3'>
            <p className='font-bold text-lg'>{t('ourSiteSections')}</p>
            <div className='flex flex-col justify-between items-start gap-1'>
              <Link href={paths.main.viewTeachings()}>{t('teachings')}</Link>
              <Link href={paths.main.questions()}>{t('viewPopularQuestions')}</Link>
              <LogoutLink />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default MainFooter