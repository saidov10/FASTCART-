import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { RootState, AppDispatch } from '../store/store'
import { getProducts } from '../reducer/ProductSlice'
import ProductCard from './ui/ProductCard'
import { Loader2, ArrowLeft, ArrowRight } from 'lucide-react'


import 'swiper/css'
import 'swiper/css/bundle'
import 'swiper/css/navigation'
import { useNavigate } from 'react-router-dom'

export default function ExploreProducts() {
  const navigate=useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { products, loading } = useSelector((state: RootState) => state.products)

  useEffect(() => {
    if (!products || !Array.isArray(products) || products.length === 0) {
      dispatch(getProducts())
    }
  }, [dispatch, products])

  // Безопасное приведение к массиву
  const safeProducts = Array.isArray(products) ? products : []

  if (loading) {
    return (
      <div className="w-full flex justify-center items-center py-20 bg-white dark:bg-zinc-950">
        <Loader2 className="animate-spin text-[#db4444]" size={36} />
      </div>
    )
  }

  if (safeProducts.length === 0) {
    return null
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 pt-16 pb-16 transition-colors duration-200 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px] relative">
        
        {/* КРАСНЫЙ МАРКЕР И НАДПИСЬ OUR PRODUCTS */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]"></div>
          <span className="text-[#DB4444] font-semibold text-base">Our Products</span>
        </div>

        {/* ЗАГОЛОВОК И КНОПКИ НАВИГАЦИИ (СТРЕЛКИ) */}
        <div className="flex items-center justify-between mb-14">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-wide text-black dark:text-white font-sans">
            Explore Our Products
          </h2>
          
          {/* Стрелки управления (показываются везде, управляют и свайпером на мобилке, и могут служить элементом декора) */}
          <div className="flex items-center gap-2">
            <button className="exp-prev-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
              <ArrowLeft size={18} />
            </button>
            <button className="exp-next-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* 🔥 1. МОБИЛЬНАЯ ВЕРСИЯ: SWIPER (активен до разрешения md: 768px) */}
        <div className="block md:hidden w-full min-w-0">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1.3} // Дает красивый эффект "следующий слайд слегка виден"
            grabCursor={true}
            navigation={{
              prevEl: '.exp-prev-btn',
              nextEl: '.exp-next-btn',
            }}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 20 }
            }}
            className="w-full"
          >
            {safeProducts.slice(0, 8).map((product) => (
              <SwiperSlide key={product.id} className="h-auto select-none">
                <div className="pb-4">
                  <ProductCard product={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* 🔥 2. ДЕСКТОП ВЕРСИЯ: СЕТКА В 2 РЯДА (показывается от md: 768px и выше) */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-4 gap-x-[30px] gap-y-10">
          {/* .slice(0, 8) берет ровно первые 8 товаров для сетки 4x2 */}
          {safeProducts.slice(0, 8).map((product) => (
            <div key={product.id} className="w-full h-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* НИЖНЯЯ ЦЕНТРАЛЬНАЯ КНОПКА "VIEW ALL PRODUCTS" СТРОГО ПО МАКЕТУ */}
        <div className="w-full flex justify-center mt-16">
          <button onClick={()=>navigate('/allproducts')} className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] font-medium text-base hover:bg-[#e05353] active:scale-95 transition-all shadow-md">
            View All Products
          </button>
        </div>

      </div>
    </div>
  )
}