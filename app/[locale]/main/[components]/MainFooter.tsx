import Link from 'next/link'
import LogoutLink from './LogoutLink'
import { paths } from '@/app/paths'
import { useTranslations } from 'next-intl'

const linkClass = 'text-gray-300 hover:text-white transition-colors w-fit'

const MainFooter = () => {
  const t = useTranslations("FooterComp")
  return (
    <footer className='bg-zinc-950 text-white px-5 py-8 sm:py-10 w-full mt-10'>
      <div className='mx-auto flex flex-col items-center gap-8 max-w-200'>
        <Link href={paths.homePage()} className='text-2xl font-bold font-fraunces'>TheWisdomRoom</Link>

        <div className='w-full font-manrope grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 px-2 sm:px-6'>
          <div className='flex flex-col gap-3'>
            <p className='font-bold text-lg'>{t('about')}</p>
            <div className='flex flex-col items-start gap-2 text-sm sm:text-base'>
              <Link href={paths.main.aboutUsPage()} className={linkClass}>{t('aboutUs')}</Link>
              <Link href={paths.homePage()} className={linkClass}>{t('ourapi')}</Link>
              <Link href={paths.main.aboutUsPage()} className={linkClass}>{t('mission')}</Link>
            </div>
          </div>
          <div className='flex flex-col gap-3'>
            <p className='font-bold text-lg'>{t('reachOut')}</p>
            <div className='flex flex-col items-start gap-2 text-sm sm:text-base'>
              <Link href={paths.main.aboutUsPage()} className={linkClass}>{t('reachUs')}</Link>
              <Link href={paths.main.askAQuestion()} className={linkClass}>{t('askAquestion')}</Link>
              <Link href={paths.main.videos()} className={linkClass}>{t('ourVideos')}</Link>
            </div>
          </div>
          <div className='flex flex-col gap-3'>
            <p className='font-bold text-lg'>{t('ourSiteSections')}</p>
            <div className='flex flex-col items-start gap-2 text-sm sm:text-base text-gray-300'>
              <Link href={paths.main.viewTeachings()} className={linkClass}>{t('teachings')}</Link>
              <Link href={paths.main.questions()} className={linkClass}>{t('viewPopularQuestions')}</Link>
              <LogoutLink />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default MainFooter
