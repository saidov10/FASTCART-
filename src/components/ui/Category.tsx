import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { RootState, AppDispatch } from '../../store/store'
import { getCategories } from '../../reducer/CategorySlice'
import { 
  Loader2, ArrowLeft, ArrowRight, 
  Smartphone, Gamepad2, Handbag, House, Dumbbell, Shapes
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// Стили Swiper
import 'swiper/css'
import 'swiper/css/bundle'
import 'swiper/css/navigation'

const getCategoryIcon = (name: string) => {
  const norm = name.toLowerCase()
  if (norm.includes('electronics')) return <Smartphone size={40} strokeWidth={1.2} />
  if (norm.includes('fashion')) return <Handbag size={40} strokeWidth={1.2} />
  if (norm.includes('home & garden') || norm.includes('часы')) return <House size={40} strokeWidth={1.2} />
  if (norm.includes('sport') || norm.includes('камера')) return <Dumbbell size={40} strokeWidth={1.2} />
  if (norm.includes('toys') || norm.includes('игрушки')) return <Shapes size={40} strokeWidth={1.2} />
  if (norm.includes('gaming') || norm.includes('игра') || norm.includes('gamepad')) return <Gamepad2 size={40} strokeWidth={1.2} />
  return <Smartphone size={40} strokeWidth={1.2} />
}

export default function Category() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { categories, loading } = useSelector((state: RootState) => state.categories)
  const { t } = useTranslation()

  useEffect(() => {
    dispatch(getCategories())
  }, [dispatch])

  if (loading) { 
    return (
      <div className="w-full flex justify-center items-center py-16 bg-white dark:bg-zinc-950">
        <Loader2 className="animate-spin text-[#db4444]" size={36} />
      </div>
    )
  }

  if (!categories || categories.length === 0) {
    return null 
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 pt-10 pb-16 transition-colors duration-200 overflow-hidden border-b border-gray-100 dark:border-neutral-900">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px] relative">
        
        {/* КРАСНЫЙ МАРКЕР */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]"></div>
          <span className="text-[#DB4444] font-semibold text-base">{t('home.categories')}</span>
        </div>

        {/* ЗАГОЛОВОК И КНОПКИ */}
        <div className="flex items-center justify-between mb-14">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-wide text-black dark:text-white font-sans">
            {t('home.browseByCategory')}
          </h2>
          
          <div className="hidden sm:flex items-center gap-2">
            <button className="cat-prev-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
              <ArrowLeft size={18} />
            </button>
            <button className="cat-next-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* КОНТЕЙНЕР ДЛЯ SWIPER */}
        <div className="w-full min-w-0 block">
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={2} 
            observer={true}
            observeParents={true}
            grabCursor={true} // Улучшает UX: меняет курсор на руку, показывая, что можно свайпать
            navigation={{
              prevEl: '.cat-prev-btn',
              nextEl: '.cat-next-btn',
            }}
            breakpoints={{
              480: { slidesPerView: 3, spaceBetween: 15 },
              700: { slidesPerView: 4, spaceBetween: 20 },
              1024: { slidesPerView: 5, spaceBetween: 30 },
              1200: { slidesPerView: 5, spaceBetween: 30 }
            }}
            className="w-full" // Убрали !overflow-visible, который ломал тач-ивенты
          >
            {categories.map((category) => {
              return (
                <SwiperSlide key={category.id} className="h-auto select-none">
                  <div
                    onClick={() => navigate(`/allproducts?category=${encodeURIComponent(category.categoryName)}`)}
                    className="w-full h-[145px] flex flex-col items-center justify-center gap-4 rounded-[4px] border cursor-pointer transition-all duration-200 active:scale-98 bg-white dark:bg-zinc-950 border-gray-200 dark:border-neutral-800 text-black dark:text-white hover:border-[#DB4444] dark:hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white group"
                  >
                    <div className="text-black dark:text-white group-hover:text-white transition-colors">
                      {getCategoryIcon(category.categoryName)}
                    </div>

                    <span className="text-sm md:text-base font-normal tracking-wide text-center px-2 font-sans group-hover:text-white transition-colors">
                      {category.categoryName}
                    </span>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>

      </div>
    </div>
  )
}