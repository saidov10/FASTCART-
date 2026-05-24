import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, Menu } from 'lucide-react';
import logo from '../../assets/Group 1116606595 (1).png';
import { NavLink, useNavigate } from 'react-router-dom';
import { ModeToggle } from './mode-toggle';
import { I18nButton } from './i18nButton';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "./sheet";
import UserDropdown from './UserDropdown';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // Состояние для количества товаров в корзине
  const [cartCount, setCartCount] = useState<number>(0);

  // Функция подсчета элементов в localStorage
  const updateCartCount = () => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      const currentCart: any[] = JSON.parse(savedCart);
      
      // ВАРИАНТ А: Считать количество уникальных позиций
      // setCartCount(currentCart.length);
      
      // ВАРИАНТ Б: Считать общую сумму всех штук товаров (quantity)
      const totalItems = currentCart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setCartCount(totalItems);
    } else {
      setCartCount(0);
    }
  };

  // Подписка на изменения корзины при монтировании хедера
  useEffect(() => {
    updateCartCount(); // первоначальный расчет
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);

  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-base font-normal pb-1 transition-colors ${isActive
      ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
      : 'border-b-2 border-transparent text-black dark:text-gray-300 hover:text-gray-600 dark:hover:text-white'
    }`;

  return (
    <header className="w-full bg-white dark:bg-zinc-950 sticky top-0 z-50 transition-colors duration-200 border-b border-gray-200 dark:border-neutral-800">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-[60px]">
        <div className="flex h-20 items-center justify-between gap-4">

          <div className="flex md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button className="text-black dark:text-white hover:opacity-70 transition-opacity">
                  <Menu size={26} strokeWidth={2} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] bg-white dark:bg-zinc-950 p-6 flex flex-col justify-between border-r dark:border-neutral-800">
                <div>
                  <SheetHeader className="text-left mb-8">
                    <SheetTitle className="text-xl font-bold text-black dark:text-white">
                      Exclusive
                    </SheetTitle>
                  </SheetHeader>

                  <nav className="flex flex-col gap-5">
                    <NavLink to="/" className={navLinkStyle}>{t('nav.home')}</NavLink>
                    <NavLink to="/contact" className={navLinkStyle}>{t('nav.contact')}</NavLink>
                    <NavLink to="/about" className={navLinkStyle}>{t('nav.about')}</NavLink>
                    <NavLink to="/signup" className={navLinkStyle}>{t('nav.signUp')}</NavLink>
                  </nav>

                  <div className="relative mt-8 w-full">
                    <input
                      type="text"
                      placeholder={t('nav.searchPlaceholder')}
                      className="w-full bg-[#f5f5f5] dark:bg-neutral-900 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 rounded px-4 py-2.5 pr-10 focus:outline-none focus:ring-1 focus:ring-gray-300 dark:focus:ring-neutral-700"
                    />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-black dark:text-white" size={18} />
                  </div>
                </div>

                <div className="border-t dark:border-neutral-800 pt-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{t('nav.settings')}</span>
                    <div className="flex items-center gap-2">
                      <ModeToggle />
                      <I18nButton />
                    </div>
                  </div>

                  <UserDropdown isMobile={true} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
         
          <div className="flex-1 md:flex-none flex">
            <img
              src={logo}
              alt="logo"
              className="h-10 dark:invert transition-all"
            />
          </div>

          <nav className="hidden md:flex items-center gap-12">
            <NavLink to="/" className={navLinkStyle}>{t('nav.home')}</NavLink>
            <NavLink to="/contact" className={navLinkStyle}>{t('nav.contact')}</NavLink>
            <NavLink to="/about" className={navLinkStyle}>{t('nav.about')}</NavLink>
            <NavLink to="/signup" className={navLinkStyle}>{t('nav.signUp')}</NavLink>
          </nav>
         
          <div className="flex items-center gap-6">
            <div className="relative w-64 hidden lg:block">
              <input
                type="text"
                placeholder={t('nav.searchPlaceholder')}
                className="w-full bg-[#f5f5f5] dark:bg-neutral-900 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 rounded px-5 py-2.5 pr-10 focus:outline-none focus:ring-1 focus:ring-gray-300 dark:focus:ring-neutral-700"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-black dark:text-white cursor-pointer" size={18} />
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button onClick={() => navigate('wishlist')} className="hidden md:block text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 p-1 transition-colors">
                <Heart size={22} strokeWidth={1.8} />
              </button>

              <button onClick={() => navigate('cart')} className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 p-1 relative transition-colors">
                <ShoppingCart size={24} strokeWidth={1.8} />
                {/* Бейдж рендерится только если в корзине что-то есть */}
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#db4444] text-white text-[10px] font-medium rounded-full h-4 w-4 flex items-center justify-center animate-in fade-in zoom-in duration-150">
                    {cartCount}
                  </span>
                )}
              </button>

              <div className="hidden md:flex items-center gap-4">
                <UserDropdown isMobile={false} />
                <ModeToggle />
                <I18nButton />
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}