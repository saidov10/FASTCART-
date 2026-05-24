import React from 'react'
import { SendHorizontal} from 'lucide-react'
import inst from '../../assets/icon-instagram (1).png'
import facebook from '../../assets/Icon-Facebook (1).png'
import twitter from '../../assets/Icon-Twitter (1).png'
import linkedin from '../../assets/Icon-Linkedin (1).png'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="w-full bg-black text-white pt-20 pb-6 font-sans select-none border-t border-neutral-900">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* ГЛАВНАЯ СЕТКА КОЛОНОК */}
        {/* На мобилках: в столбик с отступами, На ПК: в один ряд с равномерным распределением */}
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-between gap-10 lg:gap-6 mb-16">
          
          {/* КОЛОНКА 1: EXCLUSIVE */}
          <div className="flex flex-col max-w-[250px]">
            <h2 className="text-2xl font-bold tracking-wide mb-6">Exclusive</h2>
            <h3 className="text-xl font-medium mb-4">{t('footer.subscribe')}</h3>
            <p className="text-neutral-300 text-sm font-normal mb-4">
              {t('footer.getDiscount')}
            </p>
            {/* Поле ввода почты */}
            <div className="relative w-full max-w-[217px]">
              <input 
                type="email" 
                placeholder={t('footer.emailPlaceholder')}
                className="w-full bg-black text-sm text-neutral-400 placeholder-neutral-600 border-[1.5px] border-white rounded-[4px] py-3 pl-4 pr-12 focus:outline-none focus:border-neutral-400 transition-colors"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-neutral-300 active:scale-90 transition-all">
                <SendHorizontal size={20} />
              </button>
            </div>
          </div>

          {/* КОЛОНКА 2: SUPPORT */}
          <div className="flex flex-col max-w-[250px]">
            <h3 className="text-xl font-medium mb-6">{t('footer.support')}</h3>
            <p className="text-neutral-100 text-sm font-normal mb-4 leading-relaxed max-w-[200px]">
              {t('footer.address')}
            </p>
            <a href="mailto:exclusive@gmail.com" className="text-neutral-100 text-sm font-normal mb-4 hover:underline transition-all">
              exclusive@gmail.com
            </a>
            <a href="tel:+88015888889999" className="text-neutral-100 text-sm font-normal hover:underline transition-all">
              +88015-88888-9999
            </a>
          </div>

          {/* КОЛОНКА 3: ACCOUNT */}
          <div className="flex flex-col">
            <h3 className="text-xl font-medium mb-6">{t('footer.account')}</h3>
            <ul className="flex flex-col gap-4 text-neutral-100 text-sm font-normal">
              <li><a href="#" className="hover:underline transition-all">{t('nav.myAccount')}</a></li>
              <li><a href="#" className="hover:underline transition-all">{t('nav.cart')}</a></li>
              <li><a href="#" className="hover:underline transition-all">{t('nav.wishlist')}</a></li>
              <li><a href="#" className="hover:underline transition-all">{t('nav.home')}</a></li>
            </ul>
          </div>

          {/* КОЛОНКА 4: QUICK LINK */}
          <div className="flex flex-col">
            <h3 className="text-xl font-medium mb-6">{t('footer.quickLink')}</h3>
            <ul className="flex flex-col gap-4 text-neutral-100 text-sm font-normal">
              <li><a href="#" className="hover:underline transition-all">{t('footer.privacyPolicy')}</a></li>
              <li><a href="#" className="hover:underline transition-all">{t('footer.termsOfUse')}</a></li>
              <li><a href="#" className="hover:underline transition-all">{t('footer.faq')}</a></li>
              <li><a href="#" className="hover:underline transition-all">{t('nav.contact')}</a></li>
            </ul>
          </div>

          {/* КОЛОНКА 5: SOCIAL */}
          <div className="flex flex-col">
            <h3 className="text-xl font-medium mb-6">{t('footer.social')}</h3>
            {/* Ряд иконок соцсетей */}
            <div className="flex items-center gap-6 text-white">
              <a href="#" className="hover:text-neutral-400 active:scale-95 transition-all">
                <img src={facebook} alt="facebook" />
              </a>
              <a href="#" className="hover:text-neutral-400 active:scale-95 transition-all">
                <img src={twitter} alt="twitter" />
              </a>
              <a href="https://www.instagram.com/cristiano/" className="hover:text-neutral-400 active:scale-95 transition-all">
                <img src={inst} alt="instagram" />
              </a>
              <a href="#" className="hover:text-neutral-400 active:scale-95 transition-all">
                <img src={linkedin} alt="linkedin" />
              </a>
            </div>
          </div>

        </div>

        {/* НИЖНЯЯ СТРОКА С КОПИРАЙТОМ */}
        <div className="w-full border-t border-neutral-900 pt-6 text-center">
          <p className="text-neutral-700 text-sm font-normal tracking-wide">
            &copy; {t('footer.copyright')}
          </p>
        </div>

      </div>
    </footer>
  )
}